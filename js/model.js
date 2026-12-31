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
    nav: [["home","Trang chủ","Home"],["summary","Tóm tắt kinh nghiệm","Experience summary"],["skills","Kỹ năng","Skills"],["exp","Kinh nghiệm","Experience"],["edu","Học vấn","Education"],["contact","Liên hệ","Contact"]],
    roles: [["ba","Business Analyst","BA"],["tester","Manual Tester","Tester"],["it","IT Product Support","IT"]],
    langs: [["vi","Tiếng Việt","VI"],["en","English","EN"]],
    title: { ba: "Business Analyst", tester: "Manual Tester", it: "IT Product Support" },
    ui: {
      hi: ["Xin chào!","Hi!"], name: ["Họ tên","Name"], pos: ["Vị trí","Position"], loc: ["Nơi ở","Location"],
      phone: ["Điện thoại","Phone"], mail: ["E-mail","E-mail"], edu: ["Học vấn","Education"],
      city: ["TP. Hồ Chí Minh","Ho Chi Minh City"], summary: ["Tóm tắt kinh nghiệm","Experience summary"], skills: ["Kỹ năng chính","Key skills"],
      softSkills: ["Kỹ năng mềm","Soft skills"], exp: ["Kinh nghiệm làm việc","Work experience"],
      projects: ["Dự án cá nhân","Personal Project"], openProject: ["Mở dự án thực tế","Open live project"],
      cert: ["Chứng chỉ","Certifications"], seeMore: ["Xem thêm","See more"], languages: ["Ngôn ngữ","Languages"], contact: ["Liên hệ","Contact"]
    },
    sum: {
      ba: ["Trainee & Business Intelligence với 1 năm kinh nghiệm UAT, phân tích lỗi và báo cáo dữ liệu trên ứng dụng field-force của Samsung (2.000+ người dùng) tại Smollan Vietnam. Là cầu nối giữa người dùng cuối và đội phát triển offshore tại Ấn Độ, phân loại 20 vấn đề mỗi tuần, bổ sung test case cho các bản phát hành mới, dùng SQL Server và Excel để kiểm tra độ chính xác dữ liệu và báo cáo tỷ lệ lỗi.",
           "Trainee & Business Intelligence with 1 year of experience in UAT, defect analysis, and data reporting on Samsung’s field-force application (2,000+ users) at Smollan Vietnam. Acts as the link between end users and an offshore development team in India, triages 20 issues weekly, adds test cases for new releases, and uses SQL Server and Excel to verify data accuracy and report error rates."],
      tester: ["Tester entry-level với hơn 1 năm kinh nghiệm UAT và báo cáo lỗi trên ứng dụng field-force của dự án Samsung tại Smollan Vietnam (2.000+ người dùng). Tái hiện và ghi nhận lỗi cho đội phát triển offshore tại Ấn Độ, viết test case cho các bản phát hành tính năng mới, dùng SQL Server để kiểm tra độ chính xác dữ liệu. Đang tìm vị trí Intern Tester để phát triển theo hướng QA bài bản.",
           "Entry-level tester with 1+ year of hands-on UAT and defect reporting experience on a field-force application for the Samsung project at Smollan Vietnam, used by 2,000+ users. Reproduced and documented defects for an offshore development team in India, wrote test cases for new feature releases, and used SQL Server to verify data accuracy. Seeking an Intern Tester role to grow into structured QA practice."],
      it: ["Tôi có hơn 1 năm kinh nghiệm hỗ trợ hơn 2.000 nhân viên thị trường trong dự án Samsung. Xử lý hơn 20 ticket ứng dụng mỗi tuần và biên soạn tài liệu hướng dẫn để hạn chế lỗi lặp lại. Có kỹ năng kiểm thử và tái hiện lỗi cho các đội phát triển quốc tế, hỗ trợ Windows và Microsoft 365, xử lý dữ liệu bằng SQL Server và Excel. Mong muốn được đóng góp cho đội ngũ của quý công ty.",
           "I have 1+ year of experience supporting 2,000+ field staff on the Samsung project. Resolved 20+ weekly app tickets and built user guides to minimize recurring issues. Skilled in bug testing/reproduction for global dev teams, Windows/Microsoft 365 support, and data handling with SQL Server and Excel. Eager to contribute to your team."]
    },
    skills: {
      ba: [["Testing",["UAT","Test Case Design","Root Cause Analysis","Stakeholder Communication"]],["Data",["SQL Server","Excel (PivotTables)","Data Validation"]],["Tools",["MS & Google Tools","Git","Postman","FileZilla (FTP)"]]],
      tester: [["Testing",["UAT","Test Case Design","Defect Reproduction","Bug Triage"]],["Data",["SQL Server","Excel (PivotTables)","Data Validation"]],["Tools",["Google Sheets","Google Calendar","FileZilla (FTP)"]]],
      it: [["Testing",["UAT","Test Case Design","Root Cause Analysis","Stakeholder Communication"]],["Data",["SQL Server","Excel (PivotTables)","Data Validation"]],["Tools",["MS & Google Tools","Git","Postman","FileZilla (FTP)"]]]
    },
    // "Luồng công việc trực quan" cho từng công ty (Application / Workflows / Technical Skills / Achievements)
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
            { ic: "search", t: ["Kiểm tra bản sửa","Verify the fix"], s: ["xác nhận đã sửa lỗi ","test & confirm the resolution"] }] },
          usr: { pill: ["Lỗi người dùng","User issue"], steps: [
            { ic: "book", t: ["Hướng dẫn người dùng","Guide user"], s: ["đưa ra cách xử lý","provide a solution"] },
            { ic: "book", t: ["Ghi chú","Take note"], s: ["xây dựng tài liệu hướng dẫn","provide a solution from guideline"] }] },
          end: { ic: "check", t: ["Thông báo và đóng sự cố","Notify user & close issue"], s: ["thông báo cho người dùng và đóng yêu ","confirm resolution and close ticket"] }
        },
        groups: [
          { icons: ["db","sheet"], tag: ["SQL Server · Excel","SQL Server · Excel"], title: ["SQL & Excel","SQL & Excel"], items: [
            ["Truy vấn SQL Server để kiểm tra độ chính xác và phát hiện lỗi trong rawdata.","Queried SQL Server to check accuracy and detect errors in the raw data."],
            ["Lập báo cáo tỷ lệ lỗi hằng tuần bằng Excel PivotTable.","Built weekly error-rate reports with Excel PivotTables."],
            ["Kiểm tra tính đầy đủ của file KPI và master file trước khi tải lên qua FTP (FileZilla).","Checked KPI and master files for completeness before uploading via FTP (FileZilla)."]] },
          { icons: ["shield"], tag: ["UAT / Testing","UAT / Testing"], title: ["UAT & Testing","UAT & Testing"], items: [
            ["Tái hiện lỗi từ thị trường, ghi nhận và chuyển tiếp cho đội offshore tại Ấn Độ.","Reproduced field defects, documented them, and forwarded them to the offshore team in India."],
            ["Kiểm thử các tính năng mới ở giai đoạn UAT.","Tested new features during UAT."],
            ["Bổ sung các test case còn thiếu cho mỗi phiên bản mới.","Added missing test cases for each new version."]] },
          { icons: ["headset"], tag: ["Vận hành","Operations"], title: ["Hỗ trợ & Vận hành","Support & Operations"], items: [
            ["Phân loại và hướng dẫn giải quyết các vấn đề phát sinh.","Triaged issues and guided their resolution."],
            ["Tách bạch lỗi do người dùng với lỗi thực sự của hệ thống.","Separated user errors from genuine system defects."],
            ["Biên soạn tài liệu hướng dẫn và onboard nhân sự mới để giảm lỗi lặp lại.","Wrote guides and onboarded new staff to reduce recurring errors."]] }
        ],
        ach: [
          { big: ["Tỉ lệ hoàn thành","Perfomance 98%+"], text: ["Duy trì tỷ lệ hoàn thành yêu cầu trong ngày trên 98%.","Kept the same-day request completion rate above 98%."] },
          { big: ["Hoàn thành >20 yêu cầu/tuần","Completed >20 requests/week"], text: ["Phân loại, hướng dẫn và xử lý các sự cố phát sinh mỗi tuần.","Triaged, guided, and resolved the issues that came up each week."] },
          { big: ["Onboard & Tài liệu","Onboarding & Docs"], text: ["Chuẩn hóa tài liệu và quy trình cho nhân sự mới, giúp giảm các lỗi lặp lại.","Standardized guides and onboarding for new staff, reducing recurring errors."] }
        ]
      },
      ezcon: {
        t: { app: ["Ứng dụng","Application"], flow: ["Luồng công việc","Workflows"], skills: ["Kỹ năng chuyên môn","Technical Skills"], ach: ["Thành tích nổi bật","Achievements"] },
        app: {
          intro: ["JW Coin – Ton Meme: ứng dụng ví tiền điện tử trong một dự án thực tế, tham gia ở vị trí Intern Business Analyst.",
                  "JW Coin – Ton Meme: a cryptocurrency wallet application built in a real-world project, joined as an Intern Business Analyst."],
          apps: []
        },
        flow: { list: [
          { ic: "wallet", t: ["Ứng dụng ví tiền điện tử","Wallet application"], s: ["đảm nhận 10% khối lượng công việc","10% of the workload"] },
          { ic: "globe", t: ["Website giới thiệu sản phẩm","Product introduction website"], s: [".NET Framework",".NET Framework"] },
          { ic: "calendar", t: ["Theo dõi tiến độ","Progress tracking"], s: ["Google Sheets · Google Calendar","Google Sheets · Google Calendar"] }
        ] },
        groups: [
          { icons: ["wallet"], tag: ["Ví tiền điện tử","Crypto wallet"], title: ["Ứng dụng ví tiền điện tử","Cryptocurrency wallet application"], items: [
            ["Đóng góp 10% khối lượng công việc cho ứng dụng trong một dự án thực tế.","Contributed 10% of the workload on the application in a real-world project."]] },
          { icons: ["globe","code"], tag: [".NET Framework",".NET Framework"], title: ["Website giới thiệu sản phẩm","Product introduction website"], items: [
            ["Xây dựng website giới thiệu sản phẩm trên nền tảng .NET Framework.","Built a product introduction website on the .NET Framework."]] },
          { icons: ["sheet","calendar"], tag: ["Google Sheets · Calendar","Google Sheets · Calendar"], title: ["Quản lý tiến độ","Progress tracking"], items: [
            ["Theo dõi tiến độ dự án bằng Google Sheets và Google Calendar.","Tracked project progress using Google Sheets and Google Calendar."]] }
        ],
        ach: [
          { big: ["10%","10%"], text: ["Khối lượng công việc đóng góp cho ứng dụng ví tiền điện tử.","Share of the workload contributed to the cryptocurrency wallet application."] },
          { big: ["Dự án thực tế","Real-world project"], text: ["Tham gia xây dựng ứng dụng ví tiền điện tử ở vai trò Intern Business Analyst.","Took part in building the cryptocurrency wallet application as an Intern Business Analyst."] }
        ]
      }
    }
  },
  // Dữ liệu "luồng công việc trực quan" đã dịch theo ngôn ngữ hiện tại
  visual(key, i, role) {
    // Ưu tiên nội dung riêng của vai trò (js/content-<role>.js), nếu không có thì dùng mặc định
    const rc = (window.ROLE_CONTENT || {})[role] || {}, v = (rc.vx && rc.vx[key]) || this.data.vx[key], p = a => a[i], t = {};
    for (const k in v.t) t[k] = p(v.t[k]);
    const st = o => ({ ic: o.ic, t: p(o.t), s: p(o.s) }), f = v.flow;
    const flow = f.main
      ? { main: f.main.map(st), dec: st(f.dec), sys: { pill: p(f.sys.pill), steps: f.sys.steps.map(st) }, usr: { pill: p(f.usr.pill), steps: f.usr.steps.map(st) }, end: st(f.end) }
      : { list: f.list.map(st) };
    const chart = v.chart ? {
      title: p(v.chart.title),
      sub: v.chart.sub ? p(v.chart.sub) : "",
      stack: (v.chart.stack || []).map(s => ({ label: p(s.label), val: s.val, pct: s.pct, cls: s.cls || "" })),
      bars: (v.chart.bars || []).map(b => ({ label: p(b.label), val: p(b.val), pct: b.pct, cls: b.cls || "" }))
    } : null;
    return {
      t, flow, chart,
            app: { intro: p(v.app.intro), apps: v.app.apps.map(a => ({ name: a.name, img: a.img, ic: a.ic, sub: p(a.sub), lead: a.lead ? p(a.lead) : "", items: a.items.map(p) })) },
      groups: v.groups.map(g => ({ icons: g.icons, tag: p(g.tag), title: p(g.title), items: g.items.map(p) })),
      ach: v.ach.map(a => ({ big: p(a.big), text: p(a.text) }))
    };
  },
  // Chuyển state hiện tại thành dữ liệu đã dịch, sẵn sàng cho View
  vm() {
    const { role, lang } = this.state, d = this.data, i = lang === "vi" ? 0 : 1, p = a => a[i];
    const rc = (window.ROLE_CONTENT || {})[role] || {}, jr = rc.jobRoles || {};
    const ui = {}; for (const k in d.ui) ui[k] = p(d.ui[k]);
    const projects = (rc.projects || []).map(pj => ({
      co: p(pj.co), date: p(pj.date), role: p(pj.role), url: pj.url || "",
      links: (pj.links || []).map(lk => ({ label: p(lk.label), url: lk.url, ic: lk.ic || "globe", sec: !!lk.sec })),
      visual: pj.visualKey ? this.visual(pj.visualKey, i, role) : null,
      items: (pj.items || []).map(p)
    }));
    const nav = d.nav.map(n => [n[0], n[1 + i]]);
    if (projects.length) {
      const idx = nav.findIndex(n => n[0] === "exp");
      nav.splice(idx >= 0 ? idx + 1 : nav.length, 0, ["projects", ui.projects]);
    }
    const skillsAfterExp = !!rc.skillsAfterExp;
    if (skillsAfterExp) {
      const si = nav.findIndex(n => n[0] === "skills");
      if (si >= 0) {
        const [skNav] = nav.splice(si, 1);
        const after = nav.findIndex(n => n[0] === (projects.length ? "projects" : "exp"));
        nav.splice(after >= 0 ? after + 1 : nav.length, 0, skNav);
      }
    }
    return {
      role, lang, ui, name: d.name, contact: d.contact, photo: this.photo,
      nav, roles: d.roles, langs: d.langs, skillsAfterExp,
      title: d.title[role], sum: p(rc.sum || d.sum[role]), skills: rc.skills || d.skills[role],
      softSkills: (rc.softSkills || []).map(s => ({ title: p(s.title), desc: p(s.desc) })),
      projects,
      jobs: [
        { co: "Smollan Vietnam Joint Stock Company", date: ["Tháng 6/2025 – Tháng 8/2026","Jun 2025 – Aug 2026"][i],
          role: p(jr.smollan || ["Chuyên viên Business Intelligence (Dự án: Samsung)","Business Intelligence Specialist (Project: Samsung)"]),
          visual: this.visual("smollan", i, role) },
        { co: "EZCON Technology Solutions Co., Ltd.", date: ["Tháng 3/2024 – Tháng 9/2024","Mar 2024 – Sep 2024"][i],
          role: p(jr.ezcon || ["Thực tập sinh Business Analyst (Dự án: JW Coin – Ton Meme)","Intern Business Analyst (Project: JW Coin – Ton Meme)"]),
          visual: this.visual("ezcon", i, role) }
      ],
      edu: { school: "iSPACE College of Cybersecurity", major: ["Kỹ sư thực hành Lập trình máy tính","Practical Engineer in Computer Programming"][i], date: ["11/2021 – 05/2025","Nov 2021 – May 2025"][i],
             cert: "AWS Academy Cloud Foundations", certDate: ["Tháng 1/2024","January 2024"][i], certUrl: rc.certUrl || "" },
      languages: (rc.languages || []).map(l => ({ name: p(l.name), level: p(l.level) }))
    };
  }
};
