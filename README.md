# Báo cáo Phân tích & Đánh giá Thiết kế UI/UX: `giangvien.tlu.edu.vn/HeThong`

Báo cáo tổng hợp từ quá trình khảo sát trực tiếp mã nguồn HTML/CSS, kiểm tra responsive trên 3 kích thước màn hình (`1280×800`, `768×1024`, `375×812`) tại `https://giangvien.tlu.edu.vn/HeThong` (và trang đăng nhập `/login.html`), kết hợp với các góp ý thực tế của Giảng viên trong nhóm `[ASC-TLU] HỖ TRỢ GIẢNG VIÊN`.

---

## 1. Xác thực các ý kiến bạn đã đưa ra

| Ý kiến của bạn | Kết quả kiểm chứng trên hệ thống thực tế |
|---|---|
| **1. Đăng nhập xong nên vào thẳng Dashboard Lịch giảng dạy & quản lý trực tiếp các Lớp đang dạy, không để màn hình trống / điều hướng nhiều mức** | **Chính xác 100%.** Mặc định `/HeThong` nạp `/HeThong/Dashboard` trong `<iframe>` nhưng chỉ hiển thị *"LỊCH CÔNG TÁC NGÀY ... — Ngày này chưa có lịch"* cùng 4 thẻ số `0` (`Hộp thư`, `Thông báo`, `Phiếu khảo sát`, `Chưa đề xuất dạy bù`) và vùng `#ViewThongKeGioGiangDashboard` trống. Không có lịch giảng dạy theo tuần/hôm nay hay danh sách lớp học phần đang phụ trách. |
| **2. Ghim chức năng chỉ là đường tắt tạm thời, không giải quyết gốc rễ điều hướng nhiều tầng** | **Chính xác 100%.** Toàn bộ 4 nhóm menu (`E-OFFICE`, `CÔNG TÁC GIẢNG DẠY`, `QUẢN LÝ SINH VIÊN`, `ĐỀ CƯƠNG HỌC PHẦN`) đều đóng mặc định khi mới vào. Để nhập điểm thường kỳ, giảng viên phải qua **4 tầng**: `CÔNG TÁC GIẢNG DẠY` → `Quản lý kết quả học tập` → `Quản lý KQHT theo LHP` → `Nhập điểm thường kỳ`, sau đó lại phải lọc Học kỳ / Lớp học phần bên trong `<iframe>`. |
| **3. Giao diện chưa xử lý responsive triệt để, phải cuộn hoặc bị cắt chữ** | **Chính xác 100%, thậm chí nghiêm trọng hơn trên Tablet & Mobile:** Sidebar cố định `235px` làm xuống dòng/cắt chữ tiếng Việt; trên Tablet `768px` sidebar đè lên nội dung; trên Mobile `375px` nút Đăng xuất bị ẩn hoàn toàn. |

---

## 2. Chi tiết 10 Nhược điểm Thiết kế & Kỹ thuật Phát hiện được

### A. Nhược điểm về Kiến trúc Thông tin & Trải nghiệm Người dùng (UX)

1. **Màn hình mặc định không theo vai trò (Role-blind Landing Page)**
   - Trang `/HeThong/Dashboard` dùng chung kiểu hành chính (Lịch công tác chung của trường) thay vì tối ưu cho tác vụ cốt lõi của Giảng viên: **Lịch giảng dạy hôm nay/tuần**, **Điểm danh**, **Nhập điểm các lớp học phần hiện tại**.
2. **Cây menu 3–4 tầng quá sâu & thiếu thanh tìm kiếm nhanh**
   - Thanh tìm kiếm `.input-search-menu-wp` tồn tại trong DOM nhưng bị ẩn (`display: none`). Người dùng mới buộc phải mở từng nhóm để tìm chức năng.
