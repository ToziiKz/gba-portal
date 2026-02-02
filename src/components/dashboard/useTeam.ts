"use client";

function getCookie(name: string) {
  const m = document.cookie.match(
    new RegExp(`(?:^|; )${name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")}=([^;]*)`)
  );
  return m ? decodeURIComponent(m[1]) : undefined;
}

export function useTeam() {
  // Read once on mount render; cookie changes are not tracked automatically.
  const role = typeof document !== "undefined" ? getCookie("gba_role") : undefined;
  const team = typeof document !== "undefined" ? getCookie("gba_team") : undefined;

  return { team: team || undefined, role: role || undefined };
}
