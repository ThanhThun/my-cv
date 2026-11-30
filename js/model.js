/* ============ MODEL: dữ liệu, trạng thái, view-model ============ */
const Model = {
  photo: "assets/photo.jpg",
  state: { role: CONFIG.lockRole || "ba", lang: "vi" },
  subs: [],
  subscribe(fn) { this.subs.push(fn); },
  set(patch) { Object.assign(this.state, patch); this.subs.forEach(fn => fn(this.state)); },
  data: {
    name: "Huỳnh Thanh Thuận",
    contact: { phone: "0392 258 823", email: "thanhthuan.dev@gmail.com" },
    nav: [["home","Trang chủ","Home"],["summary","Tóm tắt kinh nghiệm","Professional summary"],["skills","Kỹ năng","Skills"],["exp","Kinh nghiệm","Experience"],["edu","Học vấn","Education"],["contact","Liên hệ","Contact"]],
    roles: [["ba","Business Analyst","BA"],["tester","Manual Tester","Tester"]],
    langs: [["vi","Tiếng Việt","VI"],["en","English","EN"]],
    title: { ba: "Business Analyst", tester: "Manual Tester" },
    ui: {
      hi: ["Xin chào! Tôi đang tìm cơ hội làm việc ","Have a nice day!"], name: ["Họ tên","Name"], pos: ["Vị trí","Position"], loc: ["Nơi ở","Location"],
      phone: ["Điện thoại","Phone"], mail: ["E-mail","E-mail"], edu: ["Học vấn","Education"],
      city: ["TP. Hồ Chí Minh","Ho Chi Minh City"], summary: ["Tóm tắt kinh nghiệm","Professional summary"], skills: ["Kỹ năng chuyên môn","Key skills"],
      exp: ["Kinh nghiệm làm việc","Work experience"], cert: ["Chứng chỉ","Certifications"], contact: ["Liên hệ","Contact"]
    },
    sum: {
      ba: ["Tôi là một Trainee Business Intelligence với 1 năm kinh nghiệm UAT, phân tích lỗi và báo cáo dữ liệu trên ứng dụng field-force của Samsung (2.000+ người dùng) tại Smollan Vietnam. Là cầu nối giữa người dùng cuối và đội phát triển offshore tại Ấn Độ, phân loại 20 vấn đề mỗi tuần, bổ sung test case cho các bản phát hành mới, dùng SQL Server và Excel để kiểm tra độ chính xác dữ liệu và báo cáo tỷ lệ lỗi. Hiện tại đang tìm kiếm cơ hội phát triển lâu dài trong nghành công nghệ.",
           "I am a Trainee Business Intelligence professional with 1 year of experience in UAT, defect analysis, and data reporting for Samsung’s field-force application (2,000+ users) at Smollan Vietnam. I act as the liaison between end users and an offshore development team in India, triage approximately 20 issues weekly, develop test cases for new releases, and use SQL Server and Excel to verify data accuracy and report error rates. I am currently seeking a long-term career opportunity in the technology industry to further develop my skills and expertise."],
      tester: ["Tester entry-level với hơn 1 năm kinh nghiệm UAT và báo cáo lỗi trên ứng dụng field-force của dự án Samsung tại Smollan Vietnam (2.000+ người dùng). Tái hiện và ghi nhận lỗi cho đội phát triển offshore tại Ấn Độ, viết test case cho các bản phát hành tính năng mới, dùng SQL Server để kiểm tra độ chính xác dữ liệu. Đang tìm vị trí Intern Tester để phát triển theo hướng QA bài bản.",
           "Entry-level tester with 1+ year of hands-on UAT and defect reporting experience on a field-force application for the Samsung project at Smollan Vietnam, used by 2,000+ users. Reproduced and documented defects for an offshore development team in India, wrote test cases for new feature releases, and used SQL Server to verify data accuracy. Seeking an Intern Tester role to grow into structured QA practice."]
    },
    skills: {
      ba: [["Testing",["UAT","Test Case Design","Root Cause Analysis","Stakeholder Communication"]],["Data",["SQL Server","Excel (PivotTables)","Data Validation"]],["Tools",["MS & Google Tools","Git","Postman","FileZilla (FTP)"]]],
      tester: [["Testing",["UAT","Test Case Design","Defect Reproduction","Bug Triage"]],["Data",["SQL Server","Excel (PivotTables)","Data Validation"]],["Tools",["Google Sheets","Google Calendar","FileZilla (FTP)"]]]
    },
    b: {
      s1: ["Tái hiện các lỗi ứng dụng do người dùng thực tế ngoài thị trường báo cáo, rồi ghi nhận lại cho đội phát triển offshore tại Ấn Độ.","Reproduced application defects reported by real users in the field and documented them for the offshore development team in India."],
      s2: ["Kiểm thử các tính năng mới ở giai đoạn UAT, đồng thời bổ sung những test case còn thiếu mỗi khi có phiên bản mới ra mắt.","Tested new features during UAT and added missing test cases whenever a new version was released."],
      s3: ["Truy vấn SQL Server để kiểm tra độ chính xác của dữ liệu, tìm ra các bản ghi sai hoặc thiếu trong rawdata; báo cáo tỷ lệ lỗi hằng tuần bằng Excel PivotTable.","Verified data accuracy with SQL Server queries to find inaccurate and missing records in the raw data, and reported weekly error rates with Excel PivotTables."],
      s4: ["Phân loại và hướng dẫn giải quyết 20 vấn đề mỗi tuần, tách bạch lỗi do người dùng với lỗi thực sự của ứng dụng; duy trì tỷ lệ hoàn thành yêu cầu trong ngày trên 98%.","Triaged and guided the resolution of 20 issues per week, separating user errors from genuine application defects, and kept a same-day request completion rate above 98%."],
      s5: ["Biên soạn tài liệu hướng dẫn người dùng và onboard nhân sự mới, giúp giảm các lỗi lặp lại trong nhóm nhân viên mới.","Wrote user guides and onboarded new staff, reducing recurring errors among new employees."],
      s6: ["Kiểm tra tính đầy đủ của file KPI import và master file trước khi tải lên hai lần mỗi tháng qua FTP (FileZilla).","Checked KPI import files and master files for completeness before uploading them twice a month via FTP (FileZilla)."]
    },
    smollan: { ba: ["s1","s2","s3","s4","s5","s6"], tester: ["s1","s2","s3","s4","s5","s6"] },
    ezcon: [
      ["Đóng góp 10% khối lượng công việc cho ứng dụng ví tiền điện tử trong một dự án thực tế.","Contributed 10% of the workload on a cryptocurrency wallet application in a real-world project."],
      ["Xây dựng website giới thiệu sản phẩm trên nền tảng .NET Framework.","Built a product introduction website with the .NET Framework."],
      ["Theo dõi tiến độ dự án bằng Google Sheets và Google Calendar.","Tracked project progress using Google Sheets and Google Calendar."]
    ]
  },
  // Chuyển state hiện tại thành dữ liệu đã dịch, sẵn sàng cho View
  vm() {
    const { role, lang } = this.state, d = this.data, i = lang === "vi" ? 0 : 1, p = a => a[i];
    const ui = {}; for (const k in d.ui) ui[k] = p(d.ui[k]);
    return {
      role, lang, ui, name: d.name, contact: d.contact, photo: this.photo,
      nav: d.nav.map(n => [n[0], n[1 + i]]), roles: d.roles, langs: d.langs,
      title: d.title[role], sum: p(d.sum[role]), skills: d.skills[role],
      jobs: [
        { co: "Smollan Vietnam Joint Stock Company", date: ["Tháng 6/2025 – Tháng 8/2026","Jun 2025 – Aug 2026"][i],
          role: ["Chuyên viên Business Intelligence (Dự án: Samsung)","Business Intelligence Specialist (Project: Samsung)"][i],
          items: d.smollan[role].map(k => p(d.b[k])) },
        { co: "EZCON Technology Solutions Co., Ltd.", date: ["Tháng 3/2024 – Tháng 9/2024","Mar 2024 – Sep 2024"][i],
          role: ["Thực tập sinh Business Analyst (Dự án: JW Coin – Ton Meme)","Intern Business Analyst (Project: JW Coin – Ton Meme)"][i],
          items: d.ezcon.map(p) }
      ],
      edu: { school: "iSPACE College of Cybersecurity", major: ["Kỹ sư thực hành Lập trình máy tính","Practical Engineer in Computer Programming"][i], date: ["11/2021 – 05/2025","Nov 2021 – May 2025"][i],
             cert: "AWS Academy Cloud Foundations", certDate: ["Tháng 1/2024","January 2024"][i] }
    };
  }
};
