import { ProjectCaseStudySchema } from "@/data/schema";
import type { ProjectCaseStudy } from "@/types/portfolio";

export const projects: ProjectCaseStudy[] = ProjectCaseStudySchema.array().parse([
  {
    slug: "travelvn",
    name: "TravelVN (VN.TRAVEL)",
    year: "11/2026",
    category: {
      vi: "Nền tảng đặt tour du lịch trong nước và quốc tế",
      en: "Domestic and international tour booking platform",
    },
    role: {
      vi: "Full-Stack & Frontend Engineer",
      en: "Full-Stack & Frontend Engineer",
    },
    tagline: {
      vi: "Nền tảng đặt tour du lịch trong nước và quốc tế với tìm kiếm theo hành trình, tour giờ chót, giỏ hàng đặt chỗ, thanh toán VietQR và trợ lý AI 24/7.",
      en: "Tour booking platform featuring multi-filter itinerary search, last-minute deals, wishlist and checkout flows, VietQR payment, and an AI travel assistant.",
    },
    summary: {
      vi: "Xây dựng trọn vẹn từ giao diện khám phá tour độ tin cậy cao với nhận diện 3B, Member Splash 60fps và AI streaming (@google/genai) đến lược đồ PostgreSQL/Prisma chuẩn hóa SSOT (v1.1.0), bảo chứng bởi 202 Vitest unit tests (13 files), 133 kịch bản 5-Tier API E2E, 4 Playwright browser E2E specs và benchmark EXPLAIN (ANALYZE, BUFFERS).",
      en: "Built end-to-end from a high-trust travel storefront with adaptive 3B branding, 60fps Member Splash, and @google/genai SSE streaming to a modular SSOT PostgreSQL/Prisma data layer (v1.1.0), backed by 202 Vitest unit tests (13 files), 133 5-Tier API E2E cases, 4 Playwright browser E2E specs, and EXPLAIN (ANALYZE, BUFFERS) benchmarks.",
    },
    problem: {
      vi: "Các trang đặt tour du lịch thường bị nặng giao diện, khó theo dõi số chỗ còn lại của tour giờ chót và thiếu đồng bộ giữa trạng thái giỏ hàng, mã ưu đãi với dữ liệu đơn đặt chỗ.",
      en: "Travel booking storefronts frequently feel cluttered, hide remaining seat inventory on last-minute deals, and drift out of sync between cart state, promo codes, and booking records.",
    },
    solution: {
      vi: "Triển khai ứng dụng Next.js App Router + TypeScript + Tailwind CSS với thanh tìm kiếm theo điểm đến, ngày khởi hành và số khách, tích hợp luồng tra cứu đơn, thanh toán VietQR và quản lý tồn kho tour qua Prisma + PostgreSQL.",
      en: "Engineered a Next.js App Router, TypeScript, and Tailwind CSS platform featuring destination/date/guest search, order lookup, VietQR checkout, and Prisma + PostgreSQL tour inventory management.",
    },
    engineeringFocus: [
      {
        vi: "Xây dựng luồng tìm kiếm tour đa tiêu chí (điểm đến, lịch khởi hành, số lượng khách), mục Tour Giờ Chót hiển thị số chỗ còn lại và hệ thống mã giảm giá.",
        en: "Implemented multi-criteria tour search (destination, departure date, traveler count), last-minute seat availability, and promo code workflows.",
      },
      {
        vi: "Chuẩn hóa kiểu dữ liệu xuyên suốt từ lược đồ Prisma (tour, lịch khởi hành, đơn đặt chỗ) đến các component React bằng TypeScript nghiêm ngặt.",
        en: "Enforced end-to-end type safety from Prisma relational models (tours, departures, bookings) through server handlers to React UI.",
      },
      {
        vi: "Tích hợp danh sách yêu thích, tra cứu đơn hàng, thanh toán VietQR, thanh điều hướng Mega-Menu 4 mục gọn nhẹ, Member Splash Screen 60fps (Coastal Teal) và trợ lý tư vấn hành trình AI streaming qua @google/genai Interactions API.",
        en: "Integrated wishlist persistence, booking lookup, VietQR transfer checkout, a streamlined 4-item Mega-Menu with a 60fps Coastal Teal Member Splash Screen, and SSE AI itinerary streaming via the @google/genai Interactions API.",
      },
      {
        vi: "Xây dựng bộ kiểm thử đa tầng gồm 202 Vitest unit tests (13 files), 133 kịch bản 5-Tier API E2E và 4 Playwright browser E2E specs (Desktop & Mobile Chrome), kết hợp đo PostgreSQL EXPLAIN (ANALYZE, BUFFERS) cho 6 truy vấn OTA cốt lõi và modular hóa sạch lớp Backend/Admin/Client theo SSOT.",
        en: "Built a multi-layer automated suite with 202 Vitest unit tests (13 files), 133 5-Tier API E2E cases, and 4 Playwright browser E2E specs (Desktop & Mobile Chrome), alongside PostgreSQL EXPLAIN (ANALYZE, BUFFERS) benchmarks for 6 core OTA queries and modular SSOT architecture across Backend, Admin, and Client layers.",
      },
    ],
    architectureDecisions: [
      {
        title: {
          vi: "Chọn PostgreSQL + Prisma kèm benchmark EXPLAIN (ANALYZE, BUFFERS) cho 6 truy vấn OTA cốt lõi",
          en: "PostgreSQL and Prisma verified with EXPLAIN (ANALYZE, BUFFERS) across 6 core OTA queries",
        },
        rationale: {
          vi: "Dữ liệu tour, lịch khởi hành, số chỗ còn lại và đơn đặt hàng mang tính quan hệ chặt, cần toàn vẹn giao dịch khi nhiều khách đặt cùng lúc và kiểm chứng kế hoạch thực thi thực tế qua EXPLAIN (ANALYZE, BUFFERS).",
          en: "Tours, scheduled departures, remaining seats, and bookings are tightly relational, requiring transactional guarantees under concurrent checkouts and verified execution plans via EXPLAIN (ANALYZE, BUFFERS).",
        },
        tradeoff: {
          vi: "Đòi hỏi quản lý schema migration kỷ luật ngay từ đầu thay vì thay đổi cấu trúc tự do như cơ sở dữ liệu tài liệu.",
          en: "Requires disciplined schema migrations up front rather than ad-hoc document shapes.",
        },
      },
      {
        title: {
          vi: "Kiến trúc hợp nhất Next.js App Router triển khai trên Vercel",
          en: "Unified Next.js App Router architecture deployed on Vercel",
        },
        rationale: {
          vi: "Kết hợp trang danh mục tour render từ server để tối ưu SEO du lịch cùng các route xử lý đơn hàng và trợ lý AI trong một codebase TypeScript thống nhất.",
          en: "Combines server-rendered catalog pages for travel SEO with booking and AI assistant routes inside one shared TypeScript repository.",
        },
        tradeoff: {
          vi: "Hàm serverless không giữ kết nối dài hạn nên cần cấu hình connection pooling và giới hạn timeout chặt chẽ tới PostgreSQL.",
          en: "Stateless serverless routes require deliberate PostgreSQL connection pooling and strict timeout budgets.",
        },
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Vitest", "Playwright"],
    metrics: [
      {
        label: {
          vi: "Kiểm thử tự động",
          en: "Automated test suite",
        },
        value: "335 tests + 4 E2E",
        context: {
          vi: "Gồm 202 Vitest unit tests (13 files), 133 kịch bản 5-Tier API E2E và 4 Playwright browser E2E specs (Desktop & Mobile) chạy kiểm chứng toàn luồng đặt tour (bản v1.1.0).",
          en: "202 Vitest unit tests (13 files), 133 5-Tier API E2E cases, and 4 Playwright browser E2E specs (Desktop & Mobile) verifying end-to-end booking flows (v1.1.0).",
        },
        verified: true,
      },
      {
        label: {
          vi: "Benchmark PostgreSQL",
          en: "PostgreSQL query benchmark",
        },
        value: "6 core OTA queries",
        context: {
          vi: "Đo kế hoạch thực thi và bộ đệm thực tế bằng EXPLAIN (ANALYZE, BUFFERS) cho 6 truy vấn OTA cốt lõi.",
          en: "Measured real query plans and buffer hits with EXPLAIN (ANALYZE, BUFFERS) across 6 core OTA queries.",
        },
        verified: true,
      },
      {
        label: {
          vi: "Trạng thái vận hành",
          en: "Production deployment",
        },
        value: "Live",
        context: {
          vi: "Đang vận hành trực tiếp trên Vercel tại travel-vn-kappa.vercel.app.",
          en: "Running live on Vercel at travel-vn-kappa.vercel.app.",
        },
        verified: true,
      },
    ],
    links: {
      live: "https://travel-vn-kappa.vercel.app",
      repo: "https://github.com/giakietdev/TravelVN",
    },
    preview: {
      image: "/images/projects/travelvn.webp",
      alt: {
        vi: "Ảnh chụp thực tế giao diện nền tảng du lịch TravelVN (VN.TRAVEL)",
        en: "Live desktop interface capture of the TravelVN (VN.TRAVEL) tour booking platform",
      },
      aspect: "16/10",
    },
  },
  {
    slug: "vn-itjobs",
    name: "VN.ITJobs v2",
    year: "12/2026",
    category: {
      vi: "Nền tảng tuyển dụng IT, đánh giá công ty xác thực & Gemini AI",
      en: "Full-stack Vietnam IT recruitment, verified reviews & Gemini AI platform",
    },
    role: {
      vi: "Full-Stack Web Engineer",
      en: "Full-Stack Web Engineer",
    },
    tagline: {
      vi: "Nền tảng tuyển dụng IT song ngữ EN/VI trên Next.js 16 và PostgreSQL 16 (46 bảng 100% Supabase RLS), tích hợp Smart Job Discovery, IT CV Builder Studio PDF, Better Auth Step-Up 2FA, Gemini AI Suite, Blind-Vault Verified Reviews và 3D Puppet Dev-Bot.",
      en: "Bilingual EN/VI IT recruitment platform on Next.js 16 and PostgreSQL 16 (46 tables with 100% Supabase RLS), integrating Smart Job Discovery, IT CV Builder Studio PDF, Better Auth Step-Up 2FA, Gemini AI Suite, Blind-Vault Verified Reviews, and 3D Puppet Dev-Bot.",
    },
    summary: {
      vi: "Vận hành bản v2.14-B trên tên miền vnitjobs.me bằng Next.js 16, Drizzle ORM trên PostgreSQL 16 (Supabase 46 bảng 100% RLS), Better Auth Step-Up 2FA và Upstash Redis, phủ song ngữ 100% EN/VI (2,585/2,585 keys), IT CV Builder Studio và bảo chứng bởi 695 Vitest tests (93 files trên PG16 thật) cùng 25 Playwright E2E specs (720 tổng).",
      en: "Running release v2.14-B live on vnitjobs.me with Next.js 16, Drizzle ORM over PostgreSQL 16 (46 Supabase tables with 100% RLS), Better Auth Step-Up 2FA, and Upstash Redis, featuring 100% EN/VI bilingual parity (2,585/2,585 keys), IT CV Builder Studio, and 695 Vitest tests (93 files against real PG16) plus 25 Playwright E2E specs (720 total).",
    },
    problem: {
      vi: "Thị trường tuyển dụng IT Việt Nam thường thiếu minh bạch ở phần đánh giá doanh nghiệp (dễ bị spam hoặc trả đũa nội bộ), quy trình đối chiếu CV thủ công tốn thời gian, còn kiến trúc đa vai trò nếu không khóa chặt quyền ở tầng cơ sở dữ liệu rất dễ phát sinh rò rỉ dữ liệu giữa ứng viên và nhà tuyển dụng.",
      en: "Vietnam IT recruitment suffers from unverified company reviews prone to spam or retaliation, slow manual CV screening, and multi-tenant authorization leaks when role isolation is not enforced down to the database layer.",
    },
    solution: {
      vi: "Xây dựng kiến trúc Next.js 16 App Router + PostgreSQL 16 (Drizzle ORM) với 46 bảng bật 100% Supabase RLS, Better Auth Step-Up 2FA khóa chống replay trên Upstash Redis, Smart Discovery & GitHub Skill Sync (v2.11), IT CV Builder Studio xuất PDF vector chuẩn ATS (v2.12), song ngữ 100% EN/VI giữ nguyên SEO tiếng Việt (v2.13), vận hành Admin Trust & Safety (v2.14), kết hợp Gemini AI Suite có bounded timeout, Blind-Vault Verified Reviews và 3D Puppet Dev-Bot.",
      en: "Architected on Next.js 16 App Router and PostgreSQL 16 (Drizzle ORM) across 46 tables enforcing 100% Supabase RLS, Better Auth Step-Up 2FA with Upstash Redis replay locks, Smart Discovery & GitHub Skill Sync (v2.11), ATS-safe vector PDF IT CV Builder Studio (v2.12), 100% EN/VI bilingual coverage preserving Vietnamese SEO (v2.13), and Admin Trust & Safety ops (v2.14), paired with a bounded-timeout Gemini AI Suite, Blind-Vault Verified Reviews, and 3D Puppet Dev-Bot.",
    },
    engineeringFocus: [
      {
        vi: "Thiết kế 46 bảng PostgreSQL 16 với Drizzle ORM trên Supabase đạt 100% RLS và SECURITY DEFINER helpers qua node-postgres (pg.Pool); bổ sung Admin Trust, Safety & Platform Ops (v2.14) gồm Step-Up 2FA (rate-limit, khóa replay Redis SET NX EX, fail-closed 503), Fail-Open Maintenance Mode, Soft Sanctions & Timed Bans, Filter Rules và Blind-Vault Verified Reviews tách Server Action mỏng khỏi Service DI.",
        en: "Architected 46 PostgreSQL 16 tables with Drizzle ORM on Supabase enforcing 100% RLS and SECURITY DEFINER helpers over node-postgres (pg.Pool); added Admin Trust, Safety & Platform Ops (v2.14) with Step-Up 2FA (rate limiting, Redis SET NX EX replay lock, fail-closed 503), Fail-Open Maintenance Mode, Soft Sanctions & Timed Bans, Filter Rules, and Blind-Vault Verified Reviews separating thin Server Actions from DI services.",
      },
      {
        vi: "Triển khai Smart Discovery & GitHub Skill Sync (v2.11): bảng tin việc làm cá nhân hóa không tốn LLM token (Personalized Job Feed), so sánh tối đa 3 vị trí (Job Compare), chuẩn mức lương IT theo P25/Median/P75, bộ phím tắt và thao tác hàng loạt trên 3-Pane ATS, cùng đồng bộ kỹ năng trực tiếp qua GitHub OAuth.",
        en: "Shipped Smart Discovery & GitHub Skill Sync (v2.11): a zero-LLM-token Personalized Job Feed, side-by-side Job Compare (up to 3 roles), IT Salary Benchmark across P25/Median/P75 percentiles, 3-Pane ATS keyboard shortcuts and bulk ops, plus direct GitHub OAuth Skill Sync.",
      },
      {
        vi: "Xây dựng IT CV Builder Studio (v2.12) với 3 mẫu PDF vector chuẩn ATS (pdfkit + Roboto), xem trước trực tiếp A4 tỷ lệ 1:1, thước đo khả năng đọc ATS 5 tiêu chí, tinh chỉnh kỹ năng 1 chạm theo từng JD (Per-JD Skill Tailor) và xuất thẳng vào Vault hoặc tải PDF.",
        en: "Built IT CV Builder Studio (v2.12) offering 3 ATS-safe vector PDF templates (pdfkit + Roboto), live 1:1 A4 preview, a 5-criteria ATS readability meter, 1-click Per-JD Skill Tailor, and direct Vault storage or PDF export.",
      },
      {
        vi: "Hoàn thiện song ngữ đối xứng 100% VI/EN (v2.13) đạt 2,585/2,585 keys trên 5/5 shell cùng Bilingual AI Career Copilot lưu bằng cookie giữ nguyên SEO tiếng Việt, kết hợp Gemini AI Suite (bounded timeout, attempts: 1, deterministic fallback) và 3D Puppet Dev-Bot, kiểm chứng bởi 695 Vitest tests trên 93 files (PG16 thật) và 25 Playwright E2E specs (720 tổng) cho bản v2.14-B trên vnitjobs.me.",
        en: "Delivered 100% symmetric VI/EN localization (v2.13) with 2,585/2,585 keys across 5/5 shells and a Bilingual AI Career Copilot using cookie persistence to preserve Vietnamese SEO, alongside the bounded-timeout Gemini AI Suite (attempts: 1, deterministic fallback) and 3D Puppet Dev-Bot, verified by 695 Vitest tests across 93 files (real PG16) plus 25 Playwright E2E specs (720 total) for release v2.14-B on vnitjobs.me.",
      },
    ],
    architectureDecisions: [
      {
        title: {
          vi: "PostgreSQL 16 (Drizzle ORM) với 46 bảng 100% Supabase RLS và pg.Pool thay cho kiến trúc MongoDB v1",
          en: "PostgreSQL 16 (Drizzle ORM) with 46 tables at 100% Supabase RLS and pg.Pool over v1 MongoDB",
        },
        rationale: {
          vi: "Mô hình tuyển dụng v2 đòi hỏi ràng buộc quan hệ chặt cho hồ sơ, CV Vault, đánh giá Blind-Vault, tổ chức tuyển dụng và phòng vệ chiều sâu ở tầng DB bằng 100% RLS; dùng node-postgres (pg.Pool) tránh lỗi pipelining qua Supavisor Transaction Pooler trên Vercel Serverless.",
          en: "v2 workflows require strict relational integrity across candidate profiles, CV Vault records, Blind-Vault reviews, and organizations with defense-in-depth at the database layer via 100% RLS; node-postgres (pg.Pool) eliminates extended-query pipelining stalls through Supavisor on Vercel Serverless.",
        },
        tradeoff: {
          vi: "Tăng kỷ luật viết migration SQL và kiểm thử RLS với role NOBYPASSRLS, đổi lại loại bỏ nguy cơ rò rỉ dữ liệu chéo tenant ngay cả khi tầng ứng dụng có sai sót.",
          en: "Demands disciplined SQL migrations and NOBYPASSRLS policy testing in exchange for tenant isolation that holds even if application middleware slips.",
        },
      },
      {
        title: {
          vi: "Better Auth Step-Up 2FA (fail-closed 503 + Redis SET NX EX) song song Fail-Open Maintenance Mode và Gemini AI có bounded timeout",
          en: "Better Auth Step-Up 2FA (fail-closed 503 + Redis SET NX EX) paired with Fail-Open Maintenance Mode and bounded-timeout Gemini AI",
        },
        rationale: {
          vi: "Phân tách rạch ròi chế độ lỗi theo mức rủi ro: thao tác nhạy cảm của Admin buộc fail-closed 503 và khóa chống replay bằng Redis SET NX EX, trong khi cờ bảo trì tự fail-open để không làm sập lưu lượng công khai khi Redis gián đoạn; khóa trần timeout AI với attempts: 1 và fallback giữ serverless không bị treo.",
          en: "Splits failure semantics by risk tier: privileged Admin actions fail closed (503) with Redis SET NX EX replay locks, while maintenance flags fail open so public traffic never drops on transient Redis errors; strict AI timeouts with attempts: 1 and deterministic fallbacks prevent serverless hangs.",
        },
        tradeoff: {
          vi: "Phải bảo trì riêng chính sách lỗi cho từng đường dẫn Redis và viết bộ kiểm thử red-team mô phỏng sự cố hạ tầng thay vì dùng chung một lớp cache duy nhất.",
          en: "Requires explicit per-path Redis failure policies and dedicated red-team outage tests instead of a single uniform cache wrapper.",
        },
      },
      {
        title: {
          vi: "Song ngữ EN/VI theo cookie (giữ nguyên SEO tiếng Việt), Personalized Feed 0 LLM tokens và PDF vector bằng pdfkit",
          en: "Cookie-based EN/VI localization (preserving Vietnamese SEO), zero-token Personalized Feed, and vector PDFs via pdfkit",
        },
        rationale: {
          vi: "Chuyển ngôn ngữ bằng cookie tránh nhân đôi URL và giữ trọn thứ hạng SEO tiếng Việt; chấm điểm Personalized Job Feed thuần SQL/trọng số giúp 0 chi phí LLM token, còn pdfkit nhúng Roboto xuất PDF vector chuẩn ATS không phụ thuộc headless browser nặng nề.",
          en: "Cookie-based locale switching avoids duplicate URL trees and preserves Vietnamese SEO equity; deterministic SQL/weight scoring keeps Personalized Job Feed at 0 LLM tokens, while pdfkit with embedded Roboto generates crisp ATS-safe vector PDFs without heavy headless-browser workers.",
        },
        tradeoff: {
          vi: "Phải khóa đồng bộ 2,585/2,585 keys qua bài test parity tự động và tự căn chỉnh tọa độ layout PDF trong pdfkit thay vì in HTML bằng Chromium.",
          en: "Requires automated parity checks across 2,585/2,585 keys and explicit layout geometry in pdfkit rather than printing HTML via Chromium.",
        },
      },
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL 16",
      "Drizzle ORM",
      "Supabase RLS",
      "Better Auth",
      "Upstash Redis",
      "Gemini AI",
      "Vitest",
      "Playwright",
    ],
    metrics: [
      {
        label: {
          vi: "Kiểm thử tự động & E2E",
          en: "Automated & E2E tests",
        },
        value: "695 Vitest + 25 E2E",
        context: {
          vi: "695 Vitest tests trên 93 files chạy trên PG16 thật (gồm RBAC, RLS, Step-Up 2FA và red-team security) cùng 25 Playwright E2E specs (720 tổng).",
          en: "695 Vitest tests across 93 files on real PG16 (covering RBAC, RLS, Step-Up 2FA, and red-team security) plus 25 Playwright E2E specs (720 total).",
        },
        verified: true,
      },
      {
        label: {
          vi: "Cơ sở dữ liệu & Bảo mật RLS",
          en: "Database & RLS security",
        },
        value: "46 tables · 100% RLS",
        context: {
          vi: "46 bảng PostgreSQL 16 chuẩn hóa bằng Drizzle ORM trên Supabase với 100% Row Level Security và Better Auth Step-Up 2FA.",
          en: "46 PostgreSQL 16 tables modeled with Drizzle ORM on Supabase enforcing 100% Row Level Security and Better Auth Step-Up 2FA.",
        },
        verified: true,
      },
      {
        label: {
          vi: "Tên miền vận hành",
          en: "Custom production domain",
        },
        value: "vnitjobs.me",
        context: {
          vi: "Phiên bản v2.14-B đang hoạt động thực tế với Smart Discovery, IT CV Builder Studio, song ngữ 100% EN/VI, Admin Trust & Safety, Gemini AI Suite và 3D Puppet Dev-Bot.",
          en: "Release v2.14-B live on a custom domain with Smart Discovery, IT CV Builder Studio, 100% EN/VI localization, Admin Trust & Safety, Gemini AI Suite, and 3D Puppet Dev-Bot.",
        },
        verified: true,
      },
    ],
    links: {
      live: "https://vnitjobs.me",
      repo: "https://github.com/giakietdev/tuyen-dung-IT",
    },
    preview: {
      image: "/images/projects/vnitjobs.webp",
      alt: {
        vi: "Ảnh chụp thực tế giao diện nền tảng tuyển dụng IT VN.ITJobs v2",
        en: "Live desktop interface capture of the VN.ITJobs v2 recruitment platform",
      },
      aspect: "16/10",
    },
  },
  {
    slug: "chemverse-vn",
    name: "ChemVerse VN",
    year: "12/2026",
    category: {
      vi: "Phòng thí nghiệm Hóa học 3D, GDPT 2018 và luyện thi THPT 2025",
      en: "3D Chemistry Lab, GDPT 2018 & THPT 2025 EdTech Platform",
    },
    role: {
      vi: "Full-Stack & Frontend Engineer",
      en: "Full-Stack & Frontend Engineer",
    },
    tagline: {
      vi: "Hệ thống EdTech 3 cổng (Học sinh, Giáo viên, Quản trị) với phòng phân tử WebGL 3D, chấm thi THPT 2025 chuẩn Bộ GD&ĐT, khóa phiên 1 thiết bị, giám thị trực tiếp và MCP Server.",
      en: "Three-portal EdTech platform combining interactive Three.js 3D molecular labs, THPT 2025 exam grading, single-device session locking, live proctoring, Socratic AI, and an MCP server.",
    },
    summary: {
      vi: "Vận hành Milestone 2 với 43 trang, 64 API routes và 22 Prisma models trên PostgreSQL 16, tích hợp Edge Nonce CSP 128-bit, Upstash Redis REST, Vercel Blob, 211 unit tests (52 suites) và 8/8 Playwright Chromium E2E.",
      en: "Running Milestone 2 across 43 pages, 64 API routes, and 22 Prisma models on PostgreSQL 16, featuring 128-bit Edge Nonce CSP, Upstash Redis REST, Vercel Blob storage, 211 unit tests (52 suites), and 8/8 Playwright Chromium E2E.",
    },
    problem: {
      vi: "Học sinh THPT khó hình dung cấu trúc phân tử không gian 3D và luyện đúng cấu trúc đề thi THPT 2025 mới (3 phần chấm lũy tiến), trong khi lớp thi trực tuyến thường thiếu cơ chế chống chia sẻ tài khoản và giám sát gian lận theo thời gian thực.",
      en: "High-school chemistry students struggle to visualize 3D molecular geometry and practice the 2025 national exam structure, while online classrooms lack real-time single-device enforcement and anti-cheat proctoring.",
    },
    solution: {
      vi: "Xây dựng nền tảng Next.js 15 + Three.js + KaTeX (mhchem) gồm 58 mô hình phân tử 3D VSEPR, bảng tuần hoàn 118 nguyên tố chuẩn IUPAC, động cơ cân bằng oxi hóa khử bằng số hữu tỉ, khóa phiên 1 thiết bị qua SSE + Upstash Redis và giao diện AI Agent (MCP, OpenAPI 3.1, CLI).",
      en: "Built a Next.js 15, Three.js, and KaTeX (mhchem) platform featuring 58 VSEPR 3D molecules, a 118-element IUPAC periodic table, exact rational-fraction redox balancing, SSE + Upstash Redis single-device locking, and MCP/OpenAPI 3.1/CLI agent tooling.",
    },
    engineeringFocus: [
      {
        vi: "Phát triển phòng thí nghiệm phân tử 3D bằng Three.js (58 hợp chất, chế độ Ball-and-Stick / Space-Filling), bảng tuần hoàn 118 nguyên tố chuẩn IUPAC và bộ cân bằng oxi hóa khử dùng phân số chính xác để triệt tiêu sai số dấu phẩy động IEEE-754.",
        en: "Built a Three.js 3D molecular studio (58 compounds, Ball-and-Stick / Space-Filling), a 118-element IUPAC periodic table, and an exact rational-fraction Gaussian redox balancer eliminating IEEE-754 floating-point drift.",
      },
      {
        vi: "Thiết kế 3 cổng RBAC cô lập (43 trang, 64 APIs, 22 Prisma models), động cơ chấm thi THPT 2025 đủ 3 phần kèm bộ phát hiện bẫy từ khóa và Giám thị trực tiếp đẩy ảnh chụp lên Vercel Blob REST (chặn 200 KB trước khi cấp phát buffer).",
        en: "Architected 3 isolated RBAC portals (43 pages, 64 APIs, 22 Prisma models), a 3-part THPT 2025 exam grading engine with trap detection, and Live Proctoring offloading snapshots via Vercel Blob REST with a strict 200 KB cap.",
      },
      {
        vi: "Gia cố bảo mật Edge: WebCrypto HS256 JWT, Nonce CSP 128-bit sinh mới mỗi request, Khóa phiên 1 thiết bị với luồng SSE Kick-out + Upstash Redis REST và giám sát lỗi Sentry HTTP Envelope không cần SDK nặng.",
        en: "Hardened Edge security with WebCrypto HS256 JWTs, per-request 128-bit Nonce CSP, Single-Device Session Locking via SSE Kick-out and Upstash Redis REST, plus zero-SDK Sentry HTTP Envelope observability.",
      },
      {
        vi: "Mở sẵn tri thức Hóa học cho AI Agent qua Streamable HTTP MCP Server (/.well-known/mcp), đặc tả OpenAPI 3.1, CLI npx chemverse-vn, Docker standalone cùng 211 unit tests (52 suites) và 8/8 Playwright Chromium E2E trên GitHub Actions CI.",
        en: "Exposed machine-readable chemistry tooling via a Streamable HTTP MCP Server (/.well-known/mcp), OpenAPI 3.1 spec, npx chemverse-vn CLI, Docker standalone builds, 211 unit tests (52 suites), and 8/8 Playwright Chromium E2E in GitHub Actions CI.",
      },
    ],
    architectureDecisions: [
      {
        title: {
          vi: "Khóa phiên 1 thiết bị (Edge WebCrypto + DB activeSessionId + SSE/Redis Kick-out) thay vì JWT phi trạng thái thuần",
          en: "Single-Device Session Lock (Edge WebCrypto + DB activeSessionId + SSE/Redis Kick-out) over stateless-only JWT",
        },
        rationale: {
          vi: "Phòng thi trực tuyến cần thu hồi phiên cũ tức thì trên nhiều instance serverless khi phát hiện đăng nhập đồng thời, kết hợp link khóa khẩn cấp tài khoản 1 chạm.",
          en: "Online exam rooms require immediate cross-instance revocation when concurrent logins occur, paired with 1-click emergency account lockouts.",
        },
        tradeoff: {
          vi: "Tăng thêm một lượt kiểm tra trạng thái phiên/Redis và duy trì luồng SSE, nhưng đảm bảo tính liêm chính thi cử và chặn chia sẻ tài khoản trả phí.",
          en: "Adds a lightweight session/Redis check and SSE stream lifecycle management in exchange for strict exam integrity and zero session sharing.",
        },
      },
      {
        title: {
          vi: "Dùng Cloud Primitives không SDK nặng (fetch thuần + AbortSignal.timeout) cho Redis, Vercel Blob và Sentry",
          en: "Zero-SDK cloud primitives (native fetch + AbortSignal.timeout) for Redis, Vercel Blob, and Sentry",
        },
        rationale: {
          vi: "Giữ bundle Edge/Serverless cực nhẹ, kiểm soát chặt timeout, tự fail-open khi Redis gián đoạn và lọc đệ quy thông tin nhạy cảm trước khi gửi Sentry Envelope.",
          en: "Keeps Edge and serverless bundles lean with deterministic timeout budgets, bounded in-memory fail-open rate limiting, and recursive PII scrubbing before Sentry submission.",
        },
        tradeoff: {
          vi: "Phải tự viết kiểm thử giao thức REST/Envelope thay vì phụ thuộc vào thư viện vendor, đổi lại tránh phình bundle và kiểm soát hoàn toàn hành vi lỗi.",
          en: "Requires maintaining protocol unit tests directly instead of relying on vendor SDKs, trading convenience for full control over bundle size and failure modes.",
        },
      },
    ],
    stack: ["Next.js 15", "Three.js", "TypeScript", "Prisma", "PostgreSQL", "Upstash Redis", "MCP", "Docker"],
    metrics: [
      {
        label: {
          vi: "Kiểm thử tự động",
          en: "Automated tests",
        },
        value: "211 unit + 8 E2E",
        context: {
          vi: "211 unit tests trên 52 suites mock hoàn toàn DB cùng 8/8 Playwright Chromium E2E chạy trong GitHub Actions CI (Milestone 2).",
          en: "211 database-mocked unit tests across 52 suites plus 8/8 Playwright Chromium E2E specs verified in GitHub Actions CI (Milestone 2).",
        },
        verified: true,
      },
      {
        label: {
          vi: "Quy mô hệ thống",
          en: "Full-stack scope",
        },
        value: "43 pages · 64 APIs",
        context: {
          vi: "Kiến trúc 3 cổng RBAC, 22 Prisma models trên PostgreSQL 16, phòng phân tử 3D WebGL và chuẩn MCP/OpenAPI 3.1.",
          en: "Three RBAC portals, 22 Prisma models on PostgreSQL 16, interactive WebGL 3D labs, and MCP/OpenAPI 3.1 agent endpoints.",
        },
        verified: true,
      },
      {
        label: {
          vi: "Trạng thái vận hành",
          en: "Production deployment",
        },
        value: "Live",
        context: {
          vi: "Đang vận hành trực tiếp trên Vercel tại chem-verse-vn.vercel.app kèm endpoint /.well-known/mcp.",
          en: "Running live on Vercel at chem-verse-vn.vercel.app with a live /.well-known/mcp endpoint.",
        },
        verified: true,
      },
    ],
    links: {
      live: "https://chem-verse-vn.vercel.app",
      repo: "https://github.com/giakietdev/ChemVerseVN",
    },
    preview: {
      image: "/images/projects/chemverse.webp",
      alt: {
        vi: "Ảnh chụp thực tế giao diện phòng thí nghiệm Hóa học 3D ChemVerse VN",
        en: "Live desktop interface capture of the ChemVerse VN 3D chemistry platform",
      },
      aspect: "16/10",
    },
  },
  {
    slug: "antigravity-custom-theme-skill",
    name: "Antigravity Custom Theme Skill",
    year: "11/2026",
    category: {
      vi: "Dự án mã nguồn mở, CDP Theme Engine & AI Agent Skill",
      en: "Open-source CDP Theme Engine & AI Agent Skill",
    },
    role: {
      vi: "Tác giả và người duy trì chính",
      en: "Creator and sole maintainer",
    },
    tagline: {
      vi: "Engine tùy biến giao diện v2.0.1 đạt 60fps không dùng live blur qua Chrome DevTools Protocol (CDP), hỗ trợ 5 preset Dark/Light, video wallpaper cục bộ, Ambient FX, Anime Chibi Companions và Studio song ngữ EN/VI (85 stars, 7 forks).",
      en: "Zero-live-blur 60fps CDP theme engine v2.0.1 and AI Agent Skill featuring 5 Dark/Light presets, local video wallpapers, opt-in Ambient FX, Anime Chibi Companions, and a bilingual EN/VI Studio (85 stars, 7 forks).",
    },
    summary: {
      vi: "Kiến trúc v2.0 chia 7 module runtime biên dịch bằng bundler thuần Node.js >= 22 không phụ thuộc ngoài, tích hợp daemon WebSocket + loopback HTTP 206 media server, CLI chẩn đoán 5 lớp doctor.js và bộ cài 1-click cho Windows, macOS, Linux.",
      en: "v2.0 modularizes the runtime into 7 engine modules compiled by a zero-dependency Node.js >= 22 bundler, paired with a native WebSocket CDP daemon, loopback HTTP 206 media server, 5-layer doctor.js CLI, and 1-click cross-platform installers.",
    },
    problem: {
      vi: "Dùng CSS backdrop-filter: blur() trực tiếp trong môi trường Electron gây tụt khung hình mạnh khi cuộn trang, lớp nền tùy chỉnh thường đè hỏng khung trình duyệt nhúng dạng split-view, và các công cụ tùy biến nặng phụ thuộc rất khó bảo trì khi app cập nhật.",
      en: "Applying live CSS backdrop-filter: blur() inside Electron causes severe scroll frame drops, naive custom theme overlays break embedded split-view Chromium panes, and heavy dependency-laden patchers break silently across app updates.",
    },
    solution: {
      vi: "Thiết kế kiến trúc Zero Live Blur kết xuất sẵn lớp kính trên offscreen canvas (syncPrebakedGlass), đục lỗ split-browser bằng evenodd clip-path, tách 7 module engine (i18n, palette WCAG >= 4.5:1, studio <dialog>, fx_ambient, companion, char_builder, core) chạy qua daemon Node >= 22 thuần và loopback HTTP 206.",
      en: "Engineered a Zero Live Blur pipeline via pre-baked offscreen canvas textures (syncPrebakedGlass), evenodd clip-path split-browser cutouts, and 7 modular engines (i18n, WCAG >= 4.5:1 palette solver, native <dialog> Studio, opt-in FX, Anime Chibi companions, SVG builder, core) served by a pure Node >= 22 CDP + HTTP 206 daemon.",
    },
    engineeringFocus: [
      {
        vi: "Tối ưu hiệu năng GPU 60fps: thay toàn bộ live backdrop-filter blur bằng offscreen canvas làm mờ sẵn cùng scrim gradient, và xử lý split-view trình duyệt bằng cơ chế phát hiện vùng nhúng (data-has-browser-hole) cắt evenodd clip-path.",
        en: "60fps GPU pipeline: replaced live backdrop-filter blur with pre-baked offscreen canvas textures and gradient scrims, plus split-browser detection (data-has-browser-hole) using evenodd clip-path cutouts.",
      },
      {
        vi: "Kiến trúc v2.0 gọn sạch không phụ thuộc ngoài: chia 7 module engine/*.js biên dịch thành IIFE duy nhất bằng scripts/build_payload.mjs (Node >= 22 thuần), hỗ trợ 5 preset Dark/Light, Auto-Match Colors (WCAG >= 4.5:1), Studio <dialog> 3 tab song ngữ EN/VI và xuất/nhập .agytheme.json.",
        en: "Zero-dependency v2.0 architecture: split into 7 engine/*.js modules compiled to a single IIFE by pure Node >= 22 (scripts/build_payload.mjs), shipping 5 Dark/Light presets, WCAG >= 4.5:1 Auto-Match Colors, a bilingual EN/VI 3-tab <dialog> Studio, and .agytheme.json import/export.",
      },
      {
        vi: "Hỗ trợ video wallpaper cục bộ (.mp4/.webm/animated .webp) qua loopback tokenized HTTP 206 media server (127.0.0.1:0), Opt-in 30fps Ambient Motion FX (mặc định tắt = 0% overhead, tôn trọng prefers-reduced-motion) và 3 gói Anime Chibi Companion 2D + Cel-Shaded SVG Builder.",
        en: "Added local video wallpapers (.mp4/.webm/animated .webp) via a tokenized loopback HTTP 206 media server (127.0.0.1:0), opt-in 30fps Ambient Motion FX (default OFF = 0% overhead, reduced-motion aware), and 3 2D Anime Chibi Companion packs plus a Cel-Shaded SVG Builder.",
      },
      {
        vi: "Đóng gói song song CDP daemon đa hệ điều hành (Windows menu EN/VI & PowerShell, macOS LaunchAgent, Linux systemd), CLI chẩn đoán sức khỏe 5 lớp (scripts/doctor.js) và chuẩn AI Agent Skill (SKILL.md).",
        en: "Shipped dual packaging as a cross-platform background daemon (bilingual Windows menu & PowerShell, macOS LaunchAgent, Linux systemd), a 5-layer health diagnostic CLI (scripts/doctor.js), and a drop-in AI Agent Skill (SKILL.md).",
      },
    ],
    architectureDecisions: [
      {
        title: {
          vi: "Pre-baked Offscreen Canvas và Opt-in FX (mặc định OFF) thay vì CSS backdrop-filter: blur() trực tiếp",
          en: "Pre-baked offscreen canvas and opt-in FX (default OFF) over live CSS backdrop-filter blur",
        },
        rationale: {
          vi: "Tránh việc GPU phải tính lại bộ lọc Gaussian blur trên từng frame khi cuộn danh sách dài, đồng thời giữ 0% CPU/GPU idle overhead khi người dùng không bật Ambient Motion FX hoặc Companion.",
          en: "Eliminates per-frame GPU Gaussian blur recomputation during long scrolls while guaranteeing 0% idle CPU/GPU overhead when Ambient Motion FX and Companions stay off.",
        },
        tradeoff: {
          vi: "Cần tái kết xuất canvas mỗi khi người dùng đổi hình nền, kích thước cửa sổ hoặc chế độ sáng/tối thay vì tự động theo CSS thuần.",
          en: "Requires re-baking the offscreen canvas on wallpaper changes, viewport resizes, or light/dark theme switches.",
        },
      },
      {
        title: {
          vi: "Bundler thuần Node >= 22, native WebSocket CDP và loopback HTTP 206 thay vì gói phụ thuộc nặng",
          en: "Pure Node >= 22 bundler, native WebSocket CDP, and loopback HTTP 206 over heavy npm/Python runtimes",
        },
        rationale: {
          vi: "Loại bỏ hoàn toàn bước npm install và phụ thuộc Python bắt buộc ở v2.0, cho phép cài đặt 1-click trên Windows/macOS/Linux, stream video cục bộ an toàn bằng token và tự chẩn đoán 5 tầng qua scripts/doctor.js.",
          en: "Eliminates npm install and mandatory Python dependencies in v2.0, enabling 1-click cross-platform setup, tokenized local video streaming, and 5-layer self-diagnostics via scripts/doctor.js.",
        },
        tradeoff: {
          vi: "Yêu cầu môi trường Node >= 22 và tự duy trì bộ bundler, CDP reconnect cùng công cụ kiểm tra (doctor.js, verify_cdp.js) thay vì dùng thư viện bọc sẵn.",
          en: "Requires Node >= 22 and explicit ownership of the zero-dep bundler, CDP reconnection logic, and diagnostic tooling (doctor.js, verify_cdp.js).",
        },
      },
    ],
    stack: ["JavaScript", "Node.js >= 22", "Chrome DevTools Protocol", "Canvas API", "HTTP 206 Streaming", "CSS clip-path"],
    metrics: [
      {
        label: {
          vi: "GitHub Stars",
          en: "GitHub Stars",
        },
        value: "85+",
        context: {
          vi: "Số liệu tự động đồng bộ từ GitHub API mỗi 24 giờ với mốc dự phòng đã xác minh (bản v2.0.1, giấy phép MIT).",
          en: "Synced automatically from the GitHub API every 24 hours with a verified fallback (v2.0.1 release, MIT License).",
        },
        verified: true,
      },
      {
        label: {
          vi: "GitHub Forks",
          en: "GitHub Forks",
        },
        value: "7+",
        context: {
          vi: "Được cộng đồng lập trình viên fork, tùy biến preset và triển khai đa nền tảng.",
          en: "Forked and customized directly by developers across Windows, macOS, and Linux.",
        },
        verified: true,
      },
    ],
    links: {
      repo: "https://github.com/giakietdev/antigravity-custom-theme-skill",
    },
    preview: {
      image: "/images/projects/antigravity-theme.webp",
      alt: {
        vi: "Ảnh chụp thực tế preset WLOP Cosmic của Antigravity Custom Theme Skill với lớp kính 60fps không dùng live blur",
        en: "Live capture of the Antigravity Custom Theme Skill WLOP Cosmic preset with 60fps pre-baked glass rendering",
      },
      aspect: "16/10",
    },
    githubRepo: {
      owner: "giakietdev",
      repo: "antigravity-custom-theme-skill",
      fallbackStars: 85,
      fallbackForks: 7,
    },
  },
]);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
