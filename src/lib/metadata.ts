import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Builds a page's metadata against a single, consistent shape. The page
 * title (used for <title> and templated by the root layout) and the fully
 * qualified title (used for Open Graph / Twitter, which don't inherit the
 * title template) are derived from the same short label so they can never
 * drift apart.
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
