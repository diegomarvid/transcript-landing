# Transcript License Backend

This backend lets the macOS app activate Polar license keys without embedding a
Polar organization token in the app binary.

## Runtime Environment

Set these variables in Vercel:

```txt
POLAR_ACCESS_TOKEN=polar_oat_...
POLAR_ORGANIZATION_ID=b65f3a01-809d-4394-8162-fa2430b3d4c3
POLAR_LICENSE_BENEFIT_ID=0bb79f60-3b45-423b-a2b8-86c281bce2ad
LICENSE_SIGNING_PRIVATE_KEY_B64=<base64 PEM P-256 private key>
```

Activation, validation and deactivation call Polar's public
`/v1/customer-portal/license-keys/*` endpoints, which take the license key as
the credential and need no organization token. `POLAR_ACCESS_TOKEN` is
optional for the backend: it only enables the same-device reactivation
recovery in `/activate` (listing the key's activations needs
`license_keys:read`). Without a working token, activation still works and that
recovery falls back to `activation_limit_reached`. The free-license script
below does need it.

## Rotating The Polar Token

Polar organization access tokens can expire. The first one expired on
2026-12-01, and since the backend then used it for every call, activation and
validation failed for a week (licensed Macs kept recording on their 14-day
offline window; a Linux server whose window ran out stopped transcribing).
Since 2026-12-08 those calls use the public endpoints, so an expired token only
breaks same-device recovery and the free-license script.

- When creating the token, pick no expiration if Polar offers it. Otherwise
  note the expiry date somewhere you will see it.
- Scopes: `license_keys:read`, `license_keys:write`, `discounts:read`,
  `discounts:write`, plus `benefits:read`, `products:read` and
  `checkout_links:read` for checks.
- Set it as `POLAR_ACCESS_TOKEN` in Vercel for production, preview and
  development, and in `.env.local`, then redeploy production.
- A broken token shows up as `license.polar_auth_failed` errors in the Vercel
  logs, and the daily `Sales health` GitHub Actions run fails (it emails the
  repo owner). That check posts a key that cannot exist and expects
  `403 invalid_license`, checks that `/buy` redirects to Polar checkout, and
  that `/download` serves the appcast's latest DMG.

## Free Licenses / Support Gifts

When Diego needs to give someone a free one-time Transcript license, use the
repo script instead of rebuilding the Polar API call by hand:

```bash
npm run polar:free-license -- --name Alan
```

The script creates a one-use, 100% Polar discount limited to the Transcript
Personal License product and prints a checkout URL with `discount_code`. The
recipient completes the `$0` checkout, then Polar generates the normal license
key in the purchase "Benefit Grants".

The same `POLAR_ACCESS_TOKEN` in `.env.local` is used locally. It must include
`discounts:write`; `discounts:read` is useful for the script's verification
step.

## App API

### Activate

```http
POST /api/license/activate
Content-Type: application/json
```

```json
{
  "licenseKey": "TRANSCRIPT-...",
  "device": {
    "id": "stable-device-id",
    "name": "Diego's MacBook Pro",
    "model": "MacBookPro18,3",
    "platform": "macos",
    "appVersion": "1.0.50"
  }
}
```

The backend creates a Polar activation and returns a signed entitlement.

### Validate

```http
POST /api/license/validate
Content-Type: application/json
```

```json
{
  "licenseKey": "TRANSCRIPT-...",
  "activationId": "polar-activation-id",
  "device": {
    "id": "stable-device-id",
    "platform": "macos",
    "appVersion": "1.0.50"
  }
}
```

The backend validates the existing Polar activation and returns a fresh signed
entitlement.

### Deactivate

```http
POST /api/license/deactivate
Content-Type: application/json
```

```json
{
  "licenseKey": "TRANSCRIPT-...",
  "activationId": "polar-activation-id",
  "device": {
    "id": "stable-device-id",
    "platform": "macos"
  }
}
```

The backend deactivates this Mac in Polar.

## Successful Response

```json
{
  "ok": true,
  "status": "active",
  "license": {
    "id": "polar-license-id",
    "displayKey": "TRANSCRIPT-...",
    "activationId": "polar-activation-id",
    "customerId": "polar-customer-id",
    "customerEmail": "customer@example.com",
    "activationLimit": 1,
    "offlineUntil": "2026-06-18T00:00:00.000Z"
  },
  "entitlement": {
    "algorithm": "ES256-DER",
    "keyId": "transcript-license-v1",
    "payload": "base64url-json",
    "signature": "base64url-der-ecdsa-signature"
  }
}
```

The app should store `licenseKey`, `activationId`, and the signed entitlement in
Keychain.

## Entitlement Verification

The backend signs the exact `entitlement.payload` string with ECDSA P-256
SHA-256. The signature is DER encoded and base64url encoded.

Swift verification shape:

1. Decode `payload` from base64url.
2. Decode `signature` from base64url.
3. Verify the signature over the UTF-8 bytes of the original `payload` string.
4. Parse the decoded payload JSON.
5. Check:
   - `issuer == "transcriptprivate.com"`
   - `audience == "transcript-macos"`
   - `deviceId` matches this Mac
   - `status == "granted"`
   - `offlineUntil` is in the future

Public key for app verification:

```pem
-----BEGIN PUBLIC KEY-----
MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAIyXpVefquAjPbnFVAHUEKN2Vje6
rFueX93xoZ/FSVMEJPs9NCvUHyCSEz86pKD5s9+sxa8KtdHJsgN4rmdUtg==
-----END PUBLIC KEY-----
```

## Error Response

```json
{
  "ok": false,
  "error": {
    "code": "activation_limit_reached",
    "message": "This license has reached its activation limit."
  }
}
```

Stable error codes:

- `bad_request`
- `invalid_license`
- `activation_limit_reached`
- `license_revoked`
- `license_disabled`
- `backend_not_configured`
- `polar_error`
- `server_error`

## V1 Policy

- One license key is for one Mac.
- Polar activation limit must be exactly 1 device.
- The backend refuses to sign an entitlement if Polar returns any other
  activation limit, including `null`.
- Entitlements are valid offline for 14 days.
- No login is required.
- No Transcript database is required yet; Polar is the source of truth.
- If `/activate` hits `activation_limit_reached` and the existing activation
  was created by the **same device id** (macOS reinstall, keychain reset,
  "Reset local license"), the backend deactivates the stale activation and
  activates again transparently. A genuinely different Mac still gets
  `activation_limit_reached`.
