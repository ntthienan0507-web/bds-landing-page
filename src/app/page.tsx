import Link from "next/link";
import Image from "next/image";
import { MapPin, TrendingUp, Shield, Users } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { LeadForm } from "@/components/forms/lead-form";
import { projects } from "@/lib/projects-data";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-blue-800 py-20 text-white lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Content */}
              <div className="flex flex-col justify-center">
                <h1 className="mb-6 text-4xl font-bold leading-tight lg:text-5xl xl:text-6xl">
                  Đầu Tư Bất Động Sản <br />
                  <span className="text-yellow-400">Sinh Lời An Toàn</span>
                </h1>
                <p className="mb-8 text-lg text-blue-100 lg:text-xl">
                  Tìm kiếm căn hộ, chung cư với giá tốt nhất. Được tư vấn bởi
                  chuyên gia với hơn 10 năm kinh nghiệm.
                </p>

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-400">500+</p>
                    <p className="text-sm text-blue-200">Dự án</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-400">10,000+</p>
                    <p className="text-sm text-blue-200">Khách hàng</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-400">15+</p>
                    <p className="text-sm text-blue-200">Năm kinh nghiệm</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-400">99%</p>
                    <p className="text-sm text-blue-200">Hài lòng</p>
                  </div>
                </div>
              </div>

              {/* Lead Form */}
              <div className="rounded-xl bg-white p-6 text-foreground shadow-2xl lg:p-8">
                <h2 className="mb-2 text-xl font-bold text-primary">
                  Nhận tư vấn miễn phí
                </h2>
                <p className="mb-6 text-sm text-muted">
                  Để lại thông tin để được tư vấn bởi chuyên gia
                </p>
                <LeadForm source="SEO" />
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-2xl font-bold lg:text-3xl">
              Tại sao chọn chúng tôi?
            </h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Lợi nhuận cao</h3>
                <p className="text-sm text-muted">
                  Cam kết lợi nhuận tối thiểu 15%/năm với các dự án được chọn lọc
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Pháp lý rõ ràng</h3>
                <p className="text-sm text-muted">
                  100% dự án đều có pháp lý hoàn chỉnh, sổ hồng trao tay
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Tư vấn chuyên nghiệp</h3>
                <p className="text-sm text-muted">
                  Đội ngũ chuyên gia với hơn 10 năm kinh nghiệm trong ngành
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Vị trí đắc địa</h3>
                <p className="text-sm text-muted">
                  Chỉ giới thiệu các dự án tại vị trí tiềm năng, hạ tầng hoàn chỉnh
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="bg-gray-50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-2xl font-bold lg:text-3xl">
              Dự án nổi bật
            </h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/du-an/${project.slug}`}
                  className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-video">
                    <Image
                      src={project.images[0] || "/images/placeholder.jpg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-semibold group-hover:text-primary">
                      {project.title}
                    </h3>

                    <div className="mb-4 flex items-center gap-2 text-sm text-muted">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">
                        {project.price}
                      </span>
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        {project.legal}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/du-an"
                className="inline-block rounded-lg border-2 border-primary px-8 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                Xem tất cả dự án
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-secondary py-16 text-white lg:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-4 text-2xl font-bold lg:text-3xl">
              Sẵn sàng đầu tư thông minh?
            </h2>
            <p className="mb-8 text-lg text-orange-100">
              Liên hệ ngay để được tư vấn miễn phí bởi chuyên gia của chúng tôi
            </p>
            <a
              href="tel:0909123456"
              className="inline-block rounded-lg bg-white px-8 py-4 font-semibold text-secondary transition-colors hover:bg-gray-100"
            >
              Gọi ngay: 0909 123 456
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
