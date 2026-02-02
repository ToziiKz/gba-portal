"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Section } from "@/components/Section";
import { ui } from "@/components/ui";

export function LoginClient() {
  const search = useSearchParams();

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState<number>(0);

  const from = search.get("from");
  const baseUrl = useMemo(() => {
    // Always use the actual origin used by the browser to avoid PKCE verifier mismatches
    // (localhost vs 127.0.0.1, different ports, etc.).
    if (typeof window !== "undefined") return window.location.origin;
    return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  }, []);

  const nextPath = useMemo(() => {
    if (from && from.startsWith("/")) return from;
    return "/dashboard";
  }, [from]);

  const redirectTo = useMemo(() => {
    return `${baseUrl}/auth/callback?next=${encodeURIComponent(nextPath)}`;
  }, [baseUrl, nextPath]);

  const cooldownSecondsLeft = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));

  const signInWithEmail = async () => {
    if (Date.now() < cooldownUntil) return;

    setBusy(true);
    setStatus(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: redirectTo,
        },
      });
      if (error) throw error;

      // Simple anti-spam cooldown to avoid Supabase email rate limits.
      setCooldownUntil(Date.now() + 60_000);
      setStatus("Lien envoyé. Vérifie tes emails (attends ~1 minute avant de renvoyer). ");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Erreur lors de la connexion.";
      setStatus(msg);

      // If rate-limited, enforce a longer cooldown.
      if (typeof msg === "string" && msg.toLowerCase().includes("rate limit")) {
        setCooldownUntil(Date.now() + 5 * 60_000);
      }
    } finally {
      setBusy(false);
    }
  };

  const signInWithOAuth = async (provider: "google" | "azure") => {
    setBusy(true);
    setStatus(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo },
      });
      if (error) throw error;
      // OAuth will redirect.
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Erreur OAuth.";
      setStatus(msg);
      setBusy(false);
    }
  };

  return (
    <main className="bg-[#022B4A] text-white">
      <Section>
        <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
          <h1 className="text-2xl font-extrabold tracking-tight">Connexion</h1>
          <p className="mt-2 text-sm text-white/70">
            Accès staff réservé. Connexion via email (magic link) ou SSO.
          </p>

          <div className="mt-8 space-y-3">
            <button
              className="w-full rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-extrabold text-white hover:bg-brand-500 disabled:opacity-60"
              disabled={busy}
              onClick={() => signInWithOAuth("google")}
            >
              Continuer avec Google
            </button>

            <button
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center text-sm font-extrabold text-white hover:bg-white/10 disabled:opacity-60"
              disabled={busy}
              onClick={() => signInWithOAuth("azure")}
            >
              Continuer avec Microsoft
            </button>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs font-semibold text-white/60">Email (magic link)</div>
              <div className="mt-3 flex gap-2">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="prenom.nom@club.fr"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/85 placeholder:text-white/40 outline-none"
                />
                <button
                  className="rounded-xl bg-brand-500 px-4 text-sm font-extrabold text-white hover:bg-[#0B6FB8] disabled:opacity-60"
                  disabled={busy || cooldownSecondsLeft > 0 || !email.includes("@")}
                  onClick={signInWithEmail}
                  title={cooldownSecondsLeft > 0 ? `Attends ${cooldownSecondsLeft}s` : undefined}
                >
                  {cooldownSecondsLeft > 0 ? `Attends ${cooldownSecondsLeft}s` : "Envoyer"}
                </button>
              </div>
              <div className="mt-3 text-xs text-white/60">Tu recevras un lien de connexion.</div>
            </div>

            {status ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                {status}
              </div>
            ) : null}

            <div className="pt-2">
              <Link href="/" className={`block w-full text-center ${ui.link.text}`.trim()}>
                Retour à l’accueil
              </Link>
            </div>

            <div className="text-xs text-white/50">
              Note : il faut activer les providers Google/Microsoft + les Redirect URLs dans Supabase.
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
