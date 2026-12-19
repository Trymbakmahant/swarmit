import Image from "next/image";
import Link from "next/link";
import { requireUser } from "../../lib/supabase/server";
import { Spark } from "../_recap/cover";
import { saveProfile, signOut } from "./actions";

export const metadata = { title: "My profile | Yearmark" };

export default async function Dashboard({
  searchParams,
}: PageProps<"/dashboard">) {
  const { client, user } = await requireUser();
  const { status } = await searchParams;
  const { data, error } = await client
    .from("profiles")
    .select("display_name")
    .eq("id", user.id)
    .maybeSingle();
  const { full_name, avatar_url } = user.user_metadata;
  const name =
    data?.display_name ??
    (typeof full_name === "string" ? full_name.slice(0, 80) : "");
  const avatar =
    typeof avatar_url === "string" &&
    avatar_url.startsWith("https://lh3.googleusercontent.com/")
      ? avatar_url
      : null;

  return (
    <main className="account">
      <div className="account-content">
        <Link className="wordmark" href="/">
          <Spark /> Yearmark
        </Link>
        <h1>{data ? `Hi, ${name}.` : "Make it yours."}</h1>
        <div className="identity">
          {avatar && (
            <Image
              unoptimized
              src={avatar}
              referrerPolicy="no-referrer"
              width={40}
              height={40}
              alt=""
            />
          )}
          {user.email}
        </div>
        {error ? (
          <p role="alert">
            Could not load your profile. Check the profiles table and reload.
          </p>
        ) : (
          <form action={saveProfile}>
            <label htmlFor="display-name">Display name</label>
            <input
              id="display-name"
              name="display_name"
              required
              maxLength={80}
              autoComplete="name"
              defaultValue={name}
            />
            <button className="primary">Save profile</button>
          </form>
        )}
        {!error && status === "saved" && <p role="status">Profile saved.</p>}
        {status === "invalid" && (
          <p role="alert">Enter a name between 1 and 80 characters.</p>
        )}
        {status === "failed" && (
          <p role="alert">Could not save your profile. Please try again.</p>
        )}
        {status === "logout" && (
          <p role="alert">Sign-out failed. Please try again.</p>
        )}
        <Link href="/">Explore the sample recap</Link>
        <form action={signOut}>
          <button>Sign out</button>
        </form>
      </div>
    </main>
  );
}
