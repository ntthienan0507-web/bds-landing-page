import { type ResolveProductionUrlContext } from "sanity";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Resolve preview URL for "Open in new tab" button
export async function projectResolve(
  _prev: string | undefined,
  context: ResolveProductionUrlContext
): Promise<string | undefined> {
  const { document } = context;

  if (document._type === "project") {
    const slug = (document.slug as { current?: string })?.current;
    if (slug) {
      return `${baseUrl}/du-an/${slug}`;
    }
  }

  if (document._type === "landingPage") {
    const slug = (document.slug as { current?: string })?.current;
    if (slug) {
      return `${baseUrl}/lp/${slug}`;
    }
  }

  return undefined;
}
