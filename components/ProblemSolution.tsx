import { content } from "@/lib/content";

export default function ProblemSolution() {
  return (
    <section className="container-px py-16">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="card">
          <div className="text-xs font-semibold uppercase tracking-wide text-red-400">Le problème</div>
          <h3 className="mt-3 text-xl font-semibold">{content.problemTitle}</h3>
          <p className="mt-3 text-muted">{content.problemText}</p>
        </div>
        <div className="card">
          <div className="text-xs font-semibold uppercase tracking-wide text-emerald-400">La solution</div>
          <h3 className="mt-3 text-xl font-semibold">{content.solutionTitle}</h3>
          <p className="mt-3 text-muted">{content.solutionText}</p>
        </div>
      </div>
    </section>
  );
}
