# CV Online -- Huỳnh Thanh Thuận

## 1. Mục đích dự án

Website CV cá nhân hỗ trợ hiển thị hồ sơ theo hai định hướng: - Business
Analyst (BA) - Manual Tester

Website hỗ trợ hai ngôn ngữ Tiếng Việt và English. Cấu hình có thể khóa
website vào một vị trí cụ thể để triển khai các phiên bản CV riêng.

## 2. Cấu trúc dự án

``` text
index.html
css/
  style.css
js/
  config.js       # Cấu hình khóa vị trí theo nhánh
  model.js        # Dữ liệu CV, trạng thái và view-model
  view.js         # Render giao diện và bắt sự kiện
  controller.js   # Kết nối Model-View, URL hash và scroll-spy
  main.js         # Khởi động ứng dụng
assets/
  photo.jpg       # Ảnh chân dung
README.md
```

## 3. Kiến trúc và trách nhiệm từng file

Dự án sử dụng cách tổ chức MVC đơn giản:

  -----------------------------------------------------------------------
  File                    Trách nhiệm             Khi nào cần đọc/sửa
  ----------------------- ----------------------- -----------------------
  `index.html`            Khai báo khung HTML,    Khi thay đổi cấu trúc
                          nạp CSS và JavaScript   trang hoặc thứ tự nạp
                          theo đúng thứ tự        file

  `css/style.css`         Màu sắc, bố cục,        Khi thay đổi giao diện
                          responsive, dark mode   
                          và kiểu hiển thị        

  `js/config.js`          Cấu hình `lockRole`     Khi khóa/mở lựa chọn vị
                                                  trí

  `js/model.js`           Dữ liệu CV song ngữ,    Khi thay đổi nội dung
                          state và hàm tạo        CV, dữ liệu hoặc trạng
                          view-model              thái

  `js/view.js`            Render DOM, tạo nút và  Khi thay đổi cấu trúc
                          xử lý sự kiện giao diện hiển thị hoặc cách bắt
                                                  sự kiện

  `js/controller.js`      Điều phối Model-View,   Khi thay đổi luồng hoạt
                          URL hash, scroll-spy và động hoặc đồng bộ trạng
                          điều hướng              thái

  `js/main.js`            Gọi khởi tạo ứng dụng   Chỉ sửa khi thay đổi
                                                  cách khởi động
  -----------------------------------------------------------------------

Không chuyển trách nhiệm của file này sang file khác nếu yêu cầu không
cần thay đổi kiến trúc.

## 4. Các tính năng hiện có -- phải bảo toàn

Đây là danh sách tính năng nền cần được giữ nguyên trong mọi lần chỉnh
sửa, trừ khi người dùng yêu cầu thay đổi cụ thể.

1.  **Chuyển đổi vị trí:** Cho phép chuyển giữa Business Analyst và
    Manual Tester khi `lockRole` bằng `null`.
2.  **Chuyển đổi ngôn ngữ:** Cho phép chuyển giữa Tiếng Việt và English.
3.  **Khóa vị trí theo cấu hình:** Có thể triển khai bản BA hoặc Tester
    riêng bằng `config.js`.
4.  **Đồng bộ URL hash:** Trạng thái vị trí/ngôn ngữ được thể hiện trên
    URL; khi tải lại hoặc thay đổi hash, ứng dụng cập nhật trạng thái
    tương ứng.
5.  **Điều hướng theo section:** Các mục Trang chủ, Tóm tắt, Kỹ năng,
    Kinh nghiệm, Học vấn và Liên hệ dẫn đến đúng section.
6.  **Scroll-spy:** Mục điều hướng được highlight theo section đang xem;
    thanh điều hướng có hiệu ứng khi cuộn.
7.  **Responsive:** Bố cục tự điều chỉnh trên màn hình nhỏ.
8.  **Dark mode:** Hỗ trợ chế độ tối theo thiết lập hệ thống và cấu hình
    `data-theme`.
9.  **Thông tin liên hệ:** Email và số điện thoại có liên kết `mailto:`
    và `tel:`.
10. **Ảnh chân dung:** Dùng `assets/photo.jpg`; giao diện có phương án
    hiển thị chữ viết tắt nếu không có ảnh.
11. **In CV:** Ẩn thanh điều hướng khi in.

Không được xóa, làm hỏng hoặc âm thầm thay đổi hành vi của các tính năng
trên khi thực hiện yêu cầu khác.

## 5. Cấu hình các phiên bản CV

