import { content } from "@/lib/content";

export default function TrustBar() {
  return (
    <section className="container-px py-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {content.stats.map((s, i) => (
          <div key={i} className="card text-center">
            <div className="gradient-text text-3xl font-bold">{s.value}</div>
            <div className="mt-1 text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
