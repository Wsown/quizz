# MathQuiz — Web Trắc Nghiệm Ôn Tập Công Thức Toán Học

Trang web tĩnh giúp học sinh ôn tập và ghi nhớ công thức Toán học nhanh chóng, giao diện dịu mắt (Sáng/Tối), hiển thị công thức LaTeX sắc nét bằng **KaTeX**, có hiệu ứng chuỗi đúng 🔥, pháo giấy, âm thanh nhẹ và meme cổ vũ.

- **Chạy ngay trên máy cá nhân:** Click đúp trực tiếp vào file `index.html` (không cần cài phần mềm, không bị lỗi CORS).
- **Triển khai miễn phí:** Đẩy thẳng lên **GitHub Pages** để lấy link gửi học sinh làm bài trên điện thoại hoặc máy tính.

---

## Cấu trúc thư mục

```text
math-quiz-web/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js            # Logic chính của game, UI, âm thanh, confetti
│   ├── questions.js      # 👈 Kho câu hỏi & công thức (tự thêm/sửa tại đây)
│   └── memes.js          # 👈 Kho meme đúng/sai (tự thêm/sửa tại đây)
├── assets/
│   └── memes/
│       ├── correct/      # 👈 Thả ảnh/GIF meme trả lời ĐÚNG vào đây
│       └── wrong/        # 👈 Thả ảnh/GIF meme trả lời SAI vào đây
└── README.md
```

---

## 1. Cách thêm công thức mới bằng LaTeX

Mở file `js/questions.js` bằng Notepad, VS Code hoặc bất kỳ trình soạn thảo văn bản nào, sau đó copy một khối câu hỏi mẫu và dán vào cuối danh sách `window.MATH_QUESTIONS`:

```javascript
{
  id: 16,
  topic: "Giải tích", // Web sẽ TỰ ĐỘNG tạo nút lọc theo tên chuyên đề này
  question: "Nguyên hàm của hàm số $f(x) = \\cos x$ là:",
  options: [
    "$\\sin x + C$",
    "$-\\sin x + C$",
    "$\\cos x + C$",
    "$-\\cos x + C$"
  ],
  correctIndex: 0, // Đếm từ 0: 0=A, 1=B, 2=C, 3=D
  explanation: "Công thức chuẩn: $$\\int \\cos x \\, dx = \\sin x + C$$ Mẹo nhớ: Đạo hàm của $\\sin x$ ra $\\cos x$ nên nguyên hàm ngược lại."
},
```

### Quy tắc viết công thức LaTeX trong file `.js`
- **Công thức nằm cùng dòng với chữ:** bọc trong `$ ... $` (ví dụ: `$a^2 + b^2 = c^2$`).
- **Công thức hiển thị to, căn giữa riêng 1 dòng:** bọc trong `$$ ... $$` (ví dụ: `$$\\Delta = b^2 - 4ac$$`).
- **QUAN TRỌNG — Nhân đôi dấu gạch chéo ngược (`\\`):** Vì chuỗi nằm trong dấu ngoặc kép của JavaScript nên mọi lệnh LaTeX bắt đầu bằng `\` phải gõ thành `\\`:
  - Phân số: `\\frac{a}{b}`
  - Căn bậc hai: `\\sqrt{x}`
  - Tích phân: `\\int`, vô cực: `\\infty`, khác: `\\neq`, số pi: `\\pi`
  - Lũy thừa / chỉ số dưới: `x^2`, `x^{n+1}`, `x_1`, `\\log_a x`

---

## 2. Cách thêm ảnh / GIF meme mới

### Cách A: Dùng ảnh có sẵn trên máy (khuyên dùng)
1. Tải ảnh hoặc GIF meme (`.jpg`, `.png`, `.webp`, `.gif`) về máy.
2. Copy ảnh vào đúng thư mục:
   - Meme khi trả lời **ĐÚNG** → thả vào `assets/memes/correct/` (ví dụ: `assets/memes/correct/meo_cuoi.gif`).
   - Meme khi trả lời **SAI** → thả vào `assets/memes/wrong/` (ví dụ: `assets/memes/wrong/meo_ngo_ngac.jpg`).
3. Mở file `js/memes.js` và khai báo thêm vào mảng `correct` hoặc `wrong`:

```javascript
{
  image: "assets/memes/correct/meo_cuoi.gif",
  caption: "Đỉnh quá bạn ơi! Công thức này nằm gọn trong lòng bàn tay."
},
```

### Cách B: Dán trực tiếp link ảnh / GIF online
Bạn có thể dán thẳng đường dẫn `https://...` vào trường `image`:

```javascript
{
  image: "https://example.com/meme-vui.gif",
  caption: "Chuẩn không cần chỉnh!"
},
```

> **Mẹo:** Nếu đường dẫn ảnh trong `assets/memes/` chưa có file thật, trang web sẽ **tự động hiển thị thẻ Meme SVG dự phòng** để không bị lỗi vỡ ảnh. Khi bạn thả file ảnh thật đúng tên vào thư mục, ảnh thật sẽ tự hiện ra ngay.

---

## 3. Cách đẩy lên GitHub và bật GitHub Pages

1. Đăng nhập vào [GitHub](https://github.com) và nhấn nút **New** để tạo một repository mới (ví dụ tên là `math-quiz`, để chế độ **Public**).
2. Tải toàn bộ các file và thư mục **bên trong** `math-quiz-web/` lên repository đó (đảm bảo file `index.html` nằm ngay ở thư mục gốc của repo):
   - **Cách nhanh (không cần lệnh Git):** Mở repo vừa tạo → bấm **uploading an existing file** → kéo thả toàn bộ `index.html`, `README.md`, thư mục `css/`, `js/`, `assets/` vào → bấm **Commit changes**.
   - **Hoặc dùng Git trên máy:**
     ```bash
     cd math-quiz-web
     git init
     git add .
     git commit -m "Initial math quiz web"
     git branch -M main
     git remote add origin https://github.com/<ten-tai-khoan>/math-quiz.git
     git push -u origin main
     ```
3. Bật **GitHub Pages**:
   - Vào tab **Settings** của repository.
   - Ở menu bên trái, chọn **Pages**.
   - Trong mục **Build and deployment → Source**, chọn **Deploy from a branch**.
   - Ở mục **Branch**, chọn `main` và thư mục `/ (root)` → bấm **Save**.
4. Chờ khoảng 1–2 phút rồi tải lại trang **Settings > Pages**, bạn sẽ thấy đường dẫn trang web có dạng:
   ```text
   https://<ten-tai-khoan>.github.io/math-quiz/
   ```
   Copy link này gửi cho học sinh là có thể vào ôn tập ngay trên mọi thiết bị!
