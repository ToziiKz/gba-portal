import { Suspense } from "react";
import CallbackClient from "./CallbackClient";

export default async function AuthCallbackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/dashboard";
  const code = typeof sp.code === "string" ? sp.code : null;

  return (
    <Suspense>
      <CallbackClient nextPath={next} code={code} />
    </Suspense>
  );
}
