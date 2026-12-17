/**
 * ============================================================================
 * KHO CÂU HỎI & CÔNG THỨC TOÁN HỌC (questions.js)
 * ============================================================================
 *
 * HƯỚNG DẪN THÊM CÂU HỎI MỚI:
 * 1. Copy một khối { ... }, ở bên dưới và dán vào cuối danh sách (trước dấu `];`).
 * 2. Tăng số `id` lên (hoặc đặt số bất kỳ không trùng nhau).
 * 3. Điền tên chuyên đề vào `topic` (web sẽ tự động tạo bộ lọc theo tên này).
 * 4. Viết công thức Toán học bằng cú pháp LaTeX:
 *    - Công thức cùng dòng: bọc trong 1 dấu đô la, ví dụ: "$a^2 + b^2 = c^2$"
 *    - Công thức đứng riêng 1 dòng (to, căn giữa): bọc trong 2 dấu đô la, ví dụ: "$$\\int x^n dx = \\frac{x^{n+1}}{n+1} + C$$"
 *
 * LƯU Ý CỰC KỲ QUAN TRỌNG VỚI DẤU GẠCH CHÉO NGƯỢC (\):
 * Trong chuỗi JavaScript ("..."), mọi dấu gạch chéo ngược của LaTeX PHẢI VIẾT HAI LẦN (\\).
 * Ví dụ:
 *   - Muốn viết \frac{a}{b}  -->  viết "\\frac{a}{b}"
 *   - Muốn viết \Delta       -->  viết "\\Delta"
 *   - Muốn viết \sqrt{x}     -->  viết "\\sqrt{x}"
 *   - Muốn viết \neq         -->  viết "\\neq"
 *   - Muốn viết \pi          -->  viết "\\pi"
 *
 * 5. `correctIndex`: Vị trí của đáp án đúng trong mảng `options` (ĐẾM TỪ 0):
 *    - 0 = Đáp án thứ 1 (A)
 *    - 1 = Đáp án thứ 2 (B)
 *    - 2 = Đáp án thứ 3 (C)
 *    - 3 = Đáp án thứ 4 (D)
 * ============================================================================
 */

