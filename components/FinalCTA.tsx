import { content, meta } from "@/lib/content";

export default function FinalCTA() {
  return (
    <section className="container-px py-20">
      <div className="card relative overflow-hidden bg-gradient-to-b from-primary/10 to-transparent text-center shadow-glow">
        <div className="px-6 py-14">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold md:text-4xl">{content.finalCtaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">{content.finalCtaText}</p>
          <a href={meta.paymentLink || "#pricing"} className="btn-primary mt-8">
            {content.finalCtaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
