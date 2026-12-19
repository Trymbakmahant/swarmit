import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { publishableKey, supabaseUrl } from "./config";

export async function serverClient(writable = false) {
  if (!supabaseUrl || !publishableKey) return null;
  const store = await cookies();
  return createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(changes) {
        // Server Components are read-only. Proxy persists refreshes for them.
        if (!writable) return;
        for (const { name, value, options } of changes) {
          store.set(name, value, options);
        }
      },
    },
  });
}

export async function requireUser() {
  const client = await serverClient();
  if (!client) redirect("/login");
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error || !user) redirect("/login");
  return { client, user };
}
