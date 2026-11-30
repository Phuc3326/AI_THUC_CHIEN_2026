export type FeatureTier = "core" | "nice-to-have" | "recommended";

export interface FbusFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  tier: FeatureTier;
  note: string;
}

export interface TeamMember {
  id: string;
  studentId: string;
  fullName: string;
  roleGroup: "BA/PM" | "Backend" | "Frontend" | "QA";
  roleTitle: string;
  initials: string;
  accentColor: string;
  tagline: string;
  bio: string;
  fbusResponsibility: string;
  expertise: string[];
  highlights: string[];
  email: string;
}

export const STUDENT_FEATURES: FbusFeature[] = [
  {
    id: "st-1",
    code: "01",
    title: "Tra cứu chuyến theo ngày và điểm đón",
    description:
      "Tìm chuyến xe theo ngày chạy và điểm đón, xem rõ giờ khởi hành, sức chứa tối đa và số ghế còn trống.",
    tier: "core",
    note: "Hiển thị số chỗ còn lại theo thời gian thực",
  },
  {
    id: "st-2",
    code: "02",
    title: "Đăng ký chỗ & Xem vé trực tiếp",
    description:
      "Chọn chuyến để đăng ký. Màn hình vé hiển thị rõ trạng thái 'Đã có chỗ' hoặc 'Đang chờ' kèm số thứ tự chờ.",
    tier: "core",
    note: "Biết ngay kết quả có chỗ hay thứ tự chờ",
  },
  {
    id: "st-3",
    code: "03",
    title: "Hủy lượt đăng ký & Tự động chuyển chỗ",
    description:
      "Sinh viên chủ động hủy lượt đã đặt. Khi một chỗ đã xác nhận bị hủy, hệ thống tự động chuyển chỗ cho người đứng đầu hàng chờ.",
    tier: "core",
    note: "Không bỏ trống ghế khi có người hủy",
  },
  {
    id: "st-4",
    code: "04",
    title: "Chống đặt trùng chuyến & trùng giờ",
    description:
      "Mỗi sinh viên chỉ giữ tối đa một chỗ trên một chuyến và được cảnh báo nếu đặt hai chuyến trùng giờ chạy.",
    tier: "recommended",
    note: "Đảm bảo công bằng cho toàn bộ sinh viên",
  },
  {
    id: "st-5",
    code: "05",
    title: "Mã vé điểm danh nhanh tại bến",
    description:
      "Mỗi vé được cấp một mã định danh riêng giúp điều phối viên đối chiếu nhanh khi sinh viên lên xe.",
    tier: "recommended",
    note: "Giảm thời gian chờ xếp hàng tại điểm đón",
  },
  {
    id: "st-6",
    code: "06",
    title: "Nhắc giờ đón & Thông báo đổi lịch",
    description:
      "Gửi thông báo nhắc giờ trước khi xe chạy và báo ngay khi chuyến có thay đổi giờ khởi hành hoặc điểm đón.",
    tier: "nice-to-have",
    note: "Hạn chế tình trạng sinh viên lỡ chuyến",
  },
];

