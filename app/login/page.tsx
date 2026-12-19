export const metadata = { title: "Entrar · Livro de receitas" };

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  return (
    <main className="login">
      <form method="post" action="/api/login" className="login-card">
        <h1>Livro de receitas</h1>
        <label>
          Password
          <input type="password" name="password" autoFocus required autoComplete="current-password" />
        </label>
        <input type="hidden" name="next" value={next ?? "/"} />
        {error && <p className="login-error">Password errada.</p>}
        <button type="submit" className="btn">Entrar</button>
      </form>
    </main>
  );
}
