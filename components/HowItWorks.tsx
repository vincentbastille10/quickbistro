const steps = [
  { n: "01", t: "Créez votre compte", d: "Démarrez en quelques minutes, sans configuration complexe." },
  { n: "02", t: "Configurez l'essentiel", d: "Adaptez l'outil à votre activité en quelques clics." },
  { n: "03", t: "Obtenez des résultats", d: "Gagnez du temps dès le premier jour." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="container-px py-20">
      <h2 className="text-center text-3xl font-bold md:text-4xl">Comment ça marche</h2>
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="card">
            <div className="gradient-text text-sm font-bold">{s.n}</div>
            <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm text-muted">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
