import { Suspense } from "react";
import { connection } from "next/server";
import { sso } from "@/lib/sso";

async function Account() {
  await connection(); // per request: never prerendered
  // Redirects to the SSO without a session. Read it in every protected page and route.
  const session = await sso().requireSession("/account");
  return (
    <>
      <p>
        Connecté : <span className="font-mono">{session.sub}</span>
      </p>
      <a className="underline" href="/auth/logout">
        Se déconnecter
      </a>
    </>
  );
}

export default function AccountPage() {
  return (
    <main className="mx-auto flex max-w-md flex-col gap-4 p-8">
      <h1 className="text-2xl font-semibold">Mon compte</h1>
      <Suspense fallback={<p>Chargement…</p>}>
        <Account />
      </Suspense>
    </main>
  );
}