Chỉ thay đổi `lockRole` trong `js/config.js`:

  -----------------------------------------------------------------------
  Phiên bản               Cấu hình                Kết quả
  ----------------------- ----------------------- -----------------------
  Main                    `lockRole: null`        Hiện nút chuyển BA /
                                                  Manual Tester

  BA                      `lockRole: "ba"`        Chỉ hiển thị CV
                                                  Business Analyst, ẩn
                                                  nút chuyển vị trí

  Tester                  `lockRole: "tester"`    Chỉ hiển thị CV Manual
                                                  Tester, ẩn nút chuyển
                                                  vị trí
  -----------------------------------------------------------------------

Ví dụ:

``` js
const CONFIG = { lockRole: null };
```

Không sửa các file khác chỉ để khóa vị trí nếu thay đổi trong
`config.js` đã đáp ứng yêu cầu.

## 6. Quy tắc làm việc dành cho Claude -- bắt buộc

### 6.1. Trước khi chỉnh sửa

1.  Đọc README này trước để nắm kiến trúc, tính năng nền và quy tắc dự
    án.
2.  Đọc yêu cầu mới nhất của người dùng và xác định chính xác phạm vi
    thay đổi.
3.  Chỉ mở những file cần thiết cho yêu cầu hiện tại. Không đọc toàn bộ
    project theo thói quen.
4.  Dựa vào bảng trách nhiệm file ở mục 3 để chọn file cần đọc.
5.  Nếu thay đổi có thể ảnh hưởng đến file khác, chỉ đọc thêm file có
    liên quan trực tiếp để kiểm tra luồng phụ thuộc.
6.  Nếu yêu cầu chưa rõ hoặc có nguy cơ làm thay đổi tính năng đã chốt,
    hỏi người dùng trước khi thực hiện.

### 6.2. Trong khi chỉnh sửa

1.  Giữ nguyên tất cả tính năng hiện có, trừ phần người dùng yêu cầu
    thay đổi rõ ràng.
2.  Chỉ sửa số lượng file tối thiểu cần thiết.
3.  Không tự ý đổi kiến trúc MVC, tên file, cấu trúc thư mục, giao diện,
    nội dung CV hoặc hành vi hiện tại.
4.  Không tự ý thêm thư viện, framework, dependency, API hoặc dịch vụ
    bên ngoài.
5.  Không viết lại toàn bộ file nếu chỉ cần sửa một phần nhỏ.
6.  Không xóa code hoặc tính năng chỉ vì cho rằng không cần thiết khi
    chưa được người dùng đồng ý.
7.  Giữ tương thích với cách chạy website hiện tại: HTML, CSS và
    JavaScript phía trình duyệt.
8.  Nếu phát hiện lỗi có sẵn ngoài phạm vi yêu cầu, báo cho người dùng;
    không tự ý mở rộng phạm vi sửa chữa.

### 6.3. Kiểm thử trước khi bàn giao

**Luôn kiểm thử sau khi chỉnh sửa và trước khi gửi bản final. Không được
bỏ qua bước này.**

Thực hiện các bước phù hợp với phạm vi thay đổi:

1.  Kiểm tra cú pháp JavaScript bằng `node --check` đối với từng file JS
    đã sửa.

2.  Kiểm tra HTML/CSS nếu có chỉnh sửa các file tương ứng.

3.  Chạy website bằng cách mở `index.html` hoặc dùng:

    ``` bash
    python -m http.server 8000
    ```

    Sau đó truy cập `http://localhost:8000`.

4.  Kiểm tra tính năng vừa thay đổi.

5.  Kiểm tra hồi quy các tính năng nền có liên quan, đặc biệt:

    -   Chuyển BA / Tester.
    -   Chuyển VI / EN.
    -   Khóa vị trí bằng `lockRole`.
    -   URL hash và tải lại trang.
    -   Điều hướng, scroll-spy.
    -   Responsive và dark mode nếu có thay đổi giao diện.
    -   Email, số điện thoại và ảnh nếu có thay đổi phần thông tin cá
        nhân.

6.  Mở Console của trình duyệt để kiểm tra lỗi JavaScript và lỗi tải tài
    nguyên.

7.  Chỉ bàn giao khi các kiểm tra phù hợp đã đạt. Nếu có kiểm tra không
    thể thực hiện, phải nói rõ; không được tuyên bố đã test thành công
    khi chưa chạy test.

**Lưu ý:** Trong source hiện được cung cấp chưa có bộ test tự động hoặc
cấu hình test riêng. Không được giả định rằng dự án có sẵn test suite.
Nếu cần kiểm thử tự động, hãy đề xuất hoặc tạo test phù hợp và xin phép
trước nếu việc đó làm phát sinh file/cấu trúc mới.

### 6.4. Báo cáo khi bàn giao

Mỗi lần hoàn thành, Claude phải báo cáo ngắn gọn:

