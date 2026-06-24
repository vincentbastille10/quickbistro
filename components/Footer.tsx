import { content } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="container-px flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted md:flex-row">
        <span>{content.footerText}</span>
        <div className="flex gap-6">
          <a href="#features" className="hover:text-white">
            Fonctionnalités
          </a>
          <a href="#pricing" className="hover:text-white">
            Tarifs
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
        </div>
      </div>
    </footer>
  );
}
