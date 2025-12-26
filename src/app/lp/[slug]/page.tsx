import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getProjects, urlFor, type Project } from "@/lib/sanity";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects-data";
import { TemplateRenderer } from "@/components/templates";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static paths from both Sanity and static data
export async function generateStaticParams() {
  // Try to get slugs from Sanity (ads pages only)
  let sanityParams: { slug: string }[] = [];
  try {
    const projects = await getProjects();
    sanityParams = projects
      .filter((p: Project) => p.isAdsPage)
      .map((p: Project) => ({ slug: p.slug }));
  } catch {
    console.log("Sanity not configured, using static data");
  }

  // Get static slugs as fallback
  const staticSlugs = getAllProjectSlugs().map((slug) => ({ slug }));

  // Merge and dedupe
  const allSlugs = [...sanityParams, ...staticSlugs];
  const uniqueSlugs = allSlugs.filter(
    (item, index, self) => index === self.findIndex((t) => t.slug === item.slug)
  );

  return uniqueSlugs;
}

// Convert static project to Sanity-like format
function convertStaticToSanity(staticProject: ReturnType<typeof getProjectBySlug>): Project | null {
  if (!staticProject) return null;

  return {
    _id: staticProject.slug,
    title: staticProject.title,
    slug: staticProject.slug,
    template: staticProject.template || "modern", // Default to modern for ads pages
    location: staticProject.location,
    price: staticProject.price,
    investor: staticProject.investor,
    legal: staticProject.legal,
    description: staticProject.description,
    highlights: staticProject.highlights,
    amenities: staticProject.amenities,
    isAdsPage: true,
    // Tracking - from static data or fallback to env
    gaId: staticProject.gaId,
    fbPixelId: staticProject.fbPixelId,
    gadsConversionId: staticProject.gadsConversionId,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  // Try Sanity first
  let project: Project | null = null;
  try {
    project = await getProject(slug);
  } catch {
    // Fallback to static
  }

  // Fallback to static data
  if (!project) {
    project = convertStaticToSanity(getProjectBySlug(slug));
  }

  if (!project) {
    return { title: "Dự án không tồn tại" };
  }

  const imageUrl = project.mainImage ? urlFor(project.mainImage).width(1200).url() : undefined;

  return {
    title: `${project.title} | Ưu đãi đặc biệt`,
    description: project.description,
    robots: {
      index: false,
      follow: false,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default async function AdsLandingPage({ params }: PageProps) {
  const { slug } = await params;

  // Try Sanity first
  let project: Project | null = null;
  try {
    project = await getProject(slug);
  } catch {
    // Fallback to static
  }

  // Fallback to static data
  if (!project) {
    project = convertStaticToSanity(getProjectBySlug(slug));
  }

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* No index for ads pages */}
      <meta name="robots" content="noindex, nofollow" />

      <main>
        <TemplateRenderer
          template={project.template}
          project={project}
          isAdsPage
        />
      </main>
    </>
  );
}
