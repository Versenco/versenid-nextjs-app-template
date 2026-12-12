export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-md flex-col gap-4 p-8">
      <h1 className="text-2xl font-semibold">Mon application</h1>
      <p>Connectez-vous avec votre compte Versen ID.</p>
      {/* Full navigations: these routes answer with a redirect. */}
      <a className="underline" href="/account">
        Se connecter
      </a>
    </main>
  );
}
