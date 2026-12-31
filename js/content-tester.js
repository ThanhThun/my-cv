// Nội dung riêng cho vai trò Tester (đồng bộ mô típ flow + chart + 4 nhóm kỹ năng như content-ba.js).
// Model sẽ ưu tiên nội dung này khi role = "tester"; các vai trò khác (BA, IT) vẫn giữ nguyên.
(window.ROLE_CONTENT = window.ROLE_CONTENT || {}).tester = {
  skillsAfterExp: true,
  sum: [
    "Tester entry-level với hơn 1 năm kinh nghiệm thực tế về UAT và báo cáo lỗi trên ứng dụng field-force của dự án Samsung tại Smollan Vietnam (hơn 2.000 người dùng). Có kinh nghiệm tái hiện và ghi nhận lỗi cho đội phát triển offshore tại Ấn Độ, viết test case cho các bản phát hành tính năng mới và sử dụng SQL Server để kiểm tra độ chính xác dữ liệu. Mong muốn ứng tuyển vị trí Intern Tester để phát triển theo hướng quy trình QA bài bản.",
    "Entry-level tester with 1+ year of hands-on UAT and defect reporting experience on a field-force application for the Samsung project at Smollan Vietnam, used by 2,000+ users. Reproduced and documented defects for an offshore development team in India, wrote test cases for new feature releases, and used SQL Server to verify data accuracy. Seeking an Intern Tester role to grow into structured QA practice."
  ],
  jobRoles: {
    smollan: [
      "Chuyên viên Business Intelligence (Hỗ trợ BI – Dự án: Samsung)",
      "Business Intelligence Specialist (BI support – Project: Samsung)"
    ],
    ezcon: [
      "Thực tập sinh Business Analyst (Dự án: JW Coin – Ton Meme)",
      "Intern Business Analyst (Project: JW Coin – Ton Meme)"
    ]
  },
  skills: [
    ["Testing & Quality", ["UAT", "Test Case Design", "Root Cause Analysis", "Defect Reporting"]],
    ["Data", ["SQL Server", "Excel", "Data Validation"]],
    ["Tools", ["Figma & Draw.io", "MS & Google Tools", "Git & Postman", "FileZilla (FTP)"]],
    ["Communication", ["Stakeholder Communication", "User Training", "User Manuals"]]
  ],
  softSkills: [
    {
      title: ["Phối hợp đa phòng ban & offshore", "Cross-functional & offshore coordination"],
      desc: ["Làm việc giữa người dùng tại cửa hàng và đội phát triển.", "Working across store users and a dev team."]
    },
    {
      title: ["Phân tích nguyên nhân gốc & xử lý sự cố", "Root-cause analysis & troubleshooting"],
      desc: ["Tách lỗi thao tác người dùng khỏi lỗi hệ thống, kiểm tra log và theo dõi số liệu trước/sau.", "Separating user mistakes from bugs, checking logs, and tracking before/after metrics."]
    },
    {
      title: ["Tư duy cải tiến chủ động", "Proactive improvement mindset"],
      desc: ["Phát hiện công việc lặp lại và đề xuất giải pháp khắc phục.", "Spotting repetitive work and proposing fixes."]
    },
    {
      title: ["Tài liệu hóa & đào tạo", "Documentation & training"],
      desc: ["Chuyển quy trình thành tài liệu hướng dẫn rõ ràng và đào tạo người dùng để giảm lỗi lặp lại.", "Turning workflows into clear guides and onboarding users to cut repeat errors."]
    },
    {
      title: ["Trung thực nghề nghiệp & ranh giới rõ ràng", "Professional honesty & boundaries"],
      desc: ["Phản biện các yêu cầu chưa rõ ràng dựa trên dữ liệu.", "Challenging unclear requirements with data."]
    }
  ],
  certUrl: "https://www.credly.com/badges/1cc78954-1ad5-46c9-87f3-1d5f6979413e/print",
  languages: [
    { name: ["Tiếng Việt", "Vietnamese"], level: ["Bản ngữ", "Native"] },
    { name: ["Tiếng Anh", "English"], level: ["Trung cấp – đọc hiểu tài liệu kỹ thuật", "Intermediate - reading/technical docs"] }
  ],
  projects: [
    {
      co: ["FieldForce Pro – QA & Test Case Suite", "FieldForce Pro – QA & Test Case Suite"],
      date: ["12/2026 – Hiện tại", "Dec 2026 – Present"],
      role: ["CRM – Lead & Customer Visit Management (self-initiated case study)", "CRM – Lead & Customer Visit Management (self-initiated case study)"],
      url: "https://my-ba-project.vercel.app/",
      // Sau khi tải file FieldForce_Pro_Test_Case_Plan.xlsx lên Google Sheets, bỏ comment dòng bên dưới và dán link Google Sheets vào:
      links: [
        { label: ["Mở App kiểm thử", "Open Live App"], url: "https://my-ba-project.vercel.app/", ic: "globe" }
        // ,{ label: ["Xem Test Case (Google Sheets)", "View Test Cases (Google Sheets)"], url: "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID", ic: "sheet", sec: true }
      ],
      visualKey: "testerProject"
    }
  ],
  vx: {
    smollan: {
      t: { app: ["Ứng dụng","Application"], flow: ["Luồng công việc","Workflows"], skills: ["Kỹ năng chuyên môn","Technical Skills"], ach: ["Thành tích nổi bật","Achievements"], chart: ["Biểu đồ hiệu suất QA & Vận hành","QA & Support Performance Chart"] },
      app: {
        intro: ["Dự án Samsung vận hành trên hai ứng dụng SMART và S-Field, phục vụ hơn 2.000 nhân viên thị trường quản lý và báo cáo hoạt động hằng ngày; dữ liệu vận hành từ thực địa được kiểm tra và đưa về hệ thống quản trị BI.",
                "The Samsung project runs on two applications, SMART and S-Field, serving 2,000+ field staff who manage and report their daily activities; operational data from the field is validated and fed into the BI management system."],
        apps: [
          { name: "SMART", img: "assets/smart-icon.png", sub: ["Smollan SMART trên App Store","Smollan SMART on the App Store"], items: [] },
          { name: "S-Field", ic: "phone", sub: ["Ứng dụng webapp/apk file trên android","Web app / APK application for Android"], lead: ["Dùng để chấm công và hoàn thành KPI, với các tính năng:","Used for attendance and KPI completion, with features such as:"], items: [
            ["Check in / check out tại mỗi cửa hàng viếng thăm.","Check in / check out at every store visited."],
            ["Chấm KPI cho nhân viên bán hàng và các cấp cao hơn (doanh số, KPI về POSM, RDU...) dựa trên bộ câu hỏi thay đổi theo tháng.","Score KPIs for sales staff and higher levels (sales figures, POSM, RDU, etc.) using question sets that change every month."],
            ["Thực hiện các tác vụ xin nghỉ phép ở từng cấp.","Handle leave-request tasks at each level."]] }
        ]
      },
      flow: {
        main: [
          { ic: "people", t: ["Báo cáo sự cố","Issue reported"], s: ["2.000+ nhân viên thị trường báo lỗi","reported by 2,000+ field users"] },
          { ic: "user", t: ["Tiếp nhận & Sàng lọc","Receive & triage"], s: ["kiểm tra thông tin & đối chiếu SQL","review details & verify SQL"] },
          { ic: "code", t: ["Tái hiện lỗi","Reproduce defect"], s: ["tái hiện các bước để xác minh","reproduce steps to verify"] }
        ],
        dec: { ic: "help", t: ["Phân loại lỗi","Classify defect"], s: ["lỗi hệ thống hay lỗi thao tác?","system bug or user error?"] },
        sys: { pill: ["Lỗi ứng dụng","Application defect"], steps: [
          { ic: "people", t: ["Ghi nhận & chuyển dev","Document & escalate"], s: ["báo cáo lỗi cho đội dev offshore","log defect for India dev team"] },
          { ic: "bell", t: ["Theo dõi xử lý","Track resolution"], s: ["cập nhật tiến độ cho người dùng","update user & await fix"] },
          { ic: "search", t: ["UAT & Kiểm tra bản sửa","Retest & UAT"], s: ["kiểm thử bản sửa & bổ sung test case","verify fix & update test cases"] }] },
        usr: { pill: ["Lỗi thao tác","User error"], steps: [
          { ic: "book", t: ["Hướng dẫn xử lý","Guide resolution"], s: ["hỗ trợ hoàn thành trong ngày","resolve same-day (98%+)"] },
          { ic: "book", t: ["Cập nhật tài liệu","Update user guide"], s: ["đào tạo giảm 20% lỗi lặp lại","cut recurring errors by 20%"] }] },
        end: { ic: "check", t: ["Xác nhận & đóng ticket","Confirm & close ticket"], s: ["thông báo kết quả và đóng sự cố","notify user and close ticket"] }
      },
      groups: [
        { icons: ["shield"], tag: ["UAT · Defect Reporting","UAT · Defect Reporting"], title: ["Kiểm thử UAT & Báo cáo lỗi","UAT & Defect Reporting"], items: [
          ["Tái hiện lỗi ứng dụng do hơn 2.000 nhân viên thị trường báo cáo và ghi nhận chi tiết cho đội phát triển offshore tại Ấn Độ.",
           "Reproduced application defects reported by 2,000+ field users and documented them for the offshore development team."],
          ["Kiểm thử các tính năng mới trong giai đoạn UAT và bổ sung các test case còn thiếu mỗi khi bản phát hành có chức năng mới.",
           "Tested new features during UAT and added missing test cases whenever a release introduced new functionality."]] },
        { icons: ["headset"], tag: ["Triage · Root Cause","Triage · Root Cause"], title: ["Phân loại sự cố & Phân tích gốc","Issue Triage & Root Cause"], items: [
          ["Phân loại và hướng dẫn xử lý 20 sự cố mỗi tuần, duy trì tỷ lệ giải quyết trong ngày trên 98%, tách bạch lỗi người dùng với lỗi thực sự của ứng dụng.",
           "Triaged and guided 20 issues per week and kept a 98%+ same-day resolution rate, separating user errors from genuine application defects."]] },
        { icons: ["db","sheet"], tag: ["SQL Server · Excel · FTP","SQL Server · Excel · FTP"], title: ["Kiểm tra dữ liệu & File KPI","SQL, Excel & KPI Validation"], items: [
          ["Xác minh độ chính xác dữ liệu bằng truy vấn SQL Server để cô lập các bản ghi sai hoặc thiếu; báo cáo tỷ lệ lỗi hằng tuần bằng Excel PivotTables.",
           "Verified data accuracy with SQL Server queries to isolate inaccurate and missing records; reported weekly error rates via Excel PivotTables."],
          ["Kiểm tra tính đầy đủ của các file KPI import trước khi tải lên hai lần mỗi tháng qua FTP (FileZilla).",
           "Checked KPI import files for completeness before loading them twice monthly via FTP (FileZilla)."]] },
        { icons: ["book"], tag: ["User Guides · Onboarding","User Guides · Onboarding"], title: ["Tài liệu & Đào tạo người dùng","User Guides & Onboarding"], items: [
          ["Biên soạn tài liệu hướng dẫn sử dụng và đào tạo nhân sự mới, giúp giảm 20% các lỗi lặp lại.",
           "Wrote user guides and onboarded new staff, cutting recurring errors by 20%."]] }
      ],
      ach: [
        { big: ["98%+ trong ngày","98%+ same-day"], text: ["Phân loại và xử lý 20 sự cố/tuần cho hơn 2.000 người dùng, tách bạch lỗi thao tác với bug hệ thống.","Triaged and guided 20 issues/week for 2,000+ users, keeping a 98%+ same-day resolution rate."] },
        { big: ["-20% lỗi lặp lại","-20% repeat errors"], text: ["Biên soạn tài liệu hướng dẫn sử dụng và trực tiếp đào tạo nhân sự mới.","Wrote user guides and onboarded new staff, cutting recurring errors by 20%."] },
        { big: ["UAT & SQL QA","UAT & SQL QA"], text: ["Tái hiện bug cho đội dev Ấn Độ, bổ sung test case mỗi bản phát hành và kiểm tra dữ liệu bằng SQL Server.","Reproduced defects for the India dev team, added UAT test cases per release, and verified data with SQL Server."] }
      ],
      chart: {
        title: ["Biểu đồ hiệu suất QA & Vận hành","QA & Support Performance Chart"],
        sub: ["Các chỉ số chất lượng chính trong 14 tháng vận hành & UAT cho 2.000+ nhân viên thị trường (Samsung – Smollan Vietnam).",
              "Key quality & support metrics across 14 months of UAT and operations for 2,000+ field users (Samsung – Smollan Vietnam)."],
        bars: [
          { label: ["Tỷ lệ xử lý sự cố trong ngày (Same-day SLA)", "Same-day issue resolution rate (SLA)"], val: ["98%+", "98%+"], pct: 98, cls: "ok" },
          { label: ["Kiểm tra đầy đủ file KPI trước khi tải FTP (2 lần/tháng)", "Pre-upload KPI file completeness check (2x/month)"], val: ["100%", "100%"], pct: 100, cls: "ok" },
          { label: ["Mức giảm lỗi lặp lại sau đào tạo & tài liệu", "Recurring error reduction via guides & onboarding"], val: ["-20%", "-20%"], pct: 20, cls: "" }
        ]
      }
    },
    ezcon: {
      t: { app: ["Ứng dụng","Application"], flow: ["Luồng công việc","Workflows"], skills: ["Kỹ năng chuyên môn","Technical Skills"], ach: ["Thành tích nổi bật","Achievements"] },
      app: {
        intro: ["JW Coin – Ton Meme: ứng dụng ví tiền điện tử, tham gia ở vị trí Intern Business Analyst; rà soát luồng màn hình từ Figma cùng đội thiết kế và làm rõ chi tiết công việc với developer.",
                "JW Coin – Ton Meme: a cryptocurrency wallet app, joined as an Intern Business Analyst, reviewing screen flows from Figma with the design team and clarifying task details with developers."],
        apps: []
      },
      flow: { list: [
        { ic: "phone", t: ["Xem luồng màn hình","Review screen flows"], s: ["Figma cùng đội thiết kế","from Figma with design team"] },
        { ic: "people", t: ["Làm rõ công việc","Clarify tasks"], s: ["chi tiết task với developer","task details with developers"] },
        { ic: "globe", t: ["Website giới thiệu sản phẩm","Product introduction website"], s: [".NET Framework",".NET framework"] },
        { ic: "calendar", t: ["Theo dõi tiến độ","Progress tracking"], s: ["Google Sheets · Google Calendar","Google Sheets · Google Calendar"] }
      ] },
      groups: [
        { icons: ["phone","people"], tag: ["Figma · Yêu cầu","Figma · Requirements"], title: ["Phân tích & làm rõ yêu cầu","Analysis & Clarification"], items: [
          ["Làm việc ở vị trí Intern Business Analyst trên ứng dụng ví tiền điện tử (JW Coin – Ton Meme), rà soát luồng màn hình từ Figma cùng đội thiết kế và làm rõ chi tiết công việc với developer.",
           "Work as an Intern Business Analyst on a cryptocurrency wallet app (JW Coin - Ton Meme), reviewing screen flows from Figma with the design team and clarifying task details with developers."]] },
        { icons: ["globe","code"], tag: [".NET Framework",".NET framework"], title: ["Website giới thiệu sản phẩm","Product introduction website"], items: [
          ["Xây dựng website giới thiệu sản phẩm trên nền tảng .NET framework để hỗ trợ trình bày dự án.",
           "Build a product introduction website on the .NET framework to support project presentation."]] },
        { icons: ["sheet","calendar"], tag: ["Google Sheets · Calendar","Google Sheets · Calendar"], title: ["Quản lý tiến độ","Progress tracking"], items: [
          ["Theo dõi công việc và deadline cho nhóm 4 người bằng Google Sheets và Google Calendar.",
           "Track tasks and deadlines for a 4-person team using Google Sheets and Google Calendar."]] }
      ],
      ach: [
        { big: ["Nhóm 4 người","4-person team"], text: ["Theo dõi công việc và deadline của cả nhóm bằng Google Sheets và Google Calendar.","Tracked tasks and deadlines for a 4-person team using Google Sheets and Google Calendar."] },
        { big: ["Website giới thiệu","Intro website"], text: ["Xây dựng trên nền tảng .NET framework để hỗ trợ trình bày dự án.","Built on the .NET framework to support project presentation."] }
      ]
    },
    testerProject: {
      t: { app: ["Tổng quan dự án & Phạm vi QA","Project Overview & QA Scope"], flow: ["Quy trình kiểm thử áp dụng","Applied Testing Workflow"], skills: ["Thiết kế Test Case & Kiểm thử","Test Case Design & Verification"], ach: ["Kết quả & Phạm vi phủ kiểm thử","QA Coverage & Highlights"], chart: ["Biểu đồ thực thi Test Case (42 Cases)","Test Execution Chart (42 Cases)"] },
      app: {
        intro: ["Dự án tự triển khai (FieldForce Pro / CRM – Lead & Customer Visit Management) mô phỏng vận hành đội ngũ thị trường thực tế, kết hợp xây dựng bộ Test Plan, 42 Test Cases, RTM và Bug Report cho toàn bộ 10 phân hệ (Auth, RBAC L0–L3, Check-in/out, Task/Tồn kho, Adhoc, Nghỉ phép, Lịch cửa hàng và AdminView).",
                "Self-initiated case study (FieldForce Pro / CRM – Lead & Customer Visit Management) modeled on real-life field-force operations, paired with a structured Test Plan, 42 Test Cases, RTM, and Bug Report covering all 10 modules (Auth, L0–L3 RBAC, Check-in/out, Task/Inventory, Adhoc, Leave, Store Plan, and AdminView)."],
        apps: []
      },
      flow: { list: [
        { ic: "book", t: ["Phân tích đặc tả","Spec & Rules Analysis"], s: ["input, output & RBAC L0–L3","inputs, outputs & L0–L3 RBAC"] },
        { ic: "shield", t: ["Thiết kế Test Case","Test Case Design"], s: ["EP, BVA, Decision Table & State","EP, BVA, Decision Table & State"] },
        { ic: "search", t: ["Thực thi & Tìm lỗi","Execute & Log Defects"], s: ["kiểm thử chức năng & mobile UI","functional & mobile UI checks"] },
        { ic: "sheet", t: ["Quản lý RTM & Báo cáo","RTM & Dashboard"], s: ["theo dõi độ phủ & trạng thái bug","track coverage & bug status"] }
      ] },
      groups: [
        { icons: ["flow","people"], tag: ["RBAC · Auth · Rules","RBAC · Auth · Rules"], title: ["Phân quyền L0–L3 & Luồng nghiệp vụ","L0–L3 RBAC & Business Rules"], items: [
          ["Xây dựng luồng vận hành field-force end-to-end mô phỏng từ nghiệp vụ thực tế nhằm xác định rõ input, output và business rules cho cả vai trò User và Admin.",
           "Map end-to-end field-force workflows modeled on real-life operations to define clear inputs, outputs, and business rules for both User and Admin roles."],
          ["Kiểm thử phân cấp L0–L2+ và logic phân quyền theo vai trò (PS, MD, TL, FTL, ADMIN), chống spam đăng nhập (khoá 1 phút/5 phút lưu localStorage) và phạm vi duyệt đơn theo managerId.",
           "Define and verify L0–L2+ hierarchy and role-based access logic (PS, MD, TL, FTL, ADMIN), login anti-spam locks (1-min/5-min via localStorage), and scoped managerId approvals."]] },
        { icons: ["phone","calendar"], tag: ["Attendance · Adhoc · Leave","Attendance · Adhoc · Leave"], title: ["Chấm công, Adhoc & Nghỉ phép","Attendance, Adhoc & Leave Edge Cases"], items: [
          ["Kiểm thử liên kết giữa check-in/out (watermark 2 dòng lúc Submit, reset 05:00 AM, chống spam Submit), lịch sử chấm công, adhoc store (từ chối 2 lần khoá đến 05:00) và báo cáo tồn kho/ảnh Task.",
           "Connect and test check-in/out (2-line watermark on Submit, 05:00 AM reset, anti-spam Submit), attendance history, adhoc store visits (2-rejection lock until 05:00), and photo stock reports."],
          ["Kiểm thử quy tắc nghỉ phép 1 ngày và 0.5 ngày (chặn trùng buổi AM/PM, hoàn phép khi huỷ chờ duyệt, không hoàn phép khi bị từ chối sau ngày bắt đầu) để không làm hỏng dữ liệu chấm công.",
           "Design and test 1-day and 0.5-day leave rules (AM/PM overlap blocking, pending cancel refund, post-start rejection handling) without breaking existing attendance logs."]] },
        { icons: ["shield","sheet"], tag: ["Test Suite · Defect Log","Test Suite · Defect Log"], title: ["Quản lý Test Case & Phạm vi v1","Test Management & v1 Scope"], items: [
          ["Tách bạch phạm vi v1 đã hoàn thành (tổng quan nhân sự/cửa hàng, quản lý task và stock-model, xuất CSV UTF-8 BOM) khỏi các hạng mục đang phát triển (import/export người dùng, nối backend) để kiểm soát phạm vi kiểm thử.",
           "Separate completed v1 scope (staff/store overview, task and stock-model management, UTF-8 BOM CSV export) from pending updates (user import/export, backend integration) to manage test scope."],
          ["Ghi nhận 6 lỗi thực tế từ quá trình rà soát frontend (LoginView, ManagerView, workCalendar chưa chặn ngày nghỉ, client-side clock) vào Bug Report kèm Steps to Reproduce và Expected vs. Actual.",
           "Logged 6 defects discovered during frontend review (LoginView, ManagerView, off-day check-in gap, client-side clock) into a structured Bug Report with Steps to Reproduce and Expected vs. Actual."]] }
      ],
      ach: [
        { big: ["42 Test Cases","42 Test Cases"], text: ["Phủ 10 phân hệ nghiệp vụ bằng kỹ thuật EP, BVA, Decision Table và State Transition.","Covered 10 functional modules using EP, BVA, Decision Table, and State Transition techniques."] },
        { big: ["6 Bugs Logged","6 Bugs Logged"], text: ["Phát hiện và tài liệu hóa các lỗi UI/RBAC/Logic thực tế kèm mức độ Severity & Priority.","Identified and documented real UI/RBAC/Logic defects with Severity & Priority."] },
        { big: ["82.9% Pass Rate","82.9% Pass Rate"], text: ["Thực thi 41/42 cases (34 Pass, 7 Fail, 1 Not Run chờ nối Backend) và quản lý bằng 5-tab QA Sheet.","Executed 41/42 cases (34 Pass, 7 Fail, 1 Not Run pending Backend) tracked in a 5-tab QA Sheet."] }
      ],
      chart: {
        title: ["Biểu đồ thực thi Test Case (42 Cases)","Test Execution Chart (42 Cases)"],
        sub: ["Tổng hợp kết quả thực thi trên 10 phân hệ của FieldForce Pro (đồng bộ trực tiếp với file FieldForce_Pro_Test_Case_Plan.xlsx).",
              "Execution summary across all 10 FieldForce Pro modules (synced directly with FieldForce_Pro_Test_Case_Plan.xlsx)."],
        stack: [
          { label: ["Pass", "Pass"], val: "34 (81.0%)", pct: 81.0, cls: "ok" },
          { label: ["Fail (6 Bugs)", "Fail (6 Bugs)"], val: "7 (16.7%)", pct: 16.7, cls: "err" },
          { label: ["Not Run (Backend)", "Not Run (Backend)"], val: "1 (2.4%)", pct: 2.4, cls: "nr" }
        ],
        bars: [
          { label: ["Auth & Logout (6/6 Pass)", "Auth & Logout (6/6 Pass)"], val: ["100%", "100%"], pct: 100, cls: "ok" },
          { label: ["Task, Adhoc, Leave & History (14/14 Pass)", "Task, Adhoc, Leave & History (14/14 Pass)"], val: ["100%", "100%"], pct: 100, cls: "ok" },
          { label: ["AdminView (4/5 Pass · 1 Bug)", "AdminView (4/5 Pass · 1 Bug)"], val: ["80%", "80%"], pct: 80, cls: "" },
          { label: ["RBAC & Roles (3/4 Pass · 1 Bug)", "RBAC & Roles (3/4 Pass · 1 Bug)"], val: ["75%", "75%"], pct: 75, cls: "" },
          { label: ["Check-in / Check-out (5/7 Pass · 2 Bugs)", "Check-in / Check-out (5/7 Pass · 2 Bugs)"], val: ["71%", "71%"], pct: 71, cls: "" },
          { label: ["Work Calendar (2/3 Pass · 1 Bug)", "Work Calendar (2/3 Pass · 1 Bug)"], val: ["67%", "67%"], pct: 67, cls: "" },
          { label: ["UI & Responsive (0/2 Pass · 2 Bugs · 1 Not Run)", "UI & Responsive (0/2 Pass · 2 Bugs · 1 Not Run)"], val: ["0%", "0%"], pct: 4, cls: "err" }
        ]
      }
    }
  }
};
