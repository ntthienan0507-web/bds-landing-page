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
  template?: "classic" | "modern" | "minimal" | "luxury" | "ocean";
  // Tracking (optional - set per project in Sanity for flexibility)
  gaId?: string;
  fbPixelId?: string;
  gadsConversionId?: string;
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
    template: "classic",
  },
  {
    slug: "the-royal-residence",
    title: "The Royal Residence",
    location: "Thảo Điền, Quận 2, TP.HCM",
    price: "15 - 50 tỷ",
    priceFrom: 15_000_000_000,
    priceTo: 50_000_000_000,
    investor: "Tập đoàn Royal Group",
    legal: "Sổ hồng vĩnh viễn",
    description:
      "The Royal Residence - Biệt thự triệu đô giữa lòng Thảo Điền. Không gian sống đẳng cấp hoàng gia với thiết kế độc bản từ kiến trúc sư hàng đầu châu Âu. Nơi hội tụ tinh hoa của sự sang trọng và đẳng cấp.",
    highlights: [
      "Thiết kế độc bản từ kiến trúc sư Ý",
      "View sông Sài Gòn 180 độ",
      "Private elevator - Thang máy riêng",
      "Concierge service 24/7",
      "Wine cellar & cigar lounge",
      "Bến du thuyền riêng",
    ],
    amenities: [
      "Hồ bơi vô cực",
      "Sky lounge",
      "Private cinema",
      "Spa & wellness",
      "Tennis court",
      "Golf simulator",
      "Helipad",
      "Wine cellar",
      "Cigar lounge",
      "Yacht dock",
      "Butler service",
      "Valet parking",
    ],
    images: [
      "/images/projects/chung-cu-abc-1.jpg",
      "/images/projects/chung-cu-abc-2.jpg",
      "/images/projects/chung-cu-abc-3.jpg",
    ],
    template: "luxury",
  },
  {
    slug: "vinhomes-can-gio",
    title: "Vinhomes Green Paradise Cần Giờ",
    location: "Xã Long Hòa & TT Cần Thạnh, Huyện Cần Giờ, TP.HCM",
    price: "8 - 35 tỷ",
    priceFrom: 8_000_000_000,
    priceTo: 35_000_000_000,
    investor: "Tập đoàn Vingroup",
    legal: "Sổ hồng lâu dài",
    description:
      "Vinhomes Green Paradise - Siêu dự án khu đô thị lấn biển đầu tiên tại Việt Nam với quy mô 2.870 ha, tổng đầu tư 10 tỷ USD. Nơi giao thoa giữa rừng ngập mặn UNESCO và đại dương, kiến tạo thiên đường sống xanh độc nhất Sài Gòn.",
    highlights: [
      "Quy mô 2.870 ha - Đại đô thị lấn biển lớn nhất Việt Nam",
      "Bờ biển riêng 13km - Đường bờ biển tự nhiên hoang sơ",
      "Tòa tháp biểu tượng 108 tầng - Landmark cao nhất TPHCM",
      "4 phân khu: Haven Bay, Green Bay, Paradise, Grand Island",
      "Cầu Cần Giờ hoàn thành 2028 - Chỉ 45 phút đến Q1",
      "Khu bảo tồn sinh quyển UNESCO - Rừng ngập mặn nguyên sinh",
      "Safari park 122ha - Vườn thú mở lớn nhất Việt Nam",
      "Cảng du thuyền quốc tế 5 sao Landmark Harbour",
    ],
    amenities: [
      "Beach Club 13km",
      "Sân golf 36 lỗ PGA",
      "Casino quốc tế",
      "Vinpearl Resort 5*",
      "Vinmec Hospital",
      "Vinschool",
      "Vincom Plaza",
      "Yacht Marina",
      "Safari Park 122ha",
      "Aquarium",
      "Blue Waves Theatre",
      "Paradise Lagoon",
      "Convention Center",
      "Spa & Wellness",
      "Cảng tàu quốc tế",
    ],
    images: [
      "/images/projects/chung-cu-abc-1.jpg",
      "/images/projects/chung-cu-abc-2.jpg",
      "/images/projects/chung-cu-abc-3.jpg",
    ],
    template: "ocean",
  },
  {
    slug: "vinhomes-grand-park",
    title: "Vinhomes Grand Park",
    location: "Nguyễn Xiển, Long Thạnh Mỹ, TP. Thủ Đức, TP.HCM",
    price: "2.2 - 10 tỷ",
    priceFrom: 2_200_000_000,
    priceTo: 10_000_000_000,
    investor: "Tập đoàn Vingroup",
    legal: "Sổ hồng lâu dài",
    description:
      "Vinhomes Grand Park - Đại đô thị thông minh đẳng cấp quốc tế quy mô 271ha với 71 tòa cao tầng, hơn 43.500 căn hộ. Nơi an cư lý tưởng cho hơn 60.000 cư dân với hệ sinh thái tiện ích all-in-one từ Vingroup.",
    highlights: [
      "Quy mô 271ha - Đại đô thị lớn nhất phía Đông Sài Gòn",
      "71 tòa cao tầng - 43.500+ căn hộ đa dạng",
      "Vincom Mega Mall lớn nhất TP.HCM",
      "Công viên 36ha - Lớn gấp 2 lần Công viên Tao Đàn",
      "Vành đai 3 thông xe cuối 2025 - Kết nối toàn thành phố",
      "The Opus One - Hợp tác Samty Nhật Bản",
      "Glory Heights - Phân khu đắc địa nhất 2024",
      "60.000+ cư dân đang sinh sống",
    ],
    amenities: [
      "Vincom Mega Mall",
      "Vinschool",
      "Vinmec",
      "VinBus",
      "Công viên 36ha",
      "Hồ cảnh quan",
      "Sân golf mini",
      "Phố đi bộ",
      "Gym & Yoga",
      "Bể bơi vô cực",
      "BBQ garden",
      "Kids playground",
      "Sports complex",
      "Co-working space",
    ],
    images: [
      "/images/projects/chung-cu-abc-1.jpg",
      "/images/projects/chung-cu-abc-2.jpg",
      "/images/projects/chung-cu-abc-3.jpg",
    ],
    template: "modern",
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
