"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CallbackClient({
  nextPath,
  code,
}: {
  nextPath: string;
  code: string | null;
}) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [status, setStatus] = useState<string>("Finalisation de la connexion…");
  const [errorDetails, setErrorDetails] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      // PKCE code flow (magic link + OAuth)
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          setStatus("Erreur : impossible de finaliser la session.");
          setErrorDetails(`${error.name}: ${error.message}`);
          return;
        }

        router.replace(nextPath);
        router.refresh();
        return;
      }

      // Fallback: if a provider used implicit flow, Supabase may auto-detect.
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        router.replace(nextPath);
        router.refresh();
        return;
      }

      router.replace(`/login?error=missing-code`);
    };

    run();
  }, [code, nextPath, router, supabase]);

  return (
    <main className="min-h-[60vh] bg-[#022B4A] text-white">
      <div className="mx-auto max-w-md px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-lg font-extrabold">Connexion</div>
          <div className="mt-2 text-sm text-white/70">{status}</div>

          {errorDetails ? (
            <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-xs text-white/80">
              <div className="font-semibold">Détails</div>
              <div className="mt-2 font-mono break-words">{errorDetails}</div>
              <div className="mt-3 text-white/70">
                Astuce : le magic link doit être ouvert dans le même navigateur/profil que celui qui a demandé le lien.
              </div>
              <button
                type="button"
                onClick={() => router.replace(`/login?error=auth-code`)}
                className="mt-4 w-full rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                Retour connexion
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
