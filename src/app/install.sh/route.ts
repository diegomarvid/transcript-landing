import { NextResponse } from "next/server";

// `curl -fsSL https://transcriptprivate.com/install.sh | sh` installs the
// Linux CLI. The script lives next to the release tarballs in the update
// bucket, so it ships with each CLI release instead of with this site.
const INSTALL_SCRIPT_URL =
  "https://updates.transcriptprivate.com/install.sh";

export function GET() {
  return NextResponse.redirect(INSTALL_SCRIPT_URL, 302);
}
