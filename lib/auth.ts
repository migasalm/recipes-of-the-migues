export const AUTH_COOKIE = "lr_auth";

/** The cookie holds a hash of the password, never the password itself. Works in Edge and Node. */
export async function passwordToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`livro-de-receitas:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}