3. **Bọc toàn bộ chức năng trong `<iframe>` (`#box-iframe-screen`)**
   - Khi mở tab mới, URL trình duyệt vẫn đứng yên ở `/HeThong` (không chia sẻ/bookmark được link trực tiếp tới trang nhập điểm, nút Back của trình duyệt không hoạt động theo từng màn hình).

### B. Nhược điểm về CSS & Bố cục Sidebar (như ảnh chụp trong nhóm)

4. **Cấp 3 không thụt lề & thiếu đường nhánh cây (`padding-left: 43px !important`)**
   - `.sub-menu:before` chỉ vẽ 1 đường dọc tại `left: 22px` và đường nhánh ngang chỉ áp dụng cho cấp 2 (`> ul.sub-menu > li > a::after`).
   - Toàn bộ liên kết cấp 2 và cấp 3 (`.nav-sub-childmenu`) bị ép chung `padding-left: 43px !important`, khiến các mục lá như `Nhập điểm theo lịch thi` thẳng hàng dọc y hệt mục cha `Quản lý tổ chức thi học phần`, gây rối mắt khi phân biệt cấp bậc.
5. **Chiều rộng `235px` quá hẹp & chữ chạm mũi tên mở rộng**
   - Các nhãn tiếng Việt dài bị rớt 2 dòng (`Nhập điểm túi bài thi - thống nhất điểm`, `Đề xuất tạm ngưng lịch dạy`, `Thống kê thực giảng, coi thi`).
   - Mục `Quản lý KQHT theo LHP` chỉ có `padding-right: 25px` trong khi mũi tên `.according-menu::after` nằm ở `right: 15px`, khiến chữ `"LHP"` chạm sát vào mũi tên `v`.
6. **Nút ghim (`button.submit-pin-menu`) đè trực tiếp lên icon của mục menu**
   - Nút ghim dùng `position: absolute; top: 2px;` nhưng **không khai báo `right` hoặc `left`**, nên mặc định nằm ở `x=0` và đè lên icon bên trái của mục đã ghim (ví dụ `Lịch theo tiến độ`) với biểu tượng cấm đỏ nhỏ khó bấm.

### C. Nhược điểm về Responsive (`1280px` / `768px` / `375px` & `/login.html`)

7. **Tablet (`768×1024`): Sidebar đè lên 31% nội dung chính**
   - Ở breakpoint `768px–991px`, `.content-site` chuyển sang `left: 0; width: 768px` nhưng `.page-sidebar` (`235px`) vẫn hiển thị nổi phía trên (`z-index: 1`) và có `height: calc(100% - 50px)` bị tràn đáy màn hình, che khuất toàn bộ phần trái của bảng Lịch công tác.
8. **Mobile (`375×812`): Ẩn hoàn toàn menu Người dùng & Đăng xuất**
   - Quy tắc `@media (max-width: 480px)` đặt `display: none` cho `.page-header.navbar .top-menu .navbar-nav > li.dropdown:last-child`, làm biến mất `.dropdown-user` — khiến giảng viên dùng điện thoại **không thể Đăng xuất, Đổi mật khẩu hay Xóa cache**.
   - Đồng thời, phần header bị rớt thành 2 hàng (`108.48px`) hơi đè lên `.content-site` (`top: 100px`), và icon menu `☰` có độ tương phản rất thấp (xanh đậm trên nền `#0a558c`).
9. **Cắt chữ trong thẻ Dashboard & khoảng trắng khổng lồ trên Mobile**
   - Ở `1280×800`, thẻ `Chưa đề xuất dạy bù` bị cắt thành `"Chưa đề xuất dạy b"`. Ở `768×1024`, `.col-md-6` ép chiều rộng thẻ xuống còn `93px`, làm cắt cả `"Phiếu khảo sát"`.
   - `#calendar-widget` gán cứng `height: 598px` trong HTML/CSS, tạo ra khoảng trắng gần `500px` bên dưới dòng *"Ngày này chưa có lịch"* trên màn hình điện thoại.
