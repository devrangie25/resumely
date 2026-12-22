import { parsePublicStats } from "@/lib/analytics/stats";
import { createClient } from "@/lib/supabase/server";

export async function PlatformStats() {
  const supabase = await createClient();
  const { data } = await supabase.rpc("get_public_stats");
  const stats = parsePublicStats(data);
  const items = [
    { label: "People signed up", value: stats.users, tone: "text-users" },
    { label: "Resumes created", value: stats.resumes, tone: "text-resumes" },
    { label: "PDFs downloaded", value: stats.downloads, tone: "text-downloads" },
    {
      label: "Resumes emailed",
      value: stats.emails_sent,
      tone: "text-emails",
    },
  ] as const;

  return (
    <section className="border-t bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
        <p className="text-sm font-medium tracking-wide text-primary uppercase">
          Trusted in the wild
        </p>
        <h2 className="mt-2 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Built and used by people applying right now.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border bg-card p-5 shadow-sm"
            >
              <p
                className={`font-heading text-3xl font-semibold tabular-nums ${item.tone}`}
              >
                {item.value.toLocaleString()}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}