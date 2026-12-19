"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useState } from "react";
import { publishableKey, supabaseUrl } from "../../lib/supabase/config";

export function GoogleButton() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function signIn() {
    if (!supabaseUrl || !publishableKey) return;
    setPending(true);
    setMessage("");
    try {
      // OAuth navigates away before Supabase can report a disabled provider.
      const response = await fetch(
        `${supabaseUrl.replace(/\/$/, "")}/auth/v1/settings`,
        {
          headers: { apikey: publishableKey },
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        },
      );
      if (!response.ok) throw new Error("Auth settings unavailable");
      const settings = await response.json();
      if (settings?.external?.google !== true) {
        setMessage(
          "Google sign-in is unavailable. You can still explore the sample recap without an account.",
        );
        setPending(false);
        return;
      }
      const client = createBrowserClient(supabaseUrl, publishableKey);
      const { error } = await client.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch {
      setMessage(
        "Could not reach Google sign-in. Check your connection and try again.",
      );
      setPending(false);
    }
  }

  return (
    <>
      <button className="google" onClick={signIn} disabled={pending}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.05-3.72 1.05a6.59 6.59 0 0 1-6.17-4.55H2.16v2.84A11 11 0 0 0 12 23Z"
          />
          <path
            fill="#FBBC05"
            d="M5.83 14.08a6.6 6.6 0 0 1 0-4.16V7.08H2.16a11 11 0 0 0 0 9.84Z"
          />
          <path
            fill="#EA4335"
            d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.57 10.57 0 0 0 12 1a11 11 0 0 0-9.84 6.08l3.67 2.84A6.59 6.59 0 0 1 12 5.37Z"
          />
        </svg>
        {pending ? "Checking sign-in..." : "Continue with Google"}
      </button>
      {message && <p role="alert">{message}</p>}
    </>
  );
}
