export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-6 text-text">
      <div className="max-w-md rounded-xl border border-border bg-surface p-8 text-center">
        <p className="font-serif-logo text-2xl font-bold tracking-[0.22em] text-gold">
          VAULT
        </p>
        <h1 className="mt-4 text-xl font-semibold">Giriş sayfası</h1>
        <p className="mt-2 text-sm text-text-muted">
          Auth akışı Faz 2&apos;de eklenecek. Şimdilik landing sayfasına
          dönebilirsiniz.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex rounded-[10px] border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-gold hover:text-gold"
        >
          Ana sayfaya dön
        </a>
      </div>
    </main>
  );
}