10. **Trang đăng nhập `/login.html` vỡ hoàn toàn trên Mobile (`375×812`)**
    - `.wp_login` cố định `width: 750px` và `.wp_logo` cố định `width: 460px` không có media query thu gọn: trên mobile, logo bị cắt 2 bên còn **toàn bộ form nhập `Tên đăng nhập`, `Mật khẩu` và nút `ĐĂNG NHẬP` bị đẩy văng ra khỏi màn hình bên phải**.

---

## 3. Đề xuất Kiến trúc Giao diện Cải tiến (đã dựng mẫu ở Chế độ 3 trong bản Clone)

1. **Dashboard Giảng viên làm màn hình mặc định:**
   - Hiển thị ngay **Lịch giảng dạy hôm nay** + danh sách **Các lớp học phần đang phụ trách** kèm 3 nút thao tác 1-click (`Điểm danh QR`, `Nhập điểm TK`, `Danh sách SV`) và **Nhắc việc hạn nhập điểm**.
2. **Làm phẳng điều hướng (tối đa 2 cấp) + Tìm kiếm nhanh (`Ctrl+K`):**
   - Mở rộng sidebar lên `256px` (hoặc drawer trượt trên Tablet/Mobile), bỏ cây 3–4 tầng và bỏ nút ghim đè icon.
3. **Responsive chuẩn Mobile-first:**
   - Tablet (`≤991px`) và Mobile (`≤767px`) tự động ẩn sidebar thành drawer trượt khi bấm `☰`, giữ nguyên nút Tài khoản / Đăng xuất trên header, bỏ `height: 598px` cứng và thay `<iframe>` bằng route/view đáp ứng linh hoạt.

---

## 4. Đề xuất Hệ thống Màu sắc, Biểu tượng & Nhận diện Thương hiệu Mới (Logo Khiên TLU 1959)

So với hệ thống hiện tại đang dùng bảng màu `darkcerulean` (`#0a558c`) đơn điệu, font `Tahoma` cũ và bộ icon FontAwesome 4.7 thiếu đồng bộ, bộ nhận diện **Logo Khiên TLU mới** (*Đoàn kết • Hội nhập • Tiên phong • Lan tỏa*) mang lại ngôn ngữ thiết kế năng động và hiện đại hơn hẳn:

| Thành phần | Hiện trạng `/HeThong` | Đề xuất theo Logo Khiên TLU mới |
|---|---|---|
| **Màu chủ đạo (Primary)** | `#0a558c` phẳng, nặng nề | Gradient xanh Cobalt hiện đại (`#06255C` → `#0B3C8C` → `#135BC4`), kết hợp nền nội dung `#F4F7FC` sáng thoáng. |
| **Màu nhấn (Accent)** | Không có màu nhấn thương hiệu (chỉ dùng `#ff0000` thô cho badge/cấm) | Đỏ Crimson của logo (`#C81E2B`) làm dải nhấn `3px` dưới header, viền chỉ báo mục đang chọn (`active`), badge thông báo và trạng thái cần chú ý (*Sắp đến hạn nhập điểm*). |
| **Logo Header** | Ảnh PNG cắt vát chéo trắng (`.page-logo`) với logo tròn cũ | Logo Khiên TLU vector SVG sắc nét (nửa trái xanh Cobalt với vòm đập thủy lợi + mạch số, nửa phải đỏ Crimson với chữ `TLU` + sách mở `1959`). |
| **Hệ thống Biểu tượng** | Trộn lẫn FontAwesome 4.7, Simple Line Icons, ASCVN Icons cũ | Đồng bộ 1 bộ icon nét mảnh hiện đại (`stroke-width: 2px`, phong cách Lucide/Heroicons) cho toàn bộ sidebar, thẻ KPI và nút thao tác nhanh. |
| **Kiểu chữ (Typography)** | `Tahoma !important` | `system-ui` / `Inter` / `Segoe UI` rõ nét trên màn hình độ phân giải cao. |