window.MATH_QUESTIONS = [
  // ==================== CHỦ ĐỀ: ĐẠI SỐ ====================
  {
    id: 1,
    topic: "Đại số",
    question: "Công thức tính biệt thức $\\Delta$ của phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\neq 0$) là gì?",
    options: [
      "$\\Delta = b^2 - 4ac$",
      "$\\Delta = b^2 + 4ac$",
      "$\\Delta = b - 4ac$",
      "$\\Delta = 4b^2 - ac$"
    ],
    correctIndex: 0, // Đáp án đúng là vị trí 0 (đáp án đầu tiên)
    explanation: "Biệt thức chuẩn: $$\\Delta = b^2 - 4ac$$ Mẹo nhớ: Bình phương hệ số $b$ trừ đi 4 lần tích $a$ và $c$."
  },
  {
    id: 2,
    topic: "Đại số",
    question: "Theo định lý Vi-ét, nếu $x_1, x_2$ là hai nghiệm của phương trình $ax^2 + bx + c = 0$ ($a \\neq 0$) thì tổng và tích hai nghiệm là:",
    options: [
      "$x_1 + x_2 = \\frac{b}{a}$ và $x_1 x_2 = \\frac{c}{a}$",
      "$x_1 + x_2 = -\\frac{b}{a}$ và $x_1 x_2 = \\frac{c}{a}$",
      "$x_1 + x_2 = -\\frac{b}{a}$ và $x_1 x_2 = -\\frac{c}{a}$",
      "$x_1 + x_2 = \\frac{c}{a}$ và $x_1 x_2 = -\\frac{b}{a}$"
    ],
    correctIndex: 1,
    explanation: "Hệ thức Vi-ét: $$x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 \\cdot x_2 = \\frac{c}{a}$$ Mẹo nhớ: Tổng mang dấu âm ($-b/a$), Tích mang dấu dương ($c/a$)."
  },
  {
    id: 3,
    topic: "Đại số",
    question: "Hằng đẳng thức đáng nhớ nào sau đây biểu diễn đúng hiệu hai lập phương $a^3 - b^3$?",
    options: [
      "$(a - b)(a^2 - ab + b^2)$",
      "$(a + b)(a^2 - ab + b^2)$",
      "$(a - b)(a^2 + ab + b^2)$",
      "$(a - b)(a^2 + 2ab + b^2)$"
    ],
    correctIndex: 2,
    explanation: "Hiệu hai lập phương: $$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$ Mẹo nhớ: Ngoặc đầu giữ nguyên dấu $(-)$, ngoặc sau toàn dấu $(+)$ và KHÔNG có số 2 ở $ab$."
  },
  {
    id: 4,
    topic: "Đại số",
    question: "Với $a > 0, a \\neq 1$ và $x, y > 0$, công thức logarit của một tích $\\log_a(x \\cdot y)$ bằng:",
    options: [
      "$\\log_a x \\cdot \\log_a y$",
      "$\\log_a x - \\log_a y$",
      "$\\log_a x + \\log_a y$",
      "$\\frac{\\log_a x}{\\log_a y}$"
    ],
    correctIndex: 2,
    explanation: "Logarit của một tích bằng tổng các logarit: $$\\log_a(x \\cdot y) = \\log_a x + \\log_a y$$ Mẹo nhớ: Nhân trong logarit biến thành Cộng ngoài logarit."
  },

  // ==================== CHỦ ĐỀ: HÌNH HỌC ====================
  {
    id: 5,
    topic: "Hình học",
    question: "Trong tam giác vuông có hai cạnh góc vuông $a, b$ và cạnh huyền $c$, định lý Py-ta-go phát biểu là:",
    options: [
      "$a^2 + b^2 = c^2$",
      "$a^2 - b^2 = c^2$",
      "$a + b = c$",
      "$a^2 + c^2 = b^2$"
    ],
    correctIndex: 0,
    explanation: "Định lý Py-ta-go: $$a^2 + b^2 = c^2$$ Tổng bình phương hai cạnh góc vuông luôn bằng bình phương cạnh huyền."
  },
  {
    id: 6,
    topic: "Hình học",
    question: "Công thức tính diện tích toàn phần của hình cầu có bán kính $R$ là gì?",
    options: [
      "$S = \\pi R^2$",
      "$S = 2\\pi R^2$",
      "$S = 4\\pi R^2$",
      "$S = \\frac{4}{3}\\pi R^3$"
    ],
    correctIndex: 2,
    explanation: "Diện tích mặt cầu: $$S = 4\\pi R^2$$ Mẹo nhớ: Đừng nhầm với thể tích khối cầu $V = \\frac{4}{3}\\pi R^3$ (diện tích luôn là $R^2$)."
  },
  {
    id: 7,
    topic: "Hình học",
    question: "Công thức tính thể tích khối nón có bán kính đáy $r$ và chiều cao $h$ là:",
    options: [
      "$V = \\pi r^2 h$",
      "$V = \\frac{1}{3}\\pi r^2 h$",
      "$V = \\frac{1}{2}\\pi r^2 h$",
      "$V = \\frac{4}{3}\\pi r^2 h$"
    ],
    correctIndex: 1,
    explanation: "Thể tích khối nón: $$V = \\frac{1}{3}\\pi r^2 h$$ Mẹo nhớ: Hình có đỉnh nhọn (chóp, nón) luôn có hệ số $\\frac{1}{3}$ nhân diện tích đáy và chiều cao."
  },
  {
    id: 8,
    topic: "Hình học",
    question: "Trong tam giác $ABC$ có cạnh $a, b, c$ và góc $A$ đối diện cạnh $a$, định lý Côsin viết đúng là:",
    options: [
      "$a^2 = b^2 + c^2 + 2bc\\cos A$",
      "$a^2 = b^2 + c^2 - bc\\cos A$",
      "$a^2 = b^2 + c^2 - 2bc\\cos A$",
      "$a^2 = b^2 - c^2 - 2bc\\cos A$"
    ],
    correctIndex: 2,
    explanation: "Định lý Côsin: $$a^2 = b^2 + c^2 - 2bc\\cos A$$ Mẹo nhớ: Giống Py-ta-go nhưng trừ thêm $2bc\\cos A$. Khi $A = 90^\\circ$ thì $\\cos 90^\\circ = 0$, quay về đúng Py-ta-go!"
  },

  // ==================== CHỦ ĐỀ: LƯỢNG GIÁC ====================
  {
    id: 9,
    topic: "Lượng giác",
    question: "Công thức nhân đôi của $\\sin 2x$ là:",
    options: [
      "$\\sin 2x = 2\\sin x$",
      "$\\sin 2x = \\sin^2 x - \\cos^2 x$",
      "$\\sin 2x = 2\\sin x \\cos x$",
      "$\\sin 2x = 2\\cos^2 x - 1$"
    ],
    correctIndex: 2,
    explanation: "Công thức nhân đôi của sin: $$\\sin 2x = 2\\sin x \\cos x$$ Mẹo nhớ: \"Sin 2x bằng 2 lần sin x cos x\" — cực hay dùng để rút gọn biểu thức!"
  },
  {
    id: 10,
    topic: "Lượng giác",
    question: "Hệ thức lượng giác cơ bản nào sau đây luôn đúng với mọi góc $\\alpha$?",
    options: [
      "$\\sin^2\\alpha - \\cos^2\\alpha = 1$",
      "$\\sin^2\\alpha + \\cos^2\\alpha = 1$",
      "$\\sin\\alpha + \\cos\\alpha = 1$",
      "$\\tan\\alpha + \\cot\\alpha = 1$"
    ],
    correctIndex: 1,
    explanation: "Hệ thức cơ bản nhất của lượng giác: $$\\sin^2\\alpha + \\cos^2\\alpha = 1$$ Bắt nguồn trực tiếp từ định lý Py-ta-go trên đường tròn đơn vị bán kính $R = 1$."
  },
  {
    id: 11,
    topic: "Lượng giác",
    question: "Công thức cộng $\\cos(a - b)$ bằng biểu thức nào sau đây?",
    options: [
      "$\\cos a \\cos b - \\sin a \\sin b$",
      "$\\cos a \\cos b + \\sin a \\sin b$",
      "$\\sin a \\cos b - \\cos a \\sin b$",
      "$\\sin a \\cos b + \\cos a \\sin b$"
    ],
    correctIndex: 1,
    explanation: "Công thức cộng cos: $$\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b$$ Mẹo thơ: \"Cos thì cos cos sin sin, dấu trừ đổi thành dấu cộng\"."
  },

  // ==================== CHỦ ĐỀ: GIẢI TÍCH ====================
  {
    id: 12,
    topic: "Giải tích",
    question: "Đạo hàm của hàm số lũy thừa $y = x^n$ ($n \\in \\mathbb{R}$) là:",
    options: [
      "$y' = n \\cdot x^{n-1}$",
      "$y' = n \\cdot x^{n+1}$",
      "$y' = (n-1) \\cdot x^n$",
      "$y' = \\frac{x^{n+1}}{n+1}$"
    ],
    correctIndex: 0,
    explanation: "Đạo hàm hàm lũy thừa: $$(x^n)' = n \\cdot x^{n-1}$$ Mẹo nhớ: Kéo số mũ $n$ xuống phía trước, rồi giảm bậc của $x$ đi 1 đơn vị."
  },
  {
    id: 13,
    topic: "Giải tích",
    question: "Nguyên hàm $\\int x^n \\, dx$ (với $n \\neq -1$) bằng:",
    options: [
      "$n \\cdot x^{n-1} + C$",
      "$\\frac{x^{n+1}}{n} + C$",
      "$\\frac{x^{n+1}}{n+1} + C$",
      "$\\ln|x| + C$"
    ],
    correctIndex: 2,
    explanation: "Công thức nguyên hàm cơ bản: $$\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)$$ Mẹo nhớ: Ngược với đạo hàm — tăng mũ lên 1 rồi chia cho chính số mũ mới, đừng quên $+C$!"
  },
  {
    id: 14,
    topic: "Giải tích",
    question: "Đạo hàm của hàm số $y = \\ln x$ (với $x > 0$) là:",
    options: [
      "$y' = e^x$",
      "$y' = \\frac{1}{x}$",
      "$y' = -\\frac{1}{x^2}$",
      "$y' = \\frac{1}{x\\ln 10}$"
    ],
    correctIndex: 1,
    explanation: "Đạo hàm của logarit tự nhiên: $$(\\ln x)' = \\frac{1}{x} \\quad (x > 0)$$ Ngược lại, nguyên hàm của $\\frac{1}{x}$ là $\\ln|x| + C$."
  },
  {
    id: 15,
    topic: "Giải tích",
    question: "Đạo hàm của một thương $\\left(\\frac{u}{v}\\right)'$ (với $v \\neq 0$) là:",
    options: [
      "$\\frac{u'v + uv'}{v^2}$",
      "$\\frac{u'v - uv'}{v}$",
      "$\\frac{u'v - uv'}{v^2}$",
      "$\\frac{u'}{v'}$"
    ],
    correctIndex: 2,
    explanation: "Đạo hàm của thương: $$\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$ Mẹo nhớ: \"Tử phẩy nhân mẫu, trừ mẫu phẩy nhân tử, tất cả chia mẫu bình phương\"."
  }
];
