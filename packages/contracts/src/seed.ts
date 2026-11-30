import {
  MemberDetailSchema,
  TeamInfoSchema,
  type MemberDetail,
  type MemberSummary,
  type TeamInfo,
} from "./schemas.js";

const rawTeamInfo = {
  name: "QuadCore Studio",
  slogan: "Từ bài toán nghiệp vụ đến sản phẩm thực chiến — nhanh, gọn, kiểm chứng bằng dữ liệu.",
  description:
    "Chúng tôi là đội ngũ phát triển sản phẩm tinh gọn gồm 4 vai trò cốt lõi (PM, BA, FE, BE) phối hợp theo quy trình Open-SDLC: làm rõ phạm vi trước khi code, hợp đồng dữ liệu chặt chẽ, kiểm thử tự động từ Unit đến E2E và bàn giao minh bạch.",
  workingPrinciples: [
    "Khớp đúng bài toán nghiệp vụ & Acceptance Criteria trước khi triển khai",
    "Type-safe end-to-end từ Backend API đến giao diện người dùng",
    "Thiết kế tinh gọn, ưu tiên tốc độ tải và trải nghiệm di động",
  ],
  highlights: [
    { label: "Vai trò cốt lõi", value: "4 Chuyên gia" },
    { label: "Chuẩn kiểm thử", value: "Unit + API + E2E" },
    { label: "Thời gian phản hồi", value: "< 24 giờ" },
  ],
  ctaLabel: "Khám phá đội ngũ",
  secondaryCtaLabel: "Liên hệ hợp tác",
  contactEmail: "hello@quadcore-studio.example.com",
} satisfies TeamInfo;

