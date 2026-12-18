# MathQuiz Lớp 1–12 — Hệ Thống Ôn Tập Toán Học (Gia Sư & Học Sinh)

Trang web trắc nghiệm tĩnh hỗ trợ dạy và học Toán từ **Lớp 1 đến Lớp 12**, tích hợp sẵn ngân hàng **4.100 câu hỏi (mỗi bài đúng 100 câu hỏi để Gia sư thoải mái chọn lựa): Toán Lớp 7 (8 bài × 100 câu = 800 câu) & Toán Lớp 11 (33 bài × 100 câu = 3.300 câu — đầy đủ 9 Chương, Bài 1 đến Bài 33)** bám sát sách giáo khoa *Kết nối tri thức với cuộc sống* (Tập 1 & Tập 2), hiển thị công thức sắc nét bằng **KaTeX** và phản hồi **Meme vui nhộn** sau mỗi câu trả lời.

- **Chạy ngay trên máy cá nhân:** Click đúp trực tiếp file `index.html` (không cần cài phần mềm, không lỗi CORS).
- **Triển khai miễn phí:** Đẩy thẳng lên **GitHub Pages** để lấy link gửi cho học sinh làm bài trên điện thoại hoặc máy tính.

---

## 1. Phân quyền Gia sư & Học sinh

### 🎒 Dành cho Học sinh
- **Không cần mật khẩu** — chỉ cần nhập **Họ và tên** là vào làm bài ngay.
- Chọn **Lớp (Lớp 1 → Lớp 12)** và làm bài theo đúng cây cấu trúc:
  ```text
  Lớp (1 -> 12)
  ├── Chương 1, Chương 2, Chương 3...
  │     ├── + Quiz Bài 1
  │     ├── + Quiz Bài 2 ...
  │     └── + Tổng kết chương
  └── Quiz tổng hợp nhiều chương
  ```
- Sau mỗi câu trả lời sẽ hiện **Meme cổ vũ + Lời giải / Ghi nhớ công thức**.
- Học sinh **chỉ có quyền làm bài và xem kết quả** (không chỉnh sửa được câu hỏi hay số lượng câu hỏi).

### 👨‍🏫 Dành cho Gia sư
- **Đăng nhập Quản trị** ở khung bên phải màn hình chào mừng:
  - **Tên đăng nhập mặc định:** `giasu`
  - **Mật khẩu mặc định:** `123456`
  *(Có thể đổi tên đăng nhập và mật khẩu trong tab **Kết quả HS & Cài đặt** sau khi đăng nhập).*
- **Quyền hạn của Gia sư ngay trên giao diện web (không cần sửa code):**
  1. Quản lý mọi lớp từ **Lớp 1 đến Lớp 12**: thêm/đổi tên/xóa **Chương**, **Bài học**, và **Quiz tổng hợp nhiều chương**.
  2. **Đặt số lượng câu hỏi cho mỗi bài** (ví dụ: rút ngẫu nhiên `5`, `10`, `12` câu mỗi lượt làm hoặc `0 = Tất cả câu đã chọn`).
  3. **Tích chọn / bỏ chọn các câu hỏi phù hợp** từ Ngân hàng câu hỏi có sẵn cho từng bài.
  4. **Tự thêm hoặc sửa câu hỏi mới** với thanh công cụ chèn nhanh kí hiệu Toán LaTeX và **khung xem trước công thức trực tiếp (Live KaTeX Preview)**.

---

## 2. Cách Gia sư lưu đề mới và cập nhật lên GitHub Pages

- **Nếu học sinh làm bài ngay trên máy tính của Gia sư:** Mọi thay đổi của Gia sư đã được **lưu tự động** trên trình duyệt — học sinh vào làm sẽ thấy ngay đề mới.
- **Nếu muốn gửi link GitHub Pages cho học sinh làm từ xa trên điện thoại / máy khác:**
  1. Đăng nhập tài khoản **Gia sư** trên web, soạn câu hỏi và cấu hình số lượng câu cho các bài như ý muốn.
  2. Bấm nút **"⬇️ Tải file `questions.js`"** ở góc trên bên phải Bảng điều khiển Gia sư.
  3. Chép đè file `questions.js` vừa tải về vào thư mục `math-quiz-web/js/questions.js`, sau đó tải (commit/push) lên GitHub!

---

## 3. Cách chèn ảnh / GIF Meme sau mỗi câu trả lời

1. Thả file ảnh hoặc GIF (`.jpg`, `.png`, `.webp`, `.gif`) vào thư mục:
   - Khi trả lời **ĐÚNG**: `assets/memes/correct/`
   - Khi trả lời **SAI**: `assets/memes/wrong/`
2. Mở file `js/memes.js` và thêm đường dẫn ảnh (hoặc dán trực tiếp link ảnh/GIF online `https://...`):
   ```javascript
   {
     image: "assets/memes/correct/meme_khen_thuong.gif",
     caption: "Đỉnh nóc kịch trần! Công thức này không làm khó được em."
   },
   ```
*(Nếu chưa bỏ file ảnh vào thư mục `assets/memes/`, web sẽ tự động hiển thị thẻ Meme SVG dự phòng vui nhộn, không bao giờ bị vỡ ảnh).*

---

## 4. Cách đẩy lên GitHub Pages để lấy link gửi Học sinh

1. Tạo một repository **Public** mới trên [GitHub](https://github.com) (ví dụ: `toan-quiz`).
2. Tải toàn bộ các file và thư mục bên trong `math-quiz-web/` lên gốc của repository (`index.html`, `README.md`, `css/`, `js/`, `assets/`).
3. Vào **Settings → Pages**:
   - Mục **Source**: chọn **Deploy from a branch**.
   - Mục **Branch**: chọn `main` và `/ (root)` → nhấn **Save**.
4. Đợi 1–2 phút, truy cập link `https://<ten-github-cua-ban>.github.io/toan-quiz/` và gửi cho học sinh!
