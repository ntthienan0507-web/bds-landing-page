// Static project data (will be replaced with CMS later)
export interface ProjectData {
  slug: string;
  title: string;
  location: string;
  price: string;
  priceFrom: number;
  priceTo: number;
  investor: string;
  legal: string;
  description: string;
  highlights: string[];
  amenities: string[];
  images: string[];
}

export const projects: ProjectData[] = [
  {
    slug: "chung-cu-abc",
    title: "Chung Cư ABC - Căn Hộ Cao Cấp Quận 7",
    location: "Đường Nguyễn Lương Bằng, Quận 7, TP.HCM",
    price: "2.5 - 4.5 tỷ",
    priceFrom: 2_500_000_000,
    priceTo: 4_500_000_000,
    investor: "Công ty ABC Development",
    legal: "Sổ hồng lâu dài",
    description:
      "Chung cư ABC là dự án căn hộ cao cấp tọa lạc tại vị trí đắc địa Quận 7. Với thiết kế hiện đại, tiện ích đẳng cấp 5 sao, đây là lựa chọn hoàn hảo cho gia đình trẻ và nhà đầu tư thông minh.",
    highlights: [
      "Vị trí đắc địa - Chỉ 5 phút đến Phú Mỹ Hưng",
      "Thiết kế Singapore - Tối ưu không gian sống",
      "Pháp lý hoàn chỉnh - Sổ hồng lâu dài",
      "Tiện ích 5 sao - Hồ bơi, gym, spa, BBQ",
      "Thanh toán linh hoạt - Chỉ 30% nhận nhà",
    ],
    amenities: [
      "Hồ bơi vô cực",
      "Phòng gym hiện đại",
      "Spa & sauna",
      "Khu BBQ ngoài trời",
      "Sân chơi trẻ em",
      "Công viên cây xanh",
      "Bãi đậu xe thông minh",
      "An ninh 24/7",
    ],
    images: [
      "/images/projects/chung-cu-abc-1.jpg",
      "/images/projects/chung-cu-abc-2.jpg",
      "/images/projects/chung-cu-abc-3.jpg",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