const rawMembers: MemberDetail[] = [
  {
    id: "pm-minh-anh",
    slug: "nguyen-minh-anh",
    fullName: "Nguyễn Minh Anh",
    role: "PM",
    title: "Product & Project Manager",
    avatarUrl: "/avatars/pm-minh-anh.svg",
    shortBio:
      "Điều phối lộ trình sản phẩm, chốt phạm vi MVP thực dụng và giữ nhịp bàn giao đúng hẹn giữa các bộ phận.",
    skills: ["Product Roadmap", "Agile / Scrum", "Stakeholder Alignment", "Risk Management", "KPI & Metrics"],
    location: "TP. Hồ Chí Minh",
    yearsOfExperience: 6,
    experience: [
      "6+ năm quản lý sản phẩm SaaS B2B và nền tảng thương mại điện tử quy mô 100K+ người dùng/tháng.",
      "Thiết lập quy trình Sprint Delivery theo chuẩn Open-SDLC, rút ngắn 30% thời gian đưa MVP ra thị trường.",
      "Điều phối nhóm liên chức năng (BA, FE, BE, QA) qua hơn 12 chu kỳ phát hành liên tục không gián đoạn.",
    ],
    notableProjects: [
      {
        title: "Merchant Ops Hub",
        roleInProject: "Lead Product Manager",
        summary: "Xây dựng cổng vận hành cho 3.500+ cửa hàng bán lẻ, tối ưu quy trình xử lý đơn và đối soát.",
        impact: "Giảm 42% thời gian thao tác thủ công",
        url: "https://github.com/Phuc3326/AI_THUC_CHIEN_2026",
      },
      {
        title: "EduTrack Analytics",
        roleInProject: "Project Manager",
        summary: "Ra mắt MVP hệ thống theo dõi tiến độ học tập cho khối doanh nghiệp trong 5 tuần.",
        impact: "Đạt 94% tỷ lệ duy trì sử dụng sau 3 tháng",
      },
    ],
    links: {
      email: "minhanh.pm@quadcore-studio.example.com",
      linkedin: "https://www.linkedin.com/in/minhanh-pm-example",
      github: "https://github.com/Phuc3326",
    },
  },
  {
    id: "ba-thao-vy",
    slug: "tran-thao-vy",
    fullName: "Trần Thảo Vy",
    role: "BA",
    title: "Senior Business Analyst",
    avatarUrl: "/avatars/ba-thao-vy.svg",
    shortBio:
      "Chuyển hóa yêu cầu mơ hồ từ Stakeholder thành SRS rõ ràng, mô hình dữ liệu chuẩn và bộ Acceptance Criteria kiểm thử được.",
    skills: ["SRS & User Stories", "BPMN 2.0", "Data Modeling", "Acceptance Criteria", "UX Wireframing"],
    location: "TP. Hồ Chí Minh",
    yearsOfExperience: 5,
    experience: [
      "5 năm phân tích nghiệp vụ cho các hệ thống FinTech, đặt lịch dịch vụ và quản trị nội bộ.",
      "Chuẩn hóa bộ tài liệu SRS + Decision Log giúp giảm 60% số lần sửa lại yêu cầu giữa Sprint.",
      "Phối hợp chặt chẽ cùng Architect và QA để ánh xạ từng Acceptance Criterion thành test case tự động.",
    ],
    notableProjects: [
      {
        title: "SmartBooking Enterprise",
        roleInProject: "Lead Business Analyst",
        summary: "Thiết kế luồng đặt lịch đa chi nhánh và ma trận phân quyền cho hơn 200 phòng họp.",
        impact: "Loại bỏ 100% lỗi trùng lịch ở giờ cao điểm",
      },
      {
        title: "KYC Onboarding Flow",
        roleInProject: "Business Analyst",
        summary: "Tái cấu trúc quy trình định danh khách hàng số từ 9 bước xuống còn 4 bước.",
        impact: "Tăng 28% tỷ lệ hoàn tất đăng ký",
      },
    ],
    links: {
      email: "thaovy.ba@quadcore-studio.example.com",
      linkedin: "https://www.linkedin.com/in/thaovy-ba-example",
      portfolio: "https://example.com/thaovy-ba",
    },
  },
  {
    id: "fe-hoang-nam",
    slug: "le-hoang-nam",
    fullName: "Lê Hoàng Nam",
    role: "FE",
    title: "Senior Frontend Engineer",
    avatarUrl: "/avatars/fe-hoang-nam.svg",
    shortBio:
      "Chuyên xây dựng giao diện Next.js & TypeScript tốc độ cao, responsive chuẩn mobile-first và đạt chuẩn Accessibility.",
    skills: ["TypeScript", "Next.js", "React 19", "Tailwind CSS", "Playwright & Vitest"],
    location: "Hà Nội",
    yearsOfExperience: 5,
    experience: [
      "5 năm phát triển ứng dụng web React/Next.js với TypeScript strict mode và hệ thống Design System.",
      "Tối ưu Core Web Vitals (LCP < 1.8s) và trải nghiệm người dùng cho các trang giới thiệu doanh nghiệp và Dashboard.",
      "Áp dụng Testing Library + Playwright E2E đảm bảo giao diện ổn định trước mọi kịch bản API chậm hoặc lỗi.",
    ],
    notableProjects: [
      {
        title: "DesignSystem UI Kit",
        roleInProject: "Frontend Architect",
        summary: "Xây dựng thư viện 40+ component accessible dùng Tailwind CSS & Radix primitives cho 4 sản phẩm.",
        impact: "Tăng 2x tốc độ dựng tính năng mới",
        url: "https://github.com/Phuc3326/AI_THUC_CHIEN_2026",
      },
      {
        title: "FinSight Portal",
        roleInProject: "Senior Frontend Developer",
        summary: "Phát triển portal báo cáo tài chính thời gian thực tương thích mượt trên Desktop và Mobile.",
        impact: "Lighthouse Performance 98/100",
      },
    ],
    links: {
      email: "hoangnam.fe@quadcore-studio.example.com",
      linkedin: "https://www.linkedin.com/in/hoangnam-fe-example",
      github: "https://github.com/Phuc3326",
      portfolio: "https://example.com/hoangnam-fe",
    },
  },
  {
    id: "be-huu-phuc",
    slug: "huynh-huu-phuc",
    fullName: "Huỳnh Hữu Phúc",
    role: "BE",
    title: "Backend & Platform Engineer",
    avatarUrl: "/avatars/be-huu-phuc.svg",
    shortBio:
      "Thiết kế kiến trúc API ổn định, hợp đồng dữ liệu chặt chẽ với Zod/OpenAPI và hạ tầng container sẵn sàng triển khai.",
    skills: ["Node.js / TypeScript", "REST API", "Zod Validation", "PostgreSQL", "Docker & CI/CD"],
    location: "TP. Hồ Chí Minh",
    yearsOfExperience: 5,
    experience: [
      "5 năm thiết kế dịch vụ Backend hướng hợp đồng (contract-first), tích hợp API hiệu năng cao và Docker hóa hạ tầng.",
      "Xây dựng lớp Repository trừu tượng và validation tại mọi boundary, đảm bảo zero-crash khi dữ liệu đầu vào bất thường.",
      "Tự động hóa pipeline CI/CD trên GitHub Actions với Unit, API Integration và E2E verification gate.",
    ],
    notableProjects: [
      {
        title: "Unified Catalog API",
        roleInProject: "Lead Backend Engineer",
        summary: "Thiết kế REST API phục vụ 50K+ request/phút với p95 dưới 80ms và contract test tự động.",
        impact: "99.98% uptime trong 12 tháng",
        url: "https://github.com/Phuc3326/AI_THUC_CHIEN_2026",
      },
      {
        title: "CloudReady Starter",
        roleInProject: "Platform Engineer",
        summary: "Chuẩn hóa Docker multi-stage build và healthcheck pipeline cho các dịch vụ Node.js/Go.",
        impact: "Giảm 55% dung lượng container image",
      },
    ],
    links: {
      email: "huuphuc.be@quadcore-studio.example.com",
      linkedin: "https://www.linkedin.com/in/huuphuc-be-example",
      github: "https://github.com/Phuc3326",
    },
  },
];

export const seedTeamInfo: TeamInfo = TeamInfoSchema.parse(rawTeamInfo);

export const seedMembers: MemberDetail[] = rawMembers.map((member) =>
  MemberDetailSchema.parse(member)
);

export function toMemberSummary(member: MemberDetail): MemberSummary {
  return {
    id: member.id,
    slug: member.slug,
    fullName: member.fullName,
    role: member.role,
    title: member.title,
    avatarUrl: member.avatarUrl,
    shortBio: member.shortBio,
    skills: member.skills,
  };
}
