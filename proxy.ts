import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { publishableKey, supabaseUrl } from "./lib/supabase/config";

export async function proxy(request: NextRequest) {
  if (!supabaseUrl || !publishableKey) return NextResponse.next();
  let response = NextResponse.next({ request });
  const client = createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(changes, headers) {
        for (const { name, value } of changes) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of changes) {
          response.cookies.set(name, value, options);
        }
        for (const [key, value] of Object.entries(headers)) {
          response.headers.set(key, value);
        }
      },
    },
  });
  await client.auth.getClaims();
  return response;
}

export const config = { matcher: ["/dashboard/:path*", "/login"] };