export const COORDINATOR_FEATURES: FbusFeature[] = [
  {
    id: "co-1",
    code: "01",
    title: "Mở đăng ký theo từng chuyến",
    description:
      "Thiết lập giờ chạy, điểm đón và số ghế. Khi hai sinh viên cùng đặt ghế cuối, chỉ một lượt được xác nhận.",
    tier: "core",
    note: "Đảm bảo không bao giờ vượt quá số ghế xe",
  },
  {
    id: "co-2",
    code: "02",
    title: "Quản lý danh sách Có chỗ & Chờ",
    description:
      "Xem riêng danh sách sinh viên có chỗ và hàng chờ. Đánh dấu từng sinh viên đã lên xe và đối chiếu với sức chứa.",
    tier: "core",
    note: "Kiểm soát chính xác sĩ số thực tế trên xe",
  },
  {
    id: "co-3",
    code: "03",
    title: "Cập nhật lịch & Phát thông báo",
    description:
      "Điều chỉnh giờ chạy hoặc điểm đón khi có sự cố và tự động gửi thông báo tới toàn bộ sinh viên đã đăng ký.",
    tier: "nice-to-have",
    note: "Đồng bộ thông tin tức thì tới hành khách",
  },
  {
    id: "co-4",
    code: "04",
    title: "Chốt danh sách & Xử lý vắng mặt",
    description:
      "Khóa đăng ký sát giờ khởi hành và đánh dấu sinh viên vắng mặt để nhường ghế cho người chờ tại bến.",
    tier: "recommended",
    note: "Tối ưu tỷ lệ lấp đầy chỗ ngồi thực tế",
  },
  {
    id: "co-5",
    code: "05",
    title: "Tìm nhanh & Xuất danh sách điểm danh",
    description:
      "Tìm nhanh theo mã sinh viên hoặc họ tên khi đón khách và tải về danh sách điểm danh phục vụ đối soát.",
    tier: "recommended",
    note: "Thao tác gọn nhẹ ngay trên điện thoại",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "kiet",
    studentId: "CE200178",
    fullName: "Huỳnh Khắc Kiệt",
    roleGroup: "BA/PM",
    roleTitle: "Business Analyst & Project Manager",
    initials: "HK",
    accentColor: "bg-orange-500",
    tagline: "Định hình bài toán, luồng nghiệp vụ và điều phối tiến độ nhóm.",
    bio: "Phụ trách phân tích yêu cầu người dùng, thiết kế quy trình đặt chỗ - hàng chờ và quản lý kế hoạch triển khai sản phẩm cho team anti_antigravity.",
    fbusResponsibility:
      "Xây dựng luồng nghiệp vụ cho Sinh viên và Điều phối viên, kiểm soát các tình huống hủy chỗ và đôn hàng chờ.",
    expertise: ["Phân tích nghiệp vụ", "Quản lý dự án", "Thiết kế quy trình", "Kiểm soát phạm vi"],
    highlights: [
      "Chuẩn hóa đầy đủ 5 luồng yêu cầu gốc và 6 tính năng mở rộng thực tế.",
      "Điều phối nhịp nhàng giữa các thành viên để đảm bảo đúng tiến độ.",
    ],
    email: "kiet.ba@anti-antigravity.dev",
  },
  {
    id: "phuc",
    studentId: "SE201562",
    fullName: "Huỳnh Hữu Phúc",
    roleGroup: "Backend",
    roleTitle: "Backend Developer",
    initials: "HP",
    accentColor: "bg-slate-900",
    tagline: "Xây dựng hệ thống xử lý đặt chỗ chính xác và ổn định.",
    bio: "Phụ trách thiết kế cấu trúc dữ liệu, xử lý nghiệp vụ đặt ghế cuối khi nhiều người đăng ký cùng lúc và đảm bảo an toàn dữ liệu.",
    fbusResponsibility:
      "Phát triển luồng đặt chỗ, khóa ghế cuối và cơ chế chống đặt trùng cho từng chuyến xe.",
    expertise: ["Kiến trúc Backend", "Cơ sở dữ liệu", "Xử lý đồng thời", "Bảo mật hệ thống"],
    highlights: [
      "Đảm bảo khi nhiều người cùng đặt ghế cuối chỉ có một lượt được xác nhận.",
      "Thiết kế cấu trúc lưu trữ chặt chẽ, không phát sinh đặt vượt sức chứa.",
    ],
    email: "phuc.be@anti-antigravity.dev",
  },
  {
    id: "ky",
    studentId: "SE200026",
    fullName: "Nguyễn Hà Cao Kỳ",
    roleGroup: "Backend",
    roleTitle: "Backend Developer",
    initials: "CK",
    accentColor: "bg-emerald-600",
    tagline: "Phát triển hàng chờ tự động và hệ thống thông báo chuyến.",
    bio: "Phụ trách xây dựng logic hàng chờ theo thứ tự, tự động chuyển chỗ khi có người hủy và gửi thông báo nhắc giờ đón.",
    fbusResponsibility:
      "Triển khai luồng hủy chỗ - đôn hàng chờ và chức năng thông báo đổi lịch cho hành khách.",
    expertise: ["Xử lý hàng chờ", "Dịch vụ thông báo", "Quản lý lịch trình", "Báo cáo dữ liệu"],
    highlights: [
      "Tự động đôn đúng người đứng đầu hàng chờ ngay khi có ghế trống.",
      "Xây dựng luồng nhắc giờ đón và thông báo thay đổi lịch chuyến.",
    ],
    email: "ky.be@anti-antigravity.dev",
  },
  {
    id: "thanh",
    studentId: "SE204238",
    fullName: "Nguyễn Khắc Thành",
    roleGroup: "Frontend",
    roleTitle: "Frontend Developer",
    initials: "KT",
    accentColor: "bg-sky-600",
    tagline: "Thiết kế giao diện tối giản, dễ dùng trên cả máy tính và điện thoại.",
    bio: "Phụ trách giao diện tra cứu chuyến, màn hình vé của sinh viên và bảng điểm danh lên xe cho điều phối viên.",
    fbusResponsibility:
      "Xây dựng toàn bộ giao diện tương tác mượt mà, rõ ràng trạng thái 'Đã có chỗ' và 'Đang chờ'.",
    expertise: ["Giao diện Web", "Trải nghiệm người dùng", "Tương thích Mobile", "Tối ưu thao tác"],
    highlights: [
      "Thiết kế màn hình vé trực quan, hiển thị rõ thứ tự chờ.",
      "Tối ưu bảng điểm danh giúp điều phối viên đánh dấu lên xe nhanh tại bến.",
    ],
    email: "thanh.fe@anti-antigravity.dev",
  },
  {
    id: "tung",
    studentId: "SE220063",
    fullName: "Dương Minh Tùng",
    roleGroup: "QA",
    roleTitle: "QA & Vận hành hệ thống",
    initials: "MT",
    accentColor: "bg-violet-600",
    tagline: "Kiểm thử toàn trình, đảm bảo hệ thống chạy ổn định giờ cao điểm.",
    bio: "Phụ trách lập kịch bản kiểm thử các tình huống đặt ghế cuối, hủy vé và vận hành triển khai hệ thống.",
    fbusResponsibility:
      "Kiểm tra chéo toàn bộ 5 luồng nghiệp vụ, xác minh độ chính xác của hàng chờ và đối chiếu số liệu lên xe.",
    expertise: ["Kiểm thử phần mềm", "Kiểm thử tải cao", "Quản lý chất lượng", "Triển khai hệ thống"],
    highlights: [
      "Xây dựng kịch bản kiểm tra tình huống hai sinh viên cùng đặt một ghế cuối.",
      "Đảm bảo mọi tính năng hoạt động ổn định trước khi bàn giao.",
    ],
    email: "tung.qa@anti-antigravity.dev",
  },
];
