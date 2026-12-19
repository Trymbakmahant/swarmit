"use server";

import { redirect } from "next/navigation";
import { requireUser, serverClient } from "../../lib/supabase/server";

export async function saveProfile(form: FormData) {
  const { client, user } = await requireUser();
  const name = form.get("display_name");
  if (typeof name !== "string" || !name.trim() || name.trim().length > 80) {
    redirect("/dashboard?status=invalid");
  }

  // The database supplies auth.uid() on insert. Never accept an ID from the form.
  const profile = { display_name: name.trim() };
  const { data, error } = await client
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (error) redirect("/dashboard?status=failed");
  const write = data
    ? client.from("profiles").update(profile).eq("id", user.id)
    : client.from("profiles").insert(profile);
  const result = await write.select("id").single();
  redirect(
    result.error ? "/dashboard?status=failed" : "/dashboard?status=saved",
  );
}

export async function signOut() {
  const client = await serverClient(true);
  if (client) {
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) redirect("/dashboard?status=logout");
  }
  redirect("/login");
}
