type PolarLicenseStatus = "granted" | "revoked" | "disabled";

type PolarCustomer = {
  id?: string;
  email?: string | null;
  name?: string | null;
};

type RawPolarLicenseKey = {
  id?: string;
  customer_id?: string;
  customerId?: string;
  customer?: PolarCustomer;
  benefit_id?: string;
  benefitId?: string;
  display_key?: string;
  displayKey?: string;
  status?: PolarLicenseStatus;
  limit_activations?: number | null;
  limitActivations?: number | null;
};

type RawPolarActivation = {
  id?: string;
  license_key_id?: string;
  licenseKeyId?: string;
  meta?: Record<string, unknown> | null;
  license_key?: RawPolarLicenseKey;
  licenseKey?: RawPolarLicenseKey;
};

type RawPolarValidatedLicense = RawPolarLicenseKey & {
  activation?: {
    id?: string;
    license_key_id?: string;
    licenseKeyId?: string;
    meta?: Record<string, unknown> | null;
  } | null;
};

type RawPolarLicenseKeyDetail = RawPolarLicenseKey & {
  activations?: Array<{
    id?: string;
    label?: string;
    meta?: Record<string, unknown> | null;
  }> | null;
};

export type PolarLicenseSnapshot = {
  licenseId: string;
  displayKey: string;
  activationId: string;
  customerId: string;
  customerEmail: string | null;
  benefitId: string;
  status: "granted";
  activationLimit: number | null;
  activationMeta: Record<string, unknown> | null;
};

export type ActivateLicenseInput = {
  organizationId: string;
  licenseKey: string;
  label: string;
  meta: Record<string, string | number | boolean>;
};

export type ValidateLicenseInput = {
  organizationId: string;
  benefitId: string;
  licenseKey: string;
  activationId: string;
};

export type DeactivateLicenseInput = {
  organizationId: string;
  licenseKey: string;
  activationId: string;
};

export type FindDeviceActivationInput = {
  accessToken: string | undefined;
  organizationId: string;
  benefitId: string;
  licenseKey: string;
  deviceId: string;
};

const polarApiBase = "https://api.polar.sh/v1";

// Activate, validate and deactivate go through Polar's customer-portal
// license endpoints, which take the license key itself as the credential and
// need no organization token. They return the same objects as the
// /v1/license-keys/* endpoints. The organization token expired on 2026-12-01
// and took every activation and validation down with it; only the
// same-device recovery below still needs one.
const publicLicensePath = "/customer-portal/license-keys";

export class PolarLicenseError extends Error {
  constructor(
    readonly code:
      | "invalid_license"
      | "license_revoked"
      | "license_disabled"
      | "activation_limit_reached"
      | "polar_error",
    readonly status: number,
    readonly detail?: unknown,
  ) {
    super(code);
    this.name = "PolarLicenseError";
  }
}

export async function activatePolarLicense({
  organizationId,
  licenseKey,
  label,
  meta,
}: ActivateLicenseInput) {
  const data = await polarRequest<RawPolarActivation>(
    `${publicLicensePath}/activate`,
    null,
    {
      key: licenseKey,
      organization_id: organizationId,
      label,
      meta,
    },
  );

  return snapshotFromActivation(data);
}

export async function validatePolarLicense({
  organizationId,
  benefitId,
  licenseKey,
  activationId,
}: ValidateLicenseInput) {
  const data = await polarRequest<RawPolarValidatedLicense>(
    `${publicLicensePath}/validate`,
    null,
    {
      key: licenseKey,
      organization_id: organizationId,
      benefit_id: benefitId,
      activation_id: activationId,
    },
  );

  return snapshotFromValidatedLicense(data, activationId);
}

export async function deactivatePolarLicense({
  organizationId,
  licenseKey,
  activationId,
}: DeactivateLicenseInput) {
  await polarRequest<void>(`${publicLicensePath}/deactivate`, null, {
    key: licenseKey,
    organization_id: organizationId,
    activation_id: activationId,
  });
}

