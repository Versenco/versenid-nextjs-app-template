// Sessions ended by the SSO's back-channel logout. Held in this process: one
// instance only (see README). On globalThis, because Next may load a module
// once per bundle (proxy, routes, pages).

const store = globalThis as typeof globalThis & { __appLoggedOut?: Map<string, number> };
const loggedOutAt = (store.__appLoggedOut ??= new Map<string, number>()); // sub -> unix seconds

/** Revoked by `sub`: the SSO's `sid` differs from one app to the next. */
export function revoke(sub: string, nowSeconds = Math.floor(Date.now() / 1000)): void {
  loggedOutAt.set(sub, nowSeconds);
}

export function isRevoked({ sub, iat }: { sub: string; iat: number }): boolean {
  const at = loggedOutAt.get(sub);
  return at !== undefined && iat <= at;
}
