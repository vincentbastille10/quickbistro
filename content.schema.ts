// Content contract for premium templates.
// The business content lives in generated/*.json (produced by the LLM, content-only).
// Components NEVER hardcode copy — they read typed data from lib/content.ts.

export interface Stat {
  value: string;
  label: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AppContent {
  appName: string;
  tagline: string;
  heroBadge: string;
  heroTitle: string;
  heroHighlightedWords: string[];
  heroSubtitle: string;
  primaryCTA: string;
  secondaryCTA: string;
  stats: Stat[];
  featuresTitle: string;
  featuresSubtitle: string;
  features: Feature[];
  problemTitle: string;
  problemText: string;
  solutionTitle: string;
  solutionText: string;
  pricingTitle: string;
  pricingSubtitle: string;
  pricingPlans: PricingPlan[];
  faqTitle: string;
  faq: FaqItem[];
  finalCtaTitle: string;
  finalCtaText: string;
  finalCtaButton: string;
  footerText: string;
}

export interface AppImages {
  heroImage: string;
  dashboardImage: string;
  ogImage: string;
  imagePrompts: Record<string, string>;
}

export interface AppSeo {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export interface AppMeta {
  appName: string;
  appSlug: string;
  template: string;
  paymentLink: string;
  generatedAt: string;
}
