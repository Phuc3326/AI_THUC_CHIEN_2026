export type FeatureTier = "core" | "nice-to-have" | "recommended";

export interface FbusFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  tier: FeatureTier;
  annotation: string;
}

export interface TeamMember {
  id: string;
  studentId: string;
  fullName: string;
  roleGroup: "BA/PM" | "Backend" | "Frontend" | "QA/DevOps";
  roleTitle: string;
  initials: string;
  accentColor: string;
  tagline: string;
  bio: string;
  fbusResponsibility: string;
  expertise: string[];
  highlights: string[];
  email: string;
  github: string;
}

export const STUDENT_FEATURES: FbusFeature[] = [
  {
    id: "st-1",
    code: "SV-01",
    title: "Tra cứu chuyến theo ngày & điểm đón",
    description:
      "Lọc nhanh danh sách xe theo ngày chạy, điểm đón; hiển thị giờ khởi hành, sức chứa và số ghế còn trống realtime.",
    tier: "core",
    annotation: "Indexed query theo (trip_date, pickup_point)",
  },
  {
    id: "st-2",
    code: "SV-02",
    title: "Đăng ký chỗ & Màn hình vé trực quan",
    description:
      "Xác nhận ngay 'Đã có chỗ' nếu còn ghế, hoặc tự động vào hàng chờ 'Đang chờ' kèm số thứ tự (#1, #2...) khi xe đầy.",
    tier: "core",
    annotation: "Trả trạng thái ngay trong 1 atomic request",
  },
  {
    id: "st-3",
    code: "SV-03",
    title: "Hủy chỗ & Tự động đôn hàng chờ (FIFO)",
    description:
      "Hủy lượt đã đặt bất kỳ lúc nào trước giờ cut-off; người đứng đầu hàng chờ (#1) lập tức được đôn lên 'Đã có chỗ'.",
    tier: "core",
    annotation: "Transaction đôn #1 + cập nhật thứ tự chờ",
  },
  {
    id: "st-4",
    code: "SV-04",
    title: "Định danh MSSV & Chống đặt trùng chuyến",
    description:
      "Khóa cứng 1 sinh viên chỉ giữ tối đa 1 chỗ trên mỗi chuyến và cảnh báo khi đặt 2 chuyến trùng giờ khởi hành.",
    tier: "recommended",
    annotation: "UNIQUE(trip_id, student_id) ở tầng DB",
  },
  {
    id: "st-5",
    code: "SV-05",
    title: "Mã vé & QR Check-in điện tử",
    description:
      "Cấp mã vé ngắn (ví dụ FBUS-8421) và QR code ngay trên màn hình vé để đối chiếu lên xe trong 2 giây.",
    tier: "recommended",
    annotation: "Giảm ùn tắc giờ cao điểm tại bến đón",
  },
  {
    id: "st-6",
    code: "SV-06",
    title: "Nhắc giờ đón & Thông báo đổi lịch",
    description:
      "Tự động gửi thông báo In-app/Email trước giờ xe chạy 30 phút, khi được đôn từ hàng chờ hoặc khi chuyến đổi giờ.",
    tier: "nice-to-have",
    annotation: "Event-driven notification worker",
  },
];

