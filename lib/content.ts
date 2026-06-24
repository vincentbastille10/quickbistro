// Single source of truth for rendered content.
// Loads the LLM-generated JSON and exposes it as typed objects.
// If the LLM never runs, the default generated/*.json shipped with the template
// keeps the site fully buildable (template-first, LLM-optional).

import type { AppContent, AppImages, AppSeo, AppMeta } from "@/content.schema";

import contentJson from "@/generated/content.generated.json";
import imagesJson from "@/generated/images.generated.json";
import seoJson from "@/generated/seo.generated.json";
import metaJson from "@/generated/app.meta.json";

export const content = contentJson as AppContent;
export const images = imagesJson as AppImages;
export const seo = seoJson as AppSeo;
export const meta = metaJson as AppMeta;
