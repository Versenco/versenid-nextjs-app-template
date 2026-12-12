import { Suspense } from "react";

async function Code({ searchParams }: { searchParams: PageProps<"/auth/error">["searchParams"] }) {
  const { code } = await searchParams;
  // An SsoError code, but the URL is anyone's to write.
  return typeof code === "string" && /^[a-z_]{1,40}$/.test(code) ? <p className="font-mono text-sm">{code}</p> : null;
}

export default function AuthErrorPage({ searchParams }: PageProps<"/auth/error">) {
  return (
    <main className="mx-auto flex max-w-md flex-col gap-4 p-8">
      <h1 className="text-xl font-semibold">La connexion a échoué</h1>
      <p lang="en">Sign-in failed.</p>
      <Suspense>
        <Code searchParams={searchParams} />
      </Suspense>
      {/* A full navigation: the login route answers with a redirect to the SSO. */}
      <a className="underline" href="/auth/login">
        Réessayer / Try again
      </a>
    </main>
  );
}