export const COORDINATOR_FEATURES: FbusFeature[] = [
  {
    id: "co-1",
    code: "DP-01",
    title: "Mở chuyến & Chống tranh chấp ghế cuối",
    description:
      "Cấu hình giờ chạy, điểm đón, sức chứa. Khi 2 sinh viên cùng bấm đặt ghế cuối, chỉ 1 người xác nhận, người còn lại vào hàng chờ.",
    tier: "core",
    annotation: "PostgreSQL SELECT ... FOR UPDATE row lock",
  },
  {
    id: "co-2",
    code: "DP-02",
    title: "Quản lý Có chỗ / Chờ & Điểm danh lên xe",
    description:
      "Tách biệt rõ 2 danh sách Có chỗ và Hàng chờ FIFO; đánh dấu từng sinh viên 'Đã lên xe' và đối chiếu tổng số với sức chứa.",
    tier: "core",
    annotation: "Realtime counter: Đã lên xe / Có chỗ / Sức chứa",
  },
  {
    id: "co-3",
    code: "DP-03",
    title: "Đổi lịch / Hủy chuyến kèm phát thông báo",
    description:
      "Cập nhật giờ khởi hành hoặc điểm đón khẩn cấp và tự động gửi thông báo hàng loạt tới toàn bộ hành khách của chuyến.",
    tier: "nice-to-have",
    annotation: "Audit log + Broadcast notification",
  },
  {
    id: "co-4",
    code: "DP-04",
    title: "Khóa hủy (Cut-off) & Đánh dấu Vắng mặt",
    description:
      "Chốt danh sách trước giờ chạy và hỗ trợ đánh dấu No-show tại bến để nhường ghế cho sinh viên chờ có mặt trực tiếp.",
    tier: "recommended",
    annotation: "Tối ưu tỷ lệ lấp đầy ghế thực tế",
  },
  {
    id: "co-5",
    code: "DP-05",
    title: "Tìm nhanh tại bến & Xuất danh sách CSV",
    description:
      "Tìm theo MSSV, tên hoặc mã vé trên giao diện mobile-friendly và xuất file CSV điểm danh phục vụ đối soát vận hành.",
    tier: "recommended",
    annotation: "CSV export an toàn chống formula injection",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "kiet",
    studentId: "CE200178",
    fullName: "Huỳnh Khắc Kiệt",
    roleGroup: "BA/PM",
    roleTitle: "Lead Business Analyst & Product Manager",
    initials: "HK",
    accentColor: "bg-orange-500",
    tagline: "Biến bài toán vận tải học đường thành đặc tả chính xác từng edge-case.",
    bio: "Điều phối lộ trình sản phẩm cho anti_antigravity, chịu trách nhiệm phân tích nghiệp vụ hàng chờ FIFO, quy tắc cut-off và bộ tiêu chí nghiệm thu Must-have / Nice-to-have.",
    fbusResponsibility:
      "Thiết kế luồng nghiệp vụ 2 tác nhân, ma trận trạng thái vé (Confirmed → Boarded / Cancelled / No-show) và kiểm soát phạm vi MVP.",
    expertise: ["Product Strategy", "BPMN 2.0", "Domain Modeling", "Edge-case Spec", "Agile Delivery"],
    highlights: [
      "Chuẩn hóa 11 luồng nghiệp vụ F-BUS từ 5 yêu cầu gốc với 0 điểm mù concurrency.",
      "Thiết lập quy trình sprint & tiêu chí nghiệm thu đo lường được cho toàn đội.",
    ],
    email: "kiet.ba@anti-antigravity.dev",
    github: "https://github.com/Phuc3326",
  },
  {
    id: "phuc",
    studentId: "SE201562",
    fullName: "Huỳnh Hữu Phúc",
    roleGroup: "Backend",
    roleTitle: "Backend & Distributed Systems Architect",
    initials: "HP",
    accentColor: "bg-slate-900",
    tagline: "Thiết kế transaction khóa ghế cuối: nhanh, chuẩn xác, zero-overbooking.",
    bio: "Kỹ sư Backend phụ trách kiến trúc cơ sở dữ liệu PostgreSQL, cơ chế khóa hàng (SELECT ... FOR UPDATE) xử lý tranh chấp đồng thời và bảo mật API.",
    fbusResponsibility:
      "Xây dựng Booking Transaction Engine, đảm bảo 100% không vượt sức chứa khi nhiều sinh viên đặt ghế cuối cùng mili-giây.",
    expertise: ["Node.js / TypeScript", "PostgreSQL Locking", "ACID Transactions", "REST API", "Security"],
    highlights: [
      "Triển khai cơ chế Row-level Lock loại bỏ hoàn toàn race condition ở ghế cuối.",
      "Thiết kế schema ràng buộc toàn vẹn dữ liệu chống đặt trùng & tự động đôn hàng chờ.",
    ],
    email: "phuc.be@anti-antigravity.dev",
    github: "https://github.com/Phuc3326",
  },
  {
    id: "ky",
    studentId: "SE200026",
    fullName: "Nguyễn Hà Cao Kỳ",
    roleGroup: "Backend",
    roleTitle: "Backend & Queue Workflow Engineer",
    initials: "CK",
    accentColor: "bg-emerald-600",
    tagline: "Đảm bảo hàng chờ FIFO công bằng tuyệt đối và thông báo đến đúng giây.",
    bio: "Chuyên gia thiết kế luồng xử lý bất đồng bộ, hàng chờ ưu tiên theo timestamp và hệ thống gửi nhắc lịch / thông báo đổi chuyến cho sinh viên.",
    fbusResponsibility:
      "Phát triển Waitlist Promotion Worker, Notification Dispatcher (nhắc giờ đón 30 phút) và API xuất báo cáo CSV cho điều phối viên.",
    expertise: ["Queue Systems", "TypeScript", "Cron / Workers", "Email & In-app Push", "API Design"],
    highlights: [
      "Xây dựng thuật toán đôn hàng chờ FIFO tự động kích hoạt ngay trong transaction hủy vé.",
      "Tích hợp pipeline thông báo thời gian thực khi đổi lịch chuyến hoặc thăng hạng chỗ.",
    ],
    email: "ky.be@anti-antigravity.dev",
    github: "https://github.com/Phuc3326",
  },
  {
    id: "thanh",
    studentId: "SE204238",
    fullName: "Nguyễn Khắc Thành",
    roleGroup: "Frontend",
    roleTitle: "Frontend & Interactive UI Engineer",
    initials: "KT",
    accentColor: "bg-sky-600",
    tagline: "Giao diện tối giản, phản hồi tức thì dưới 100ms trên cả mobile tại bến xe.",
    bio: "Kỹ sư Frontend chuyên Next.js App Router, Tailwind CSS và micro-interactions, tập trung vào trải nghiệm tra chuyến nhanh và màn hình vé QR rõ nét.",
    fbusResponsibility:
      "Thiết kế UI/UX cho Cổng Sinh viên (tra chuyến, vé trạng thái, thông báo) và Bảng điều phối điểm danh một chạm trên điện thoại.",
    expertise: ["Next.js / React", "TypeScript", "Tailwind CSS", "Motion UI", "Responsive UX"],
    highlights: [
      "Tối ưu thao tác check-in cho điều phối viên chỉ với 1 chạm và thanh đối chiếu sức chứa.",
      "Thiết kế hệ thống annotation & phản hồi trạng thái rõ ràng không gây rối mắt.",
    ],
    email: "thanh.fe@anti-antigravity.dev",
    github: "https://github.com/Phuc3326",
  },
  {
    id: "tung",
    studentId: "SE220063",
    fullName: "Dương Minh Tùng",
    roleGroup: "QA/DevOps",
    roleTitle: "QA Automation & Reliability Lead",
    initials: "MT",
    accentColor: "bg-violet-600",
    tagline: "Bắn 50 request đồng thời vào 1 ghế cuối trước khi cho phép code lên production.",
    bio: "Chuyên gia kiểm thử tự động và hạ tầng CI/CD, phụ trách viết kịch bản stress-test concurrency, E2E Playwright và đóng gói Docker/Vercel.",
    fbusResponsibility:
      "Xây dựng bộ test nghiệm thu race condition, kiểm thử luồng hủy-đôn hàng chờ và giám sát độ tin cậy hệ thống.",
    expertise: ["Playwright E2E", "Concurrency Testing", "Vitest", "Docker & CI/CD", "Observability"],
    highlights: [
      "Thiết kế kịch bản kiểm thử song song chứng minh 0 lỗi overbooking dưới tải cao.",
      "Tự động hóa pipeline build, typecheck và kiểm thử toàn trình trước mỗi lần phát hành.",
    ],
    email: "tung.qa@anti-antigravity.dev",
    github: "https://github.com/Phuc3326",
  },
];
