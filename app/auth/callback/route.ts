import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { serverClient } from "../../../lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (!code) redirect("/login?error=cancelled");
  const client = await serverClient(true);
  if (!client) redirect("/login");
  const { error } = await client.auth.exchangeCodeForSession(code);
  redirect(error ? "/login?error=exchange" : "/dashboard");
}
