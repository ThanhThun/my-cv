// Nội dung riêng cho vai trò BA (theo CV Business Analyst mới).
// Model sẽ ưu tiên nội dung này khi role = "ba"; các vai trò khác vẫn dùng dữ liệu mặc định trong model.js.
(window.ROLE_CONTENT = window.ROLE_CONTENT || {}).ba = {
  sum: ["Business Intelligence Specialist với hơn 1 năm kinh nghiệm hỗ trợ ứng dụng field-force hơn 2.000 người dùng của dự án Samsung tại Smollan Vietnam, cùng kinh nghiệm thực tập Business Analyst. Tôi quen với việc xử lý khoảng 20 ticket mỗi tuần, kiểm tra log để phát hiện người dùng đang dùng bản cũ và gửi thông báo cập nhật, làm việc với developer tại Ấn Độ, hỗ trợ UAT, cập nhật test case, kiểm tra dữ liệu bằng SQL Server và Excel, đồng thời hướng dẫn người dùng. Tôi muốn phát triển kỹ năng BA và mang lại giá trị thực tế cho các dự án của công ty từ những kinh nghiệm đã có.",
        "Business Intelligence Specialist with 1+ year of experience supporting a 2,000+ user field-force app for the Samsung project at Smollan Vietnam, plus a Business Analyst internship. Skilled in handling ~20 weekly tickets, checking logs to spot old app versions for update notices, working with developers in India, supporting UAT, updating test cases, checking data in SQL Server and Excel, and training users. Want to build my BA skills and bring real value to the company's projects using my past experience."],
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
        { icons: ["db","sheet"], tag: ["SQL Server · Excel","SQL Server · Excel"], title: ["SQL & Excel","SQL & Excel"], items: [
          ["Truy vấn SQL Server để kiểm tra độ chính xác và tìm các bản ghi sai hoặc thiếu.","Queried SQL Server to validate accuracy and identify incorrect or missing records."],
          ["Tổng hợp và báo cáo tỷ lệ lỗi hằng tuần bằng Excel PivotTable.","Summarized and reported weekly error rates using Excel PivotTables."],
          ["Kiểm tra tính đầy đủ của file KPI trước khi tải lên theo lịch hằng tháng qua FTP.","Verified the completeness of KPI files before monthly scheduled uploads via FTP."]] },
        { icons: ["shield"], tag: ["UAT / Testing","UAT / Testing"], title: ["UAT & Testing","UAT & Testing"], items: [
          ["Tái hiện và ghi nhận lỗi ứng dụng, phối hợp trực tiếp với đội phát triển offshore tại Ấn Độ để xử lý.","Reproduced and logged application defects, coordinating directly with the offshore development team in India for resolution."],
          ["Hỗ trợ UAT và kiểm thử các tính năng mới.","Supported UAT and tested new features."],
          ["Cập nhật test case khi bản phát hành có chức năng mới.","Updated test cases when releases introduced new functionality."]] },
        { icons: ["headset"], tag: ["Vận hành","Operations"], title: ["Hỗ trợ & Vận hành","Support & Operations"], items: [
          ["Tiếp nhận và phân loại khoảng 20 ticket mỗi tuần, phân tích để tách lỗi thao tác của người dùng với lỗi thực sự của ứng dụng.","Received and triaged approximately 20 tickets per week, analyzing them to distinguish user operation errors from actual application bugs."],
          ["Theo dõi tiến độ các ticket chờ developer xử lý và chủ động hỗ trợ làm rõ các vấn đề đang được điều tra.","Tracked the progress of tickets pending developer resolution and proactively helped clarify issues under investigation."],
          ["Kiểm tra file log của ứng dụng để tìm người dùng đang dùng phiên bản cũ và hỗ trợ gửi thông báo cập nhật, giảm lỗi do phiên bản.","Checked app log files to find users on old versions and helped send update notices to reduce version errors."]] },
        { icons: ["book"], tag: ["Tài liệu","Docs"], title: ["Đào tạo & Tài liệu","Training & Documentation"], items: [
          ["Biên soạn tài liệu hướng dẫn sử dụng cho người dùng.","Authored user manuals."],
          ["Trực tiếp đào tạo người dùng mới, giúp giảm lỗi vận hành lặp lại trong quá trình sử dụng hệ thống.","Directly trained new users, helping reduce recurring operational errors during system usage."]] }
      ],
      ach: [
        { big: ["~20 ticket/tuần","~20 tickets/week"], text: ["Tiếp nhận, phân tích và phân loại ticket từ hơn 2.000 người dùng tại cửa hàng.","Received, analyzed, and triaged tickets from 2,000+ in-store users."] },
        { big: ["Giảm lỗi phiên bản","Fewer version errors"], text: ["Kiểm tra log để tìm người dùng dùng bản cũ và hỗ trợ gửi thông báo cập nhật.","Checked logs to find users on old versions and helped send update notices."] },
        { big: ["Hướng dẫn & đào tạo","Guides & training"], text: ["Biên soạn tài liệu và trực tiếp đào tạo người dùng mới, giúp giảm lỗi vận hành lặp lại.","Wrote user manuals and trained new users directly, reducing recurring operational errors."] }
      ]
    },
    ezcon: {
      t: { app: ["Ứng dụng","Application"], flow: ["Luồng công việc","Workflows"], skills: ["Kỹ năng chuyên môn","Technical Skills"], ach: ["Thành tích nổi bật","Achievements"] },
      app: {
        intro: ["JW Coin – Ton Meme: ứng dụng ví tiền điện tử, tham gia ở vị trí Intern Business Analyst; xem xét luồng màn hình cùng đội thiết kế và làm rõ chi tiết công việc với developer.",
                "JW Coin – Ton Meme: a cryptocurrency wallet app, joined as an Intern Business Analyst, reviewing screen flows with the design team and clarifying task details with developers."],
        apps: []
      },
      flow: { list: [
        { ic: "phone", t: ["Xem luồng màn hình","Review screen flows"], s: ["cùng đội thiết kế","with the design team"] },
        { ic: "people", t: ["Làm rõ công việc","Clarify tasks"], s: ["với developer và nhóm","with developers and the team"] },
        { ic: "globe", t: ["Website giới thiệu sản phẩm","Product introduction website"], s: [".NET Framework",".NET Framework"] },
        { ic: "calendar", t: ["Theo dõi tiến độ","Progress tracking"], s: ["Google Sheets · Google Calendar","Google Sheets · Google Calendar"] }
      ] },
      groups: [
        { icons: ["phone","people"], tag: ["Phân tích yêu cầu","Requirements"], title: ["Phân tích & làm rõ yêu cầu","Analysis & clarification"], items: [
          ["Xem xét luồng màn hình (screen flow) cùng đội thiết kế.","Reviewed screen flows with the design team."],
          ["Làm rõ chi tiết công việc với developer.","Clarified task details with developers."],
          ["Cùng nhóm rà soát luồng màn hình và các yêu cầu cơ bản để làm rõ công việc và vấn đề phát sinh.","Reviewed screen flows and basic requirements with the team to clarify tasks and issues."]] },
        { icons: ["globe","code"], tag: [".NET Framework",".NET Framework"], title: ["Website giới thiệu sản phẩm","Product introduction website"], items: [
          ["Xây dựng website giới thiệu sản phẩm trên nền tảng .NET Framework để hỗ trợ trình bày dự án.","Built a product introduction website on the .NET framework to support project presentation."]] },
        { icons: ["sheet","calendar"], tag: ["Google Sheets · Calendar","Google Sheets · Calendar"], title: ["Quản lý tiến độ","Progress tracking"], items: [
          ["Theo dõi công việc và deadline cho nhóm 4 người bằng Google Sheets và Google Calendar.","Tracked tasks and deadlines for a 4-person team using Google Sheets and Google Calendar."]] }
      ],
      ach: [
        { big: ["Nhóm 4 người","4-person team"], text: ["Theo dõi công việc và deadline của cả nhóm bằng Google Sheets và Google Calendar.","Tracked the team's tasks and deadlines with Google Sheets and Google Calendar."] },
        { big: ["Website giới thiệu","Intro website"], text: ["Xây dựng trên .NET Framework để hỗ trợ trình bày dự án.","Built on the .NET framework to support project presentation."] }
      ]
    }
  }
};