/// Looks up the id of an activation this same device already holds on the
/// license. Polar only knows activations by their opaque id — the app knows
/// its own device id but loses the activation id together with its local
/// record (reinstall, keychain reset), which is exactly the situation this
/// lookup exists for. Listing a key's activations is the one call that needs
/// the organization token (`license_keys:read`); without one there is no
/// recovery and the caller reports activation_limit_reached.
export async function findPolarActivationIdForDevice({
  accessToken,
  organizationId,
  benefitId,
  licenseKey,
  deviceId,
}: FindDeviceActivationInput): Promise<string | null> {
  if (!accessToken) {
    return null;
  }

  const validated = await polarRequest<RawPolarValidatedLicense>(
    `${publicLicensePath}/validate`,
    null,
    {
      key: licenseKey,
      organization_id: organizationId,
      benefit_id: benefitId,
    },
  );

  const licenseId = validated.id;
  if (typeof licenseId !== "string" || licenseId.length === 0) {
    return null;
  }

  const detail = await polarGetRequest<RawPolarLicenseKeyDetail>(
    `/license-keys/${licenseId}`,
    accessToken,
  );

  const match = (detail.activations ?? []).find((activation) => {
    const meta = activation?.meta ?? null;
    return meta !== null && meta["device_id"] === deviceId;
  });

  return typeof match?.id === "string" && match.id.length > 0
    ? match.id
    : null;
}

async function polarGetRequest<T>(
  path: string,
  accessToken: string,
): Promise<T> {
  const response = await fetch(`${polarApiBase}${path}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new PolarLicenseError(
      mapPolarError(response.status, data),
      response.status,
      data,
    );
  }

  return data as T;
}

async function polarRequest<T>(
  path: string,
  accessToken: string | null,
  body: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(`${polarApiBase}${path}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new PolarLicenseError(
      mapPolarError(response.status, data),
      response.status,
      data,
    );
  }

  return data as T;
}

function mapPolarError(
  status: number,
  data: unknown,
): PolarLicenseError["code"] {
  const text = JSON.stringify(data ?? {}).toLowerCase();

  if (status === 404) {
    return "invalid_license";
  }

  if (status === 403 && text.includes("activation")) {
    return "activation_limit_reached";
  }

  if (status === 403) {
    return "invalid_license";
  }

  if (status === 422 && text.includes("revoked")) {
    return "license_revoked";
  }

  if (status === 422 && text.includes("disabled")) {
    return "license_disabled";
  }

  if (status === 422) {
    return "invalid_license";
  }

  return "polar_error";
}

function snapshotFromActivation(data: RawPolarActivation): PolarLicenseSnapshot {
  const activationId = requiredString(data.id, "activation id");
  const license = data.license_key ?? data.licenseKey;

  if (!license) {
    throw new PolarLicenseError("polar_error", 502, data);
  }

  return snapshotFromLicense(license, activationId, data.meta ?? null);
}

function snapshotFromValidatedLicense(
  data: RawPolarValidatedLicense,
  fallbackActivationId: string,
): PolarLicenseSnapshot {
  const activationId = data.activation?.id ?? fallbackActivationId;
  return snapshotFromLicense(data, activationId, data.activation?.meta ?? null);
}

function snapshotFromLicense(
  license: RawPolarLicenseKey,
  activationId: string,
  activationMeta: Record<string, unknown> | null,
): PolarLicenseSnapshot {
  const status = license.status;

  if (status === "revoked") {
    throw new PolarLicenseError("license_revoked", 403, license);
  }

  if (status === "disabled") {
    throw new PolarLicenseError("license_disabled", 403, license);
  }

  if (status !== "granted") {
    throw new PolarLicenseError("invalid_license", 403, license);
  }

  return {
    licenseId: requiredString(license.id, "license id"),
    displayKey: requiredString(
      license.display_key ?? license.displayKey,
      "display key",
    ),
    activationId,
    customerId: requiredString(
      license.customer_id ?? license.customerId ?? license.customer?.id,
      "customer id",
    ),
    customerEmail: license.customer?.email ?? null,
    benefitId: requiredString(
      license.benefit_id ?? license.benefitId,
      "benefit id",
    ),
    status,
    activationLimit: license.limit_activations ?? license.limitActivations ?? null,
    activationMeta,
  };
}

function requiredString(value: unknown, label: string) {
  if (typeof value !== "string" || value.length === 0) {
    throw new PolarLicenseError("polar_error", 502, { missing: label });
  }

  return value;
}
