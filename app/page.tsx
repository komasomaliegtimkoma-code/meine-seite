import { headers } from "next/headers";

export default async function Page() {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unbekannt";
  const userAgent = h.get("user-agent") || "unbekannt";

  console.log("Besucher:", { ip, userAgent });

  return (
    <main style={{ padding: 32, fontFamily: "sans-serif" }}>
      <h1>ryan du hund</h1>
    </main>
  );
}