-   Những file đã thay đổi.
-   Nội dung thay đổi trong từng file.
-   Những tính năng cũ được giữ nguyên.
-   Các bước kiểm thử đã thực hiện và kết quả thực tế.
-   Những phần chưa thể kiểm thử hoặc còn rủi ro (nếu có).

Không gửi bản final nếu chưa kiểm tra lại thay đổi và chưa báo cáo trung
thực kết quả kiểm thử.

## 7. Chạy website

Có thể mở trực tiếp `index.html` trên trình duyệt.

Hoặc chạy local server:

``` bash
python -m http.server 8000
```

Truy cập:

``` text
http://localhost:8000
```

## 8. Git workflow

### Khởi tạo repository

``` bash
git init
git add .
git commit -m "CV online"
git branch -M main
git remote add origin <URL-repo>
git push -u origin main
```

### Tạo nhánh BA

``` bash
git checkout -b ba
```

Đổi `lockRole` thành `"ba"` trong `js/config.js`, sau đó:

``` bash
git add .
git commit -m "Lock role: BA"
git push -u origin ba
```

### Tạo nhánh Tester

``` bash
git checkout main
git checkout -b tester
```

Đổi `lockRole` thành `"tester"` trong `js/config.js`, sau đó:

``` bash
git add .
git commit -m "Lock role: Tester"
git push -u origin tester
```

### Đồng bộ cập nhật chung từ main

Khi có thay đổi chung đã hoàn thành trên `main`, đồng bộ sang hai nhánh:

``` bash
git checkout ba
git merge main
git push

git checkout tester
git merge main
git push
```

Lưu ý: kiểm tra `js/config.js` sau khi merge để bảo đảm mỗi nhánh vẫn
giữ đúng `lockRole` của mình.

## 9. Deploy bằng Vercel

Có thể kết nối repository Git với Vercel và triển khai từng branch.

Nếu muốn hai phiên bản BA và Tester có project/domain riêng, tạo hai
project Vercel cùng kết nối repository và chọn Production Branch tương
ứng: - Project BA: `ba` - Project Tester: `tester`

Kiểm tra cấu hình branch trước khi deploy để tránh triển khai nhầm phiên
bản.

------------------------------------------------------------------------

## 10. Nguyên tắc ưu tiên cao nhất

**Yêu cầu mới của người dùng quyết định phần cần thay đổi; các tính năng
đã có mặc định phải được bảo toàn. Tuyệt đối không để thay đổi mới làm
hỏng tính năng cũ. Claude phải đánh giá ảnh hưởng, kiểm thử hồi quy,
kiểm tra diff, chỉ sửa tối thiểu và báo cáo đúng những gì đã thực sự
kiểm thử trước khi bàn giao.**


## 11. Quy tắc chống hồi quy – không làm hỏng tính năng cũ

**Mọi thay đổi mới phải bảo toàn các tính năng đang hoạt động. Không được chấp nhận việc tính năng mới chạy được nhưng làm hỏng tính năng cũ.**

Trước và sau mỗi lần chỉnh sửa, Claude phải:

1. **Xác định phạm vi ảnh hưởng:** Nêu rõ tính năng mới tác động đến file, hàm, state, sự kiện hoặc luồng xử lý nào.
2. **Kiểm tra phụ thuộc:** Đọc các phần code liên quan trực tiếp để hiểu tính năng cũ đang hoạt động như thế nào trước khi sửa.
3. **Giữ tương thích ngược:** Ưu tiên bổ sung hoặc mở rộng thay vì viết lại. Không đổi tên, xóa, thay đổi đầu vào/đầu ra hoặc hành vi hiện có nếu không được người dùng yêu cầu.
4. **Kiểm thử hồi quy:** Sau khi thêm/sửa tính năng, kiểm tra lại cả tính năng mới và các tính năng cũ có liên quan. Với thay đổi có ảnh hưởng rộng, kiểm tra toàn bộ danh sách tính năng nền ở mục 4.
5. **So sánh trước và sau:** Kiểm tra diff để phát hiện thay đổi ngoài phạm vi, code bị xóa ngoài ý muốn hoặc cấu hình bị ghi đè.
6. **Không che giấu lỗi:** Nếu test thất bại, phải sửa và chạy lại. Nếu không thể sửa hoặc không thể kiểm thử, báo rõ và không tuyên bố bản thay đổi đã an toàn.
7. **Không tự ý đánh đổi:** Không hy sinh tính năng cũ để làm tính năng mới hoạt động. Nếu hai yêu cầu xung đột, dừng lại và hỏi người dùng chọn phương án.

Chỉ bàn giao khi tính năng mới hoạt động và các kiểm thử hồi quy phù hợp đều đạt. Nếu chưa có bộ test tự động, phải thực hiện kiểm tra thủ công phù hợp và ghi rõ phạm vi đã kiểm tra.

