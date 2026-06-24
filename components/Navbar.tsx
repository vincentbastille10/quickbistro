import { meta } from "@/lib/content";

const links = [
  { href: "#features", label: "Fonctionnalités" },
  { href: "#pricing", label: "Tarifs" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl">
      <nav className="container-px flex h-16 items-center justify-between">
        <a href="#" className="text-lg font-bold tracking-tight">
          {meta.appName}
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <a href={meta.paymentLink || "#pricing"} className="btn-primary !px-5 !py-2 text-sm">
          Commencer
        </a>
      </nav>
    </header>
  );
}
