import { Check } from "lucide-react";
import { content, meta } from "@/lib/content";

export default function Pricing() {
  return (
    <section id="pricing" className="container-px py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">{content.pricingTitle}</h2>
        <p className="mt-4 text-muted">{content.pricingSubtitle}</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-5 md:grid-cols-2">
        {content.pricingPlans.map((p, i) => (
          <div
            key={i}
            className={`card relative ${p.highlighted ? "shadow-glow ring-1 ring-primary/40" : ""}`}
          >
            {p.highlighted && (
              <span className="absolute -top-3 left-6 rounded-full bg-primary-gradient px-3 py-1 text-xs font-semibold text-white">
                Recommandé
              </span>
            )}
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <div className="mt-3 flex items-end gap-1">
              <span className="text-4xl font-bold">{p.price}</span>
              <span className="mb-1 text-sm text-muted">{p.period}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{p.description}</p>
            <ul className="mt-5 space-y-2">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-start gap-2 text-sm">
                  <Check size={16} className="mt-0.5 shrink-0 text-primary-2" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href={meta.paymentLink || "#"}
              className={`mt-6 w-full ${p.highlighted ? "btn-primary" : "btn-ghost"}`}
            >
              {p.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
