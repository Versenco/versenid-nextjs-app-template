// "Sign in with Versen ID". Server only: it holds the client secret.
// Built on first use, so a build needs no secret.
import { createNextSso } from "@versenco/sso/next";
import { requiredEnv } from "./env";
import { isRevoked, revoke } from "./revocation";

let instance: ReturnType<typeof createNextSso> | undefined;

export function sso() {
  if (instance) return instance;
  const appUrl = new URL(requiredEnv("APP_URL")).origin;
  instance = createNextSso({
    issuer: requiredEnv("SSO_ISSUER"),
    clientId: requiredEnv("VERSEN_CLIENT_ID"),
    clientSecret: requiredEnv("VERSEN_CLIENT_SECRET"),
    sessionSecret: requiredEnv("SESSION_SECRET"),
    redirectUri: `${appUrl}/auth/callback`,
    postLogoutRedirectUri: appUrl,
    isRevoked,
    onBackchannelLogout: ({ sub }) => {
      // A token without sub cannot be matched: fail, so the SSO logs it.
      if (!sub) throw new Error("logout_token without sub");
      revoke(sub);
    },
  });
  return instance;
}
