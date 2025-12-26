/**
 * Script to migrate static data to Sanity CMS
 *
 * Usage:
 *   npx tsx scripts/migrate-to-sanity.ts           # Migrate all
 *   npx tsx scripts/migrate-to-sanity.ts projects  # Only projects
 *   npx tsx scripts/migrate-to-sanity.ts landing   # Only landing pages
 */

import "dotenv/config";
import { createClient } from "@sanity/client";
import { projects } from "../src/lib/projects-data";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_AUTH_TOKEN;

if (!projectId || !token) {
  console.error("❌ Missing env vars:");
  console.error("   - NEXT_PUBLIC_SANITY_PROJECT_ID");
  console.error("   - SANITY_AUTH_TOKEN (get from sanity.io/manage)");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2024-01-01",
  useCdn: false,
});

// Sample landing pages data
const landingPages = [
  {
    slug: "bat-dong-san-cao-cap",
    title: "Bất Động Sản Cao Cấp TP.HCM",
    template: "classic",
    hero: {
      headline: "Đầu Tư Bất Động Sản Cao Cấp",
      subheadline: "Cơ hội sở hữu căn hộ và biệt thự đẳng cấp tại các vị trí vàng TP.HCM",
      ctaText: "Nhận tư vấn miễn phí",
    },
    stats: [
      { value: "50+", label: "Dự án đang mở bán" },
      { value: "10,000+", label: "Khách hàng tin tưởng" },
      { value: "15+", label: "Năm kinh nghiệm" },
    ],
    features: [
      { icon: "TrendingUp", title: "Tiềm năng tăng giá", description: "Vị trí đắc địa, hạ tầng phát triển" },
      { icon: "Shield", title: "Pháp lý minh bạch", description: "Sổ hồng lâu dài, chủ đầu tư uy tín" },
      { icon: "Users", title: "Hỗ trợ tận tâm", description: "Đội ngũ tư vấn chuyên nghiệp 24/7" },
    ],
    cta: {
      headline: "Sẵn sàng đầu tư?",
      description: "Liên hệ ngay để nhận bảng giá và ưu đãi mới nhất",
      buttonText: "Gọi ngay",
    },
    seo: {
      title: "Bất Động Sản Cao Cấp TP.HCM | Căn Hộ & Biệt Thự",
      description: "Khám phá các dự án bất động sản cao cấp tại TP.HCM. Căn hộ, biệt thự từ các chủ đầu tư uy tín.",
      keywords: ["bất động sản cao cấp", "căn hộ tphcm", "biệt thự"],
    },
  },
  {
    slug: "vinhomes-collection",
    title: "Vinhomes Collection 2025",
    template: "luxury",
    hero: {
      headline: "Vinhomes - Đẳng Cấp Sống Thượng Lưu",
      subheadline: "Bộ sưu tập các dự án Vinhomes đang mở bán với ưu đãi đặc biệt",
      ctaText: "Khám phá ngay",
    },
    stats: [
      { value: "500ha+", label: "Tổng diện tích" },
      { value: "100,000+", label: "Cư dân Vinhomes" },
      { value: "#1", label: "Thương hiệu BĐS" },
    ],
    features: [
      { icon: "Building", title: "Quy mô lớn", description: "Đại đô thị đồng bộ, tiện ích all-in-one" },
      { icon: "Star", title: "Thương hiệu #1", description: "Vingroup - Tập đoàn uy tín hàng đầu" },
      { icon: "Percent", title: "Ưu đãi hấp dẫn", description: "Chiết khấu lên đến 15%, hỗ trợ vay 70%" },
    ],
    cta: {
      headline: "Đăng ký nhận ưu đãi",
      description: "Để lại thông tin để nhận bảng giá và booking sớm nhất",
      buttonText: "Đăng ký ngay",
    },
    seo: {
      title: "Vinhomes Collection 2025 | Ưu Đãi Đặc Biệt",
      description: "Tổng hợp các dự án Vinhomes đang mở bán 2025. Ưu đãi lên đến 15%.",
      keywords: ["vinhomes", "vinhomes 2025", "căn hộ vinhomes"],
    },
  },
  {
    slug: "du-an-ven-bien",
    title: "Dự Án Ven Biển - Nghỉ Dưỡng & Đầu Tư",
    template: "ocean",
    hero: {
      headline: "Sở Hữu Thiên Đường Ven Biển",
      subheadline: "Căn hộ và biệt thự view biển - Vừa nghỉ dưỡng, vừa sinh lời",
      ctaText: "Tìm hiểu thêm",
    },
    stats: [
      { value: "13km", label: "Bờ biển riêng" },
      { value: "20%+", label: "Lợi nhuận cho thuê" },
      { value: "365", label: "Ngày nắng đẹp" },
    ],
    features: [
      { icon: "Waves", title: "View biển tuyệt đẹp", description: "Đón bình minh mỗi sáng từ ban công" },
      { icon: "TrendingUp", title: "Đầu tư sinh lời", description: "Cho thuê du lịch lợi nhuận cao" },
      { icon: "Palmtree", title: "Nghỉ dưỡng đẳng cấp", description: "Tiện ích resort 5 sao" },
    ],
    cta: {
      headline: "Đặt lịch tham quan",
      description: "Trải nghiệm thực tế dự án cùng đội ngũ tư vấn",
      buttonText: "Đặt lịch ngay",
    },
    seo: {
      title: "Dự Án Ven Biển | Căn Hộ & Biệt Thự View Biển",
      description: "Sở hữu bất động sản ven biển - Nghỉ dưỡng và đầu tư sinh lời.",
      keywords: ["căn hộ ven biển", "biệt thự biển", "bđs nghỉ dưỡng"],
    },
  },
];

