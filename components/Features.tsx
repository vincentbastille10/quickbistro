import {
  Zap,
  Shield,
  Sparkles,
  BarChart3,
  Upload,
  Bell,
  FileText,
  LayoutDashboard,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { content } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = {
  zap: Zap,
  shield: Shield,
  sparkles: Sparkles,
  chart: BarChart3,
  upload: Upload,
  bell: Bell,
  file: FileText,
  dashboard: LayoutDashboard,
};

export default function Features() {
  return (
    <section id="features" className="container-px py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">{content.featuresTitle}</h2>
        <p className="mt-4 text-muted">{content.featuresSubtitle}</p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {content.features.map((f, i) => {
          const Icon = ICONS[f.icon] ?? CheckCircle2;
          return (
            <div key={i} className="card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-gradient text-white">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted">{f.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
