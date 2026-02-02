"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/Container";
import { ui } from "@/components/ui";
import { nav, site } from "@/lib/site";
import { createClient } from "@/lib/supabase/client";

function NavLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={
        active
          ? `relative text-sm font-extrabold text-white ${ui.transition.base} ${ui.focus.ring}`
          : `${ui.link.text} ${ui.transition.base} ${ui.focus.ring}`
      }
    >
      {label}
      {active ? (
        <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-gradient-to-r from-[#2AA7FF] via-white/80 to-[#005596]" />
      ) : null}
    </Link>
  );
}

function initialsFromEmail(email: string) {
  const base = email.split("@")[0] || email;
  const parts = base
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const a = parts[0]?.[0] || "U";
  const b = parts[1]?.[0] || parts[0]?.[1] || "";
  return (a + b).toUpperCase();
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setEmail(data.user?.email ?? null);
      setLoadingAuth(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
      setLoadingAuth(false);
      router.refresh();
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router, supabase]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!userMenuOpen) return;

    const onDocClick = (e: MouseEvent) => {
      const el = userMenuRef.current;
      if (!el) return;
      if (e.target instanceof Node && el.contains(e.target)) return;
      setUserMenuOpen(false);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setUserMenuOpen(false);
    };

    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [userMenuOpen]);

  const logout = async () => {
    // Use a real navigation so the browser definitely applies Set-Cookie deletions.
    window.location.href = "/auth/logout";
  };

  const initials = email ? initialsFromEmail(email) : "";

  return (
    <header className="sticky top-3 z-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white/10 to-transparent" />

      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
              <Image src="/gba-logo.png" alt="Logo GBA" fill className="object-contain p-1" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">{site.fullName}</div>
              <div className="text-xs text-white/60">Intranet · CRM · Club</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <NavLink key={item.href} href={item.href} label={item.label} />
            ))}

            {loadingAuth ? null : email ? (
              <div ref={userMenuRef} className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
                  aria-haspopup="menu"
                  aria-expanded={userMenuOpen}
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-500/25 text-xs font-black text-white">
                    {initials}
                  </span>
                  <span className="hidden max-w-[220px] truncate text-xs text-white/70 xl:block">
                    {email}
                  </span>
                  <span className="text-white/70">▾</span>
                </button>

                {userMenuOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 top-[calc(100%+10px)] z-50 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#022B4A]/95 shadow-xl backdrop-blur"
                  >
                    <div className="px-4 py-3">
                      <div className="text-xs font-semibold text-white/60">Connecté</div>
                      <div className="mt-1 truncate text-sm font-semibold text-white/90">{email}</div>
                    </div>
                    <div className="h-px bg-white/10" />
                    <div className="p-2">
                      <Link
                        role="menuitem"
                        href="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="block rounded-xl px-3 py-2 text-sm font-semibold text-white/85 hover:bg-white/10"
                      >
                        Dashboard
                      </Link>
                      <button
                        role="menuitem"
                        type="button"
                        onClick={logout}
                        className="mt-1 block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-white/85 hover:bg-white/10"
                      >
                        Se déconnecter
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                href="/login"
                className="group relative overflow-hidden rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15"
              >
                <span className="relative z-10">Se connecter</span>
                <span className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                  <span className="absolute -left-12 top-0 h-full w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                </span>
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            {loadingAuth ? null : email ? (
              <button
                type="button"
                onClick={logout}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white"
              >
                Se déconnecter
              </button>
            ) : (
              <Link
                href="/login"
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white"
              >
                Login
              </Link>
            )}
            <button
              type="button"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/80"
            >
              <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      {open ? (
        <div className="md:hidden">
          <div
            className="fixed inset-0 z-40 bg-black/35 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="fixed inset-x-0 top-16 z-50 border-b border-white/10 bg-[#022B4A]/92 backdrop-blur">
            <Container>
              <div className="py-4">
                <div className="grid gap-3">
                  {nav.map((item) => (
                    <NavLink
                      key={item.href}
                      href={item.href}
                      label={item.label}
                      onClick={() => setOpen(false)}
                    />
                  ))}

                  {loadingAuth ? null : email ? (
                    <>
                      <Link
                        href="/dashboard"
                        onClick={() => setOpen(false)}
                        className="mt-2 rounded-2xl bg-brand-500 px-4 py-3 text-center text-sm font-extrabold text-white"
                      >
                        Dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          logout();
                        }}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-extrabold text-white"
                      >
                        Se déconnecter
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="mt-2 rounded-2xl bg-brand-500 px-4 py-3 text-center text-sm font-extrabold text-white"
                    >
                      Se connecter
                    </Link>
                  )}
                </div>
              </div>
            </Container>
          </div>
        </div>
      ) : null}
    </header>
  );
}