async function migrateProjects() {
  console.log("📦 Migrating projects...\n");

  for (const project of projects) {
    const doc = {
      _type: "project",
      _id: `project-${project.slug}`,
      title: project.title,
      slug: { _type: "slug", current: project.slug },
      template: project.template || "classic",
      location: project.location,
      price: project.price,
      priceFrom: project.priceFrom,
      priceTo: project.priceTo,
      investor: project.investor,
      legal: project.legal,
      description: project.description,
      highlights: project.highlights,
      amenities: project.amenities,
      isActive: true,
      isAdsPage: false,
    };

    try {
      await client.createOrReplace(doc);
      console.log(`  ✅ ${project.title}`);
    } catch (err) {
      console.error(`  ❌ ${project.title}:`, err);
    }
  }
}

async function migrateLandingPages() {
  console.log("📄 Migrating landing pages...\n");

  for (const page of landingPages) {
    const doc = {
      _type: "landingPage",
      _id: `landing-${page.slug}`,
      title: page.title,
      slug: { _type: "slug", current: page.slug },
      template: page.template,
      hero: page.hero,
      stats: page.stats,
      features: page.features,
      cta: page.cta,
      seo: page.seo,
      isActive: true,
    };

    try {
      await client.createOrReplace(doc);
      console.log(`  ✅ ${page.title}`);
    } catch (err) {
      console.error(`  ❌ ${page.title}:`, err);
    }
  }
}

async function migrateSiteSettings() {
  console.log("⚙️ Migrating site settings...\n");

  const doc = {
    _type: "siteSettings",
    _id: "siteSettings", // Singleton
    siteName: "BĐS Đầu Tư",
    hotline: "0909 123 456",
    email: "contact@bds-dautu.vn",
    address: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    zaloLink: "https://zalo.me/0909123456",
    seoTitle: "BĐS Đầu Tư - Căn Hộ & Biệt Thự Cao Cấp TP.HCM",
    seoDescription: "Chuyên tư vấn mua bán căn hộ, biệt thự cao cấp tại TP.HCM. Dự án từ Vinhomes, Novaland, và các chủ đầu tư uy tín.",
    socialLinks: {
      facebook: "https://facebook.com/bdsdautu",
      youtube: "https://youtube.com/@bdsdautu",
      tiktok: "https://tiktok.com/@bdsdautu",
    },
  };

  try {
    await client.createOrReplace(doc);
    console.log("  ✅ Site Settings");
  } catch (err) {
    console.error("  ❌ Site Settings:", err);
  }
}

async function migrate() {
  const arg = process.argv[2];

  console.log("🚀 Starting migration...\n");

  if (!arg || arg === "projects") {
    await migrateProjects();
    console.log("");
  }

  if (!arg || arg === "landing") {
    await migrateLandingPages();
    console.log("");
  }

  if (!arg || arg === "settings") {
    await migrateSiteSettings();
    console.log("");
  }

  // Always migrate settings if running all
  if (!arg) {
    await migrateSiteSettings();
    console.log("");
  }

  console.log("🎉 Migration complete!");
  console.log("📝 Note: Images need to be uploaded manually via Sanity Studio");
}

migrate();
