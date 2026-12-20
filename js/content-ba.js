// Nội dung riêng cho vai trò BA (theo CV Business Analyst mới).
// Model sẽ ưu tiên nội dung này khi role = "ba"; các vai trò khác vẫn dùng dữ liệu mặc định trong model.js.
(window.ROLE_CONTENT = window.ROLE_CONTENT || {}).ba = {
  skillsAfterExp: true,
  sum: [
    "Business Intelligence với ~2 năm trong các dự án phần mềm, bao gồm 14 tháng hỗ trợ ứng dụng field-force bán hàng được sử dụng bởi hơn 2.000 người dùng tại cửa hàng (dự án Samsung, Smollan Vietnam). Có kinh nghiệm chuyển hóa vấn đề và phản hồi của người dùng thành yêu cầu rõ ràng, viết acceptance criteria và UAT test cases, kiểm tra dữ liệu bằng SQL, đồng thời làm việc với đội phát triển offshore để giải quyết các vấn đề của ứng dụng. Thoải mái làm việc với cả đội kỹ thuật lẫn người dùng nghiệp vụ phi kỹ thuật. Mong muốn ứng tuyển vị trí BA cho sản phẩm CRM / B2B để phát triển về phân tích yêu cầu và quản lý backlog.",
    "Business Intelligence with ~2 years in software projects, including 14 months supporting a sales field-force app used by 2,000+ in-store users (Samsung project, Smollan Vietnam). Experienced in turning user issues and feedback into clear requirements, writing acceptance criteria and UAT test cases, validating data with SQL, and working with an offshore development team to resolve issues with the application. Comfortable working with both technical teams and non-technical business users. Seeking a BA role in CRM / B2B products to grow in requirements analysis and backlog management."
  ],
  jobRoles: {
    smollan: [
      "Chuyên viên Business Intelligence (Hỗ trợ BA - Dự án: Samsung)",
      "Business Intelligence Specialist (BA support - Project: Samsung)"
    ],
    ezcon: [
      "Thực tập sinh Business Analyst (Dự án: JW Coin – Ton Meme)",
      "Intern Business Analyst (Project: JW Coin – Ton Meme)"
    ]
  },
  skills: [
    ["Testing & Quality", ["UAT", "Test Case Design", "Root Cause Analysis", "Defect Reporting"]],
    ["Data", ["SQL Server", "Excel", "Data Validation"]],
    ["Tools", ["Figma & Draw.io", "Git & Postman", "FileZilla (FTP)", "MS & Google Tools"]],
    ["Communication", ["Stakeholder Communication", "User Training", "User Manuals"]],
    ["Modeling & Documentation", ["ERD", "Sequence Diagram"]]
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
    { name: ["Tiếng Anh", "English"], level: ["Trung cấp – đọc tài liệu kỹ thuật, làm việc hằng ngày với đội Ấn Độ", "Intermediate - reading/technical docs, working with India team daily"] },
    { name: ["Tiếng Nhật", "Japanese"], level: ["Cơ bản (mục tiêu JLPT N3 vào năm 2027)", "Beginner (Targeting JLPT N3 by 2027)"] }
  ],
  projects: [
    {
      co: ["Web-app-Attendance", "Web-app-Attendance"],
      date: ["12/2026 – Hiện tại (Đang phát triển)", "Dec 2026 – Present (In development)"],
      role: ["CRM – Lead & Customer Visit Management (self-initiated case study)", "CRM – Lead & Customer Visit Management (self-initiated case study)"],
      url: "https://my-ba-project.vercel.app/",
      visualKey: "baProject"
    }
  ],
  vx: {
    smollan: {
      t: { app: ["Ứng dụng","Application"], flow: ["Luồng công việc","Workflows"], skills: ["Kỹ năng chuyên môn","Technical Skills"], ach: ["Thành tích nổi bật","Achievements"] },
      app: {
        intro: ["Dự án Samsung vận hành trên hai ứng dụng SMART và S-Field, phục vụ hơn 2.000 nhân viên thị trường quản lý và báo cáo hoạt động hằng ngày; dữ liệu vận hành từ thực địa được đưa về hệ thống quản trị BI.",
                "The Samsung project runs on two applications, SMART and S-Field, serving 2,000+ field staff who manage and report their daily activities; operational data from the field is fed into the BI management system."],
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
          { ic: "people", t: ["Lỗi lúc sử dụng","Issue reported"], s: ["người dùng báo lỗi qua WhatsApp","via WhatsApp"] },
          { ic: "user", t: ["Tiếp nhận","Receive & review"], s: ["kiểm tra chi tiết sự cố","issue details"] },
          { ic: "code", t: ["Tái hiện lỗi","Reproduce issue"], s: ["xác minh vấn đề","verify the problem"] }
        ],
        dec: { ic: "help", t: ["Phân loại","Classify issue"], s: ["sự cố thuộc loại nào?","type of issue?"] },
        sys: { pill: ["Lỗi hệ thống","System issue"], steps: [
          { ic: "people", t: ["Thông báo đến dev","Escalate to dev team"], s: ["chi tiết lỗi - tái hiện - cần thay đổi","details - reproduced - need to fix"] },
          { ic: "bell", t: ["Thông báo","Notify user"], s: ["cập nhật cho người dùng và chờ sửa lỗi","wait for fix"] },
          { ic: "search", t: ["Kiểm tra bản sửa","Verify the fix"], s: ["xác nhận đã sửa lỗi","test & confirm the resolution"] }] },
        usr: { pill: ["Lỗi người dùng","User issue"], steps: [
          { ic: "book", t: ["Hướng dẫn người dùng","Guide user"], s: ["đưa ra cách xử lý","provide a solution"] },
          { ic: "book", t: ["Ghi chú","Take note"], s: ["xây dựng tài liệu hướng dẫn","provide a solution from guideline"] }] },
        end: { ic: "check", t: ["Thông báo và đóng sự cố","Notify user & close issue"], s: ["thông báo cho người dùng và đóng yêu cầu","confirm resolution and close ticket"] }
      },
      groups: [
        { icons: ["headset"], tag: ["Phân tích & Vận hành","Triage & Operations"], title: ["Phân tích sự cố & Cải tiến","Issue Analysis & Improvements"], items: [
          ["Phân tích khoảng 20 ticket mỗi tuần từ người dùng tại cửa hàng, tách lỗi thao tác người dùng khỏi lỗi hệ thống và xác định nguyên nhân gốc trước khi chuyển tiếp.",
           "Analyze ~20 tickets per week from in-store users, separating user operation errors from system bugs and identifying root causes before escalation."],
          ["Chuyển phản hồi lặp lại của người dùng thành đề xuất cải tiến, chuẩn bị câu hỏi làm rõ cho đội dev, phối hợp cập nhật với dev, kiểm thử thay đổi và thông báo người dùng cập nhật.",
           "Turn recurring user feedback into improvement proposals, prepare clarification questions for the dev team, coordinate dev updates, test changes, and notify users to update."],
          ["Làm cầu nối giữa người dùng nghiệp vụ và lập trình viên: làm rõ yêu cầu, edge cases và business rules trong quá trình điều tra sự cố.",
           "Act as the bridge between business users and developers: clarify requirements, edge cases and business rules during investigation."]] },
        { icons: ["shield"], tag: ["UAT · Google Sheets","UAT · Google Sheets"], title: ["UAT & Ghi nhận lỗi","UAT & Defect Reporting"], items: [
          ["Ghi nhận lỗi trên Google Sheets với các bước tái hiện, kết quả mong đợi vs. thực tế và bằng chứng; theo dõi từng lỗi đến khi đóng cùng đội dev Ấn Độ.",
           "Log defects in Google Sheets with steps to reproduce, expected vs. actual results and evidence; track each issue to closure with the India dev team."],
          ["Viết và cập nhật UAT test cases cho từng bản phát hành dựa trên acceptance criteria; thực thi UAT và xác nhận kết quả bàn giao trước khi go-live.",
           "Write and update UAT test cases for each release based on acceptance criteria; execute UAT and confirm deliverables before go-live."]] },
        { icons: ["db","sheet"], tag: ["SQL Server · Excel · FTP","SQL Server · Excel · FTP"], title: ["Dữ liệu & Theo dõi log","SQL, Excel & Log Monitoring"], items: [
          ["Truy vấn SQL Server để phát hiện bản ghi sai hoặc thiếu; xây dựng báo cáo tỷ lệ lỗi hằng tuần bằng Excel PivotTables cho các bên liên quan.",
           "Query SQL Server to detect incorrect or missing records; build weekly error-rate reports with Excel PivotTables for stakeholders."],
          ["Kiểm tra file KPI trước lịch tải lên hằng tháng (FTP); phân tích log ứng dụng để tìm người dùng trên phiên bản cũ, phối hợp gửi thông báo cập nhật (ví dụ: giảm lỗi từ 63 xuống 12 trong 24 giờ) và nhắc lại khi cần.",
           "Check KPI files before monthly scheduled uploads (FTP); analyze app logs to find users on outdated versions, coordinate update notices (e.g., reducing error cases from 63 to 12 within 24 hours), and trigger follow-up notices."]] },
        { icons: ["book"], tag: ["Google Docs","Google Docs"], title: ["Đào tạo & Tài liệu","Training & Documentation"], items: [
          ["Biên soạn tài liệu hướng dẫn sử dụng trên Google Docs và đào tạo người dùng mới.",
           "Write user manuals on Google Docs and train new users."]] }
      ],
      ach: [
        { big: ["~20 ticket/tuần","~20 tickets/week"], text: ["Phân tích, tách lỗi thao tác khỏi bug hệ thống và tìm nguyên nhân gốc cho hơn 2.000 người dùng tại cửa hàng.","Analyzed tickets from 2,000+ in-store users, separating user errors from system bugs and finding root causes."] },
        { big: ["63 → 12 lỗi (24h)","63 → 12 errors (24h)"], text: ["Phân tích log tìm người dùng dùng phiên bản cũ và phối hợp gửi thông báo cập nhật.","Analyzed app logs to find outdated versions and coordinated update notices."] },
        { big: ["Tài liệu & Đào tạo","Manuals & Training"], text: ["Biên soạn tài liệu hướng dẫn trên Google Docs và trực tiếp đào tạo người dùng mới.","Wrote user manuals on Google Docs and trained new users directly."] }
      ]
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
          ["Làm việc ở vị trí Intern Business Analyst trên ứng dụng ví tiền điện tử (JW Coin - Ton Meme), rà soát luồng màn hình từ Figma cùng đội thiết kế và làm rõ chi tiết công việc với developer.",
           "Work as an Intern Business Analyst on a cryptocurrency wallet app (JW Coin - Ton Meme), reviewing screen flows from Figma with the design team and clarifying task details with developers."]] },
        { icons: ["globe","code"], tag: [".NET Framework",".NET framework"], title: ["Website giới thiệu sản phẩm","Product introduction website"], items: [
          ["Xây dựng website giới thiệu sản phẩm trên nền tảng .NET framework để hỗ trợ trình bày dự án.",
           "Build a product introduction website on the .NET framework to support project presentation."]] },
        { icons: ["sheet","calendar"], tag: ["Google Sheets · Calendar","Google Sheets · Calendar"], title: ["Quản lý tiến độ","Progress tracking"], items: [
          ["Theo dõi công việc và deadline cho nhóm 4 người bằng Google Sheets và Google Calendar.",
           "Track tasks and deadlines for a 4-person team using Google Sheets and Google Calendar."]] }
      ],
      ach: [
        { big: ["Nhóm 4 người","4-person team"], text: ["Theo dõi công việc và deadline của cả nhóm bằng Google Sheets và Google Calendar.","Tracked the 4-person team's tasks and deadlines with Google Sheets and Google Calendar."] },
        { big: ["Website giới thiệu","Intro website"], text: ["Xây dựng trên nền tảng .NET framework để hỗ trợ trình bày dự án.","Built on the .NET framework to support project presentation."] }
      ]
    },
    baProject: {
      t: { app: ["Tổng quan dự án","Project Overview"], flow: ["Luồng nghiệp vụ chính","Core Business Flows"], skills: ["Phân tích BA & Phạm vi","BA Analysis & Scope"], ach: ["Điểm nổi bật & Phạm vi","Highlights & Scope"] },
      app: {
        intro: ["Case study tự triển khai (CRM – Lead & Customer Visit Management / Web-app-Attendance) mô phỏng vận hành đội ngũ thị trường thực tế, định nghĩa rõ input, output, business rules và phân quyền L0–L2+ cho cả vai trò User và Admin.",
                "Self-initiated case study (CRM – Lead & Customer Visit Management / Web-app-Attendance) modeled on real-life field-force operations, defining clear inputs, outputs, business rules, and L0–L2+ role-based access for both User and Admin roles."],
        apps: []
      },
      flow: { list: [
        { ic: "flow", t: ["Luồng User & Admin","User & Admin workflows"], s: ["input, output & business rules","inputs, outputs & business rules"] },
        { ic: "people", t: ["Phân quyền L0–L2+","L0–L2+ RBAC"], s: ["xem & xử lý theo phạm vi","scoped manager access"] },
        { ic: "phone", t: ["Chấm công & Viếng thăm","Check-in & Store visits"], s: ["adhoc visits & photo stock","adhoc visits & photo stock"] },
        { ic: "calendar", t: ["Nghỉ phép & Phạm vi v1","Leave rules & v1 scope"], s: ["1 ngày / 0.5 ngày & quản lý CR","1-day / 0.5-day & CR control"] }
      ] },
      groups: [
        { icons: ["flow","people"], tag: ["Workflow · RBAC","Workflow · RBAC"], title: ["Luồng nghiệp vụ & Phân quyền","Workflows & Role-Based Access"], items: [
          ["Xây dựng luồng vận hành field-force end-to-end mô phỏng từ nghiệp vụ thực tế nhằm xác định rõ input, output và business rules cho cả vai trò User và Admin.",
           "Map end-to-end field-force workflows modeled on real-life operations to define clear inputs, outputs, and business rules for both User and Admin roles."],
          ["Định nghĩa phân cấp L0–L2+ và logic phân quyền theo vai trò để quản lý chỉ xem và xử lý dữ liệu trong phạm vi được giao.",
           "Define L0–L2+ hierarchy and role-based access logic so managers only view and handle data within their assigned scope."]] },
        { icons: ["phone","calendar"], tag: ["Attendance · Leave","Attendance · Leave"], title: ["Chấm công, Viếng thăm & Nghỉ phép","Attendance, Visits & Leave Rules"], items: [
          ["Kết nối check-in/out, lịch sử chấm công, ghé thăm cửa hàng đột xuất (adhoc store visits) và báo cáo hình ảnh tồn kho thành một luồng liên kết, bao gồm kiểm tra hợp lệ cơ bản và các trường hợp ngoại lệ.",
           "Connect check-in/out, attendance history, adhoc store visits, and photo stock reports into one linked flow, covering basic validation and exception cases."],
          ["Thiết kế quy tắc nghỉ phép 1 ngày và 0.5 ngày với logic rõ ràng để các yêu cầu thay đổi (change requests) sau này có thể bổ sung mà không phá vỡ dữ liệu chấm công hiện có.",
           "Design 1-day and 0.5-day leave rules with clear logic so future change requests can be added without breaking existing attendance logs."]] },
        { icons: ["shield","sheet"], tag: ["Scope v1 · Backlog","Scope v1 · Backlog"], title: ["Quản lý phạm vi & Tiến độ","Scope & Change Management"], items: [
          ["Tách bạch phạm vi v1 đã hoàn thành (tổng quan nhân sự/cửa hàng, quản lý task và stock-model) khỏi các tính năng đang phát triển (import/export người dùng) để kiểm soát tiến độ và thay đổi dự án.",
           "Separate completed v1 scope (staff/store overview, task and stock-model management) from in-development features (user import/export) to manage project progress and changes."]] }
      ],
      ach: [
        { big: ["Phân quyền L0–L2+","L0–L2+ RBAC"], text: ["Phân cấp quyền truy cập cho User và Admin theo đúng phạm vi dữ liệu được giao.","Role-based access hierarchy scoping User and Admin data visibility."] },
        { big: ["Phạm vi v1","Completed v1"], text: ["Hoàn thành tổng quan nhân sự/cửa hàng, quản lý task và stock-model.","Completed staff/store overview, task and stock-model management."] },
        { big: ["Đang phát triển","In development"], text: ["Tách riêng tính năng import/export người dùng để kiểm soát tiến độ và thay đổi.","Separated user import/export to manage project progress and changes."] }
      ]
    }
  }
};
