import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Building2, Shield, BadgeCheck } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { LeadForm } from "@/components/forms/lead-form";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Dự án không tồn tại" };
  }

  return {
    title: project.title,
    description: project.description,
    keywords: [
      project.title,
      "mua căn hộ",
      project.location,
      "đầu tư bất động sản",
    ],
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.images[0] ? [project.images[0]] : [],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // JSON-LD Schema for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: project.title,
    description: project.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: project.location,
    },
    offers: {
      "@type": "Offer",
      priceRange: project.price,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-blue-800 py-16 text-white lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Content */}
              <div>
                <h1 className="mb-4 text-3xl font-bold lg:text-4xl xl:text-5xl">
                  {project.title}
                </h1>

                <div className="mb-6 flex items-center gap-2 text-blue-200">
                  <MapPin className="h-5 w-5" />
                  <span>{project.location}</span>
                </div>

                <p className="mb-8 text-lg text-blue-100">
                  {project.description}
                </p>

                <div className="mb-8 grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-white/10 p-4">
                    <p className="text-sm text-blue-200">Giá từ</p>
                    <p className="text-xl font-bold">{project.price}</p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-4">
                    <p className="text-sm text-blue-200">Pháp lý</p>
                    <p className="text-xl font-bold">{project.legal}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Building2 className="h-5 w-5 text-blue-200" />
                  <span className="text-blue-100">
                    Chủ đầu tư: {project.investor}
                  </span>
                </div>
              </div>

              {/* Lead Form */}
              <div className="rounded-xl bg-white p-6 text-foreground shadow-2xl lg:p-8">
                <h2 className="mb-2 text-xl font-bold text-primary">
                  Nhận thông tin chi tiết
                </h2>
                <p className="mb-6 text-sm text-muted">
                  Để lại thông tin để nhận bảng giá và chính sách ưu đãi mới nhất
                </p>
                <LeadForm
                  projectSlug={project.slug}
                  projectName={project.title}
                  source="SEO"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-2xl font-bold lg:text-3xl">
              Điểm nổi bật của dự án
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-lg border border-border p-6"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <BadgeCheck className="h-5 w-5 text-primary" />
                  </div>
                  <p className="font-medium">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities Section */}
        <section className="bg-gray-50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-2xl font-bold lg:text-3xl">
              Tiện ích đẳng cấp
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {project.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm"
                >
                  <Shield className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 text-white lg:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-4 text-2xl font-bold lg:text-3xl">
              Đừng bỏ lỡ cơ hội đầu tư
            </h2>
            <p className="mb-8 text-lg text-blue-100">
              Liên hệ ngay hôm nay để nhận tư vấn miễn phí và ưu đãi đặc biệt
            </p>
            <a
              href="#top"
              className="inline-block rounded-lg bg-white px-8 py-4 font-semibold text-primary transition-colors hover:bg-gray-100"
            >
              Nhận tư vấn ngay
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
