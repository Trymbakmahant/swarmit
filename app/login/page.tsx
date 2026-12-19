import Link from "next/link";
import { redirect } from "next/navigation";
import { serverClient } from "../../lib/supabase/server";
import { Spark } from "../_recap/cover";
import { GoogleButton } from "./google-button";

export const metadata = { title: "Sign in | Yearmark" };

export default async function Login({ searchParams }: PageProps<"/login">) {
  const { error } = await searchParams;
  const client = await serverClient();
  if (client && (await client.auth.getUser()).data.user) redirect("/dashboard");
  return (
    <main className="account">
      <div className="account-content">
        <Link className="wordmark" href="/">
          <Spark /> Yearmark
        </Link>
        <h1>
          Your year.
          <br />
          Your story.
        </h1>
        <p>Sign in to set up your Yearmark profile.</p>
        {error && (
          <p role="alert">
            {error === "cancelled"
              ? "Sign-in was cancelled. You can try again."
              : "Sign-in expired or failed. Try again in this browser."}
          </p>
        )}
        {client ? (
          <GoogleButton />
        ) : (
          <p role="alert">Sign-in needs Supabase configuration.</p>
        )}
        <Link href="/">Explore the sample recap</Link>
      </div>
    </main>
  );
}
