/**
 * ============================================================================
 * NGÂN HÀNG CÂU HỎI & CẤU TRÚC CHƯƠNG TRÌNH LỚP 1 -> LỚP 12 (questions.js)
 * ============================================================================
 *
 * HƯỚNG DẪN DÀNH CHO GIA SƯ:
 * - Bạn KHÔNG CẦN sửa code thủ công nếu không muốn: Hãy đăng nhập tài khoản
 *   Gia sư ngay trên trang web để:
 *     1. Thêm / sửa chương, bài học, đề tổng hợp nhiều chương cho Lớp 1 -> 12.
 *     2. Tích chọn câu hỏi từ ngân hàng hoặc tự thêm câu hỏi mới cho từng bài.
 *     3. Chỉnh số lượng câu hỏi cho mỗi bài tập.
 *     4. Bấm nút "Tải file questions.js" trên web rồi chép đè vào thư mục này
 *        để cập nhật lên GitHub Pages cho học sinh làm từ xa!
 *
 * TÀI KHOẢN GIA SƯ MẶC ĐỊNH:
 * - Tên đăng nhập: giasu
 * - Mật khẩu:      123456
 * (Có thể đổi mật khẩu ngay trong mục Cài đặt Gia sư trên web hoặc sửa bên dưới)
 * ============================================================================
 */

window.TUTOR_DEFAULT_AUTH = {
  username: "giasu",
  password: "123456"
};

(function () {
  // ==================== 1. NGÂN HÀNG CÂU HỎI LỚP 7 (40 CÂU) ====================
  // Bám sát SGK Toán 7 (Kết nối tri thức): Chương 1 (Số hữu tỉ), Chương 2 (Số thực), Chương 3 (Hình học)
  const grade7Questions = [
    // --- Chương 1 - Bài 1: Tập hợp các số hữu tỉ ---
    {
      id: "g7_c1_b1_q1",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b1",
      question: "Khẳng định nào sau đây là **đúng** về tập hợp số hữu tỉ $\\mathbb{Q}$?",
      options: [
        "$-5 \\notin \\mathbb{Q}$",
        "$\\dfrac{-3}{7} \\in \\mathbb{Q}$",
        "$1{,}5 \\in \\mathbb{Z}$",
        "$\\dfrac{2}{5} \\in \\mathbb{N}$"
      ],
      correctIndex: 1,
      explanation: "Số hữu tỉ là số viết được dưới dạng phân số $\\dfrac{a}{b}$ với $a, b \\in \\mathbb{Z}, b \\neq 0$. Vì $-3; 7 \\in \\mathbb{Z}$ và $7 \\neq 0$ nên $\\dfrac{-3}{7} \\in \\mathbb{Q}$."
    },
    {
      id: "g7_c1_b1_q2",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b1",
      question: "Số đối của số hữu tỉ $-\\dfrac{4}{9}$ là:",
      options: [
        "$-\\dfrac{9}{4}$",
        "$\\dfrac{9}{4}$",
        "$\\dfrac{4}{9}$",
        "$\\dfrac{-4}{9}$"
      ],
      correctIndex: 2,
      explanation: "Số đối của số hữu tỉ $a$ là $-a$. Do đó số đối của $-\\dfrac{4}{9}$ là $-\\left(-\\dfrac{4}{9}\\right) = \\dfrac{4}{9}$."
    },
    {
      id: "g7_c1_b1_q3",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b1",
      question: "So sánh hai số hữu tỉ $-\\dfrac{3}{4}$ và $-\\dfrac{5}{6}$, kết quả đúng là:",
      options: [
        "$-\\dfrac{3}{4} > -\\dfrac{5}{6}$",
        "$-\\dfrac{3}{4} < -\\dfrac{5}{6}$",
        "$-\\dfrac{3}{4} = -\\dfrac{5}{6}$",
        "Không so sánh được"
      ],
      correctIndex: 0,
      explanation: "Quy đồng mẫu dương $12$: $-\\dfrac{3}{4} = \\dfrac{-9}{12}$ và $-\\dfrac{5}{6} = \\dfrac{-10}{12}$. Vì $-9 > -10$ nên $-\\dfrac{3}{4} > -\\dfrac{5}{6}$."
    },
    {
      id: "g7_c1_b1_q4",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b1",
      question: "Hỗn số $2\\dfrac{1}{3}$ được viết dưới dạng phân số tối giản là:",
      options: [
        "$\\dfrac{5}{3}$",
        "$\\dfrac{7}{3}$",
        "$\\dfrac{6}{3}$",
        "$\\dfrac{3}{7}$"
      ],
      correctIndex: 1,
      explanation: "Quy tắc đổi hỗn số dương: $$2\\dfrac{1}{3} = \\dfrac{2 \\cdot 3 + 1}{3} = \\dfrac{7}{3}$$"
    },
    {
      id: "g7_c1_b1_q5",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b1",
      question: "Dãy các số hữu tỉ nào sau đây được sắp xếp theo thứ tự **tăng dần**?",
      options: [
        "$0;\\; -\\dfrac{2}{3};\\; -\\dfrac{5}{3};\\; \\dfrac{3}{4}$",
        "$-\\dfrac{2}{3};\\; -\\dfrac{5}{3};\\; 0;\\; \\dfrac{3}{4}$",
        "$-\\dfrac{5}{3};\\; -\\dfrac{2}{3};\\; 0;\\; \\dfrac{3}{4}$",
        "$\\dfrac{3}{4};\\; 0;\\; -\\dfrac{2}{3};\\; -\\dfrac{5}{3}$"
      ],
      correctIndex: 2,
      explanation: "Vì $-5 < -2$ nên $-\\dfrac{5}{3} < -\\dfrac{2}{3} < 0 < \\dfrac{3}{4}$."
    },

    // --- Chương 1 - Bài 2: Cộng, trừ, nhân, chia số hữu tỉ ---
    {
      id: "g7_c1_b2_q1",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b2",
      question: "Kết quả của phép tính $\\dfrac{-2}{7} + \\dfrac{5}{7}$ là:",
      options: [
        "$\\dfrac{3}{7}$",
        "$\\dfrac{-7}{7}$",
        "$1$",
        "$\\dfrac{-3}{7}$"
      ],
      correctIndex: 0,
      explanation: "Hai phân số cùng mẫu dương: $$\\dfrac{-2}{7} + \\dfrac{5}{7} = \\dfrac{-2 + 5}{7} = \\dfrac{3}{7}$$"
    },
    {
      id: "g7_c1_b2_q2",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b2",
      question: "Kết quả tối giản của phép nhân $\\dfrac{-3}{5} \\cdot \\dfrac{5}{6}$ là:",
      options: [
        "$\\dfrac{-15}{30}$",
        "$\\dfrac{-1}{2}$",
        "$\\dfrac{1}{2}$",
        "$\\dfrac{-9}{25}$"
      ],
      correctIndex: 1,
      explanation: "Rút gọn chéo thừa số $5$: $$\\dfrac{-3}{5} \\cdot \\dfrac{5}{6} = \\dfrac{-3}{6} = \\dfrac{-1}{2}$$"
    },
    {
      id: "g7_c1_b2_q3",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b2",
      question: "Kết quả của phép chia $\\dfrac{-12}{25} : \\left(-\\dfrac{9}{10}\\right)$ là:",
      options: [
        "$\\dfrac{-8}{15}$",
        "$\\dfrac{8}{15}$",
        "$\\dfrac{27}{50}$",
        "$\\dfrac{15}{8}$"
      ],
      correctIndex: 1,
      explanation: "Chia hai số âm được kết quả dương, nhân nghịch đảo: $$\\dfrac{-12}{25} \\cdot \\dfrac{-10}{9} = \\dfrac{4 \\cdot 2}{5 \\cdot 3} = \\dfrac{8}{15}$$"
    },
    {
      id: "g7_c1_b2_q4",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b2",
      question: "Tính hợp lí biểu thức $A = \\dfrac{4}{7} \\cdot \\dfrac{5}{11} + \\dfrac{4}{7} \\cdot \\dfrac{6}{11} + \\dfrac{3}{7}$ ta được:",
      options: [
        "$\\dfrac{4}{7}$",
        "$1$",
        "$\\dfrac{11}{7}$",
        "$0$"
      ],
      correctIndex: 1,
      explanation: "Đặt thừa số chung $\\dfrac{4}{7}$: $$A = \\dfrac{4}{7}\\left(\\dfrac{5}{11} + \\dfrac{6}{11}\\right) + \\dfrac{3}{7} = \\dfrac{4}{7} \\cdot 1 + \\dfrac{3}{7} = 1$$"
    },
    {
      id: "g7_c1_b2_q5",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b2",
      question: "Giá trị của biểu thức $\\dfrac{7}{8} + \\dfrac{1}{4} - \\dfrac{1}{2}$ bằng:",
      options: [
        "$\\dfrac{3}{8}$",
        "$\\dfrac{5}{8}$",
        "$\\dfrac{7}{8}$",
        "$\\dfrac{1}{8}$"
      ],
      correctIndex: 1,
      explanation: "Quy đồng mẫu chung $8$: $$\\dfrac{7}{8} + \\dfrac{2}{8} - \\dfrac{4}{8} = \\dfrac{7 + 2 - 4}{8} = \\dfrac{5}{8}$$"
    },

    // --- Chương 1 - Bài 3: Luỹ thừa với số mũ tự nhiên của một số hữu tỉ ---
    {
      id: "g7_c1_b3_q1",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b3",
      question: "Với mọi số hữu tỉ $x$, kết quả của phép nhân $x^5 \\cdot x^2$ là:",
      options: [
        "$x^{10}$",
        "$x^3$",
        "$x^7$",
        "$x^{25}$"
      ],
      correctIndex: 2,
      explanation: "Nhân hai luỹ thừa cùng cơ số, ta giữ nguyên cơ số và cộng hai số mũ: $$x^m \\cdot x^n = x^{m+n} \\Rightarrow x^5 \\cdot x^2 = x^7$$"
    },
    {
      id: "g7_c1_b3_q2",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b3",
      question: "Với số hữu tỉ $x \\neq 0$, kết quả của phép chia $x^8 : x^2$ là:",
      options: [
        "$x^4$",
        "$x^{10}$",
        "$x^{16}$",
        "$x^6$"
      ],
      correctIndex: 3,
      explanation: "Chia hai luỹ thừa cùng cơ số ($x \\neq 0$), ta giữ nguyên cơ số và lấy mũ bị chia trừ mũ chia: $$x^8 : x^2 = x^{8 - 2} = x^6$$"
    },
    {
      id: "g7_c1_b3_q3",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b3",
      question: "Giá trị của biểu thức $2026^0 + \\left(\\dfrac{-1}{2}\\right)^2$ bằng:",
      options: [
        "$\\dfrac{5}{4}$",
        "$\\dfrac{1}{4}$",
        "$2026\\dfrac{1}{4}$",
        "$\\dfrac{3}{4}$"
      ],
      correctIndex: 0,
      explanation: "Mọi số khác $0$ mũ $0$ đều bằng $1$, và $\\left(\\dfrac{-1}{2}\\right)^2 = \\dfrac{1}{4}$. Do đó $1 + \\dfrac{1}{4} = \\dfrac{5}{4}$."
    },
    {
      id: "g7_c1_b3_q4",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b3",
      question: "Tìm số hữu tỉ $x$ biết $(x - 1)^3 = 8$:",
      options: [
        "$x = 1$",
        "$x = 2$",
        "$x = 3$",
        "$x = 9$"
      ],
      correctIndex: 2,
      explanation: "Ta có $(x - 1)^3 = 8 = 2^3 \\Rightarrow x - 1 = 2 \\Rightarrow x = 3$."
    },
    {
      id: "g7_c1_b3_q5",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b3",
      question: "Luỹ thừa của một luỹ thừa $\\left(x^2\\right)^3$ bằng:",
      options: [
        "$x^5$",
        "$x^6$",
        "$x^8$",
        "$x^9$"
      ],
      correctIndex: 1,
      explanation: "Công thức luỹ thừa của luỹ thừa: $$\\left(x^m\\right)^n = x^{m \\cdot n} \\Rightarrow \\left(x^2\\right)^3 = x^{2 \\cdot 3} = x^6$$"
    },

    // --- Chương 1 - Bài 4: Thứ tự thực hiện phép tính. Quy tắc chuyển vế ---
    {
      id: "g7_c1_b4_q1",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b4",
      question: "Cho đẳng thức $x + \\dfrac{1}{3} = \\dfrac{4}{5}$. Áp dụng quy tắc chuyển vế, ta được:",
      options: [
        "$x = \\dfrac{4}{5} - \\dfrac{1}{3}$",
        "$x = \\dfrac{4}{5} + \\dfrac{1}{3}$",
        "$x = \\dfrac{1}{3} - \\dfrac{4}{5}$",
        "$x = -\\dfrac{4}{5} - \\dfrac{1}{3}$"
      ],
      correctIndex: 0,
      explanation: "Quy tắc chuyển vế: Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải **đổi dấu** số hạng đó ($+\\dfrac{1}{3}$ chuyển sang thành $-\\dfrac{1}{3}$)."
    },
    {
      id: "g7_c1_b4_q2",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b4",
      question: "Đối với biểu thức **không có dấu ngoặc**, thứ tự thực hiện các phép tính đúng là:",
      options: [
        "Cộng và trừ $\\rightarrow$ Nhân và chia $\\rightarrow$ Luỹ thừa",
        "Nhân và chia $\\rightarrow$ Luỹ thừa $\\rightarrow$ Cộng và trừ",
        "Luỹ thừa $\\rightarrow$ Nhân và chia $\\rightarrow$ Cộng và trừ",
        "Thực hiện từ trái sang phải không phân biệt phép tính"
      ],
      correctIndex: 2,
      explanation: "Thứ tự chuẩn cho biểu thức không ngoặc: **Luỹ thừa $\\rightarrow$ Nhân và chia $\\rightarrow$ Cộng và trừ**."
    },
    {
      id: "g7_c1_b4_q3",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b4",
      question: "Khi bỏ dấu ngoặc đằng trước có dấu trừ của biểu thức $a - (b - c + d)$, ta được:",
      options: [
        "$a - b - c + d$",
        "$a - b + c - d$",
        "$a + b - c + d$",
        "$a - b + c + d$"
      ],
      correctIndex: 1,
      explanation: "Khi bỏ dấu ngoặc có dấu `−` đằng trước, ta phải **đổi dấu tất cả** các số hạng trong ngoặc: $$a - (b - c + d) = a - b + c - d$$"
    },
    {
      id: "g7_c1_b4_q4",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b4",
      question: "Tìm $x$ biết $\\dfrac{2}{3}x + \\dfrac{1}{2} = \\dfrac{5}{6}$:",
      options: [
        "$x = \\dfrac{1}{3}$",
        "$x = \\dfrac{1}{2}$",
        "$x = \\dfrac{2}{9}$",
        "$x = 2$"
      ],
      correctIndex: 1,
      explanation: "Chuyển vế: $\\dfrac{2}{3}x = \\dfrac{5}{6} - \\dfrac{1}{2} = \\dfrac{1}{3} \\Rightarrow x = \\dfrac{1}{3} : \\dfrac{2}{3} = \\dfrac{1}{3} \\cdot \\dfrac{3}{2} = \\dfrac{1}{2}$."
    },
    {
      id: "g7_c1_b4_q5",
      grade: 7,
      chapterId: "g7_c1",
      lessonId: "g7_c1_b4",
      question: "Giá trị của biểu thức $0{,}75 - \\left(\\dfrac{3}{4} - \\dfrac{5}{8}\\right)$ bằng:",
      options: [
        "$-\\dfrac{5}{8}$",
        "$\\dfrac{5}{8}$",
        "$\\dfrac{3}{8}$",
        "$\\dfrac{11}{8}$"
      ],
      correctIndex: 1,
      explanation: "Đổi $0{,}75 = \\dfrac{3}{4}$ rồi bỏ ngoặc đổi dấu: $$\\dfrac{3}{4} - \\dfrac{3}{4} + \\dfrac{5}{8} = \\dfrac{5}{8}$$"
    },

    // --- Chương 2 - Bài 5: Làm quen với số thập phân vô hạn tuần hoàn ---
    {
      id: "g7_c2_b5_q1",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b5",
      question: "Số thập phân vô hạn tuần hoàn $0{,}5555\\dots$ được viết gọn là:",
      options: [
        "$0{,}5$",
        "$0{,}(555)$",
        "$5{,}(0)$",
        "$0{,}(5)$"
      ],
      correctIndex: 3,
      explanation: "Chữ số $5$ lặp lại mãi mãi với chu kì gọn nhất là $5$, kí hiệu là $0{,}(5)$."
    },
    {
      id: "g7_c2_b5_q2",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b5",
      question: "Trong các số sau, số nào là **số thập phân vô hạn tuần hoàn**?",
      options: [
        "$0{,}25$",
        "$-3{,}15$",
        "$1{,}255$",
        "$2{,}1(3)$"
      ],
      correctIndex: 3,
      explanation: "$2{,}1(3) = 2{,}1333\\dots$ có chu kì $3$ lặp lại vô hạn lần."
    },
    {
      id: "g7_c2_b5_q3",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b5",
      question: "Làm tròn số $12{,}368$ với độ chính xác $0{,}05$ ta được kết quả là:",
      options: [
        "$12{,}3$",
        "$12{,}4$",
        "$12{,}37$",
        "$12$"
      ],
      correctIndex: 1,
      explanation: "Độ chính xác $d = 0{,}05$ tương ứng làm tròn đến hàng phần mười ($0{,}1$). Vì chữ số hàng phần trăm là $6 \\ge 5$ nên $12{,}368 \\approx 12{,}4$."
    },
    {
      id: "g7_c2_b5_q4",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b5",
      question: "Làm tròn số $5{,}2741$ với độ chính xác $0{,}005$ ta được kết quả là:",
      options: [
        "$5{,}27$",
        "$5{,}28$",
        "$5{,}3$",
        "$5{,}274$"
      ],
      correctIndex: 0,
      explanation: "Độ chính xác $d = 0{,}005$ tương ứng làm tròn đến hàng phần trăm ($0{,}01$). Chữ số hàng phần nghìn là $4 < 5$ nên $5{,}2741 \\approx 5{,}27$."
    },
    {
      id: "g7_c2_b5_q5",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b5",
      question: "Phân số $\\dfrac{4}{11}$ viết dưới dạng số thập phân vô hạn tuần hoàn là:",
      options: [
        "$0{,}(36)$",
        "$0{,}3(6)$",
        "$0{,}(4)$",
        "$0{,}36$"
      ],
      correctIndex: 0,
      explanation: "Thực hiện phép chia $4 : 11 = 0{,}363636\\dots = 0{,}(36)$ (chu kì là $36$)."
    },

    // --- Chương 2 - Bài 6: Số vô tỉ. Căn bậc hai số học ---
    {
      id: "g7_c2_b6_q1",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b6",
      question: "Trong các số sau, số nào là **số vô tỉ** (thuộc tập $\\mathbb{I}$)?",
      options: [
        "$\\dfrac{3}{4}$",
        "$-2{,}5$",
        "$0{,}(3)$",
        "$\\sqrt{2}$"
      ],
      correctIndex: 3,
      explanation: "Số vô tỉ là số viết được dưới dạng số thập phân vô hạn **không** tuần hoàn. $\\sqrt{2} = 1{,}41421356\\dots \\in \\mathbb{I}$."
    },
    {
      id: "g7_c2_b6_q2",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b6",
      question: "Căn bậc hai số học của $36$ là:",
      options: [
        "$6$",
        "$-6$",
        "$6$ và $-6$",
        "$18$"
      ],
      correctIndex: 0,
      explanation: "Căn bậc hai số học của số $a \\ge 0$ là số **không âm** $x$ sao cho $x^2 = a$. Vì $6 \\ge 0$ và $6^2 = 36$ nên $\\sqrt{36} = 6$ (không lấy số âm!)."
    },
    {
      id: "g7_c2_b6_q3",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b6",
      question: "Khẳng định nào sau đây là **đúng** về số $\\pi$?",
      options: [
        "$4 \\in \\mathbb{I}$",
        "$\\pi \\in \\mathbb{I}$",
        "$\\dfrac{-2}{5} \\in \\mathbb{I}$",
        "$0{,}(7) \\in \\mathbb{I}$"
      ],
      correctIndex: 1,
      explanation: "Số $\\pi = 3{,}1415926\\dots$ là số thập phân vô hạn không tuần hoàn nên $\\pi$ là số vô tỉ ($\\pi \\in \\mathbb{I}$)."
    },
    {
      id: "g7_c2_b6_q4",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b6",
      question: "Giá trị của biểu thức $\\sqrt{49} - \\sqrt{25}$ bằng:",
      options: [
        "$24$",
        "$\\sqrt{24}$",
        "$2$",
        "$-2$"
      ],
      correctIndex: 2,
      explanation: "Tính từng căn trước khi trừ: $$\\sqrt{49} - \\sqrt{25} = 7 - 5 = 2$$ Lưu ý: Không được gộp thành $\\sqrt{49 - 25}$!"
    },
    {
      id: "g7_c2_b6_q5",
      grade: 7,
      chapterId: "g7_c2",
      lessonId: "g7_c2_b6",
      question: "Giá trị của biểu thức $\\sqrt{25} \\cdot \\dfrac{2}{5} + \\sqrt{\\dfrac{4}{9}} - \\dfrac{5}{3}$ là:",
      options: [
        "$1$",
        "$2$",
        "$\\dfrac{7}{3}$",
        "$0$"
      ],
      correctIndex: 0,
      explanation: "Ta có $\\sqrt{25} = 5$ và $\\sqrt{\\dfrac{4}{9}} = \\dfrac{2}{3}$. Thay vào: $$5 \\cdot \\dfrac{2}{5} + \\dfrac{2}{3} - \\dfrac{5}{3} = 2 - 1 = 1$$"
    },

    // --- Chương 3 - Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc ---
    {
      id: "g7_c3_b8_q1",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b8",
      question: "Hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$. Biết $\\widehat{xOy} = 55^\\circ$, số đo góc đối đỉnh $\\widehat{x'Oy'}$ là:",
      options: [
        "$35^\\circ$",
        "$55^\\circ$",
        "$125^\\circ$",
        "$180^\\circ$"
      ],
      correctIndex: 1,
      explanation: "Định lí: **Hai góc đối đỉnh thì bằng nhau**. Vì $\\widehat{x'Oy'}$ đối đỉnh với $\\widehat{xOy}$ nên $\\widehat{x'Oy'} = 55^\\circ$."
    },
    {
      id: "g7_c3_b8_q2",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b8",
      question: "Cho hai góc $\\widehat{xOy}$ và $\\widehat{yOz}$ là hai góc **kề bù**. Biết $\\widehat{xOy} = 75^\\circ$, số đo góc $\\widehat{yOz}$ bằng:",
      options: [
        "$105^\\circ$",
        "$75^\\circ$",
        "$15^\\circ$",
        "$115^\\circ$"
      ],
      correctIndex: 0,
      explanation: "Hai góc kề bù có tổng số đo bằng $180^\\circ$: $$\\widehat{yOz} = 180^\\circ - 75^\\circ = 105^\\circ$$"
    },
    {
      id: "g7_c3_b8_q3",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b8",
      question: "Cho góc $\\widehat{xOy} = 80^\\circ$, tia $Oz$ là tia phân giác của góc $\\widehat{xOy}$. Số đo góc $\\widehat{xOz}$ là:",
      options: [
        "$80^\\circ$",
        "$160^\\circ$",
        "$40^\\circ$",
        "$20^\\circ$"
      ],
      correctIndex: 2,
      explanation: "Tia phân giác chia góc thành hai góc bằng nhau: $$\\widehat{xOz} = \\widehat{zOy} = \\dfrac{\\widehat{xOy}}{2} = \\dfrac{80^\\circ}{2} = 40^\\circ$$"
    },
    {
      id: "g7_c3_b8_q4",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b8",
      question: "Cho tia $Om$ là tia phân giác của góc $\\widehat{aOb}$. Biết $\\widehat{aOm} = 35^\\circ$, số đo của cả góc $\\widehat{aOb}$ là:",
      options: [
        "$17{,}5^\\circ$",
        "$35^\\circ$",
        "$70^\\circ$",
        "$145^\\circ$"
      ],
      correctIndex: 2,
      explanation: "Vì $Om$ là tia phân giác của $\\widehat{aOb}$ nên $\\widehat{aOb} = 2 \\cdot \\widehat{aOm} = 2 \\cdot 35^\\circ = 70^\\circ$."
    },
    {
      id: "g7_c3_b8_q5",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b8",
      question: "Hai góc đối đỉnh có tổng số đo bằng $140^\\circ$. Số đo của mỗi góc là:",
      options: [
        "$140^\\circ$",
        "$40^\\circ$",
        "$70^\\circ$",
        "$90^\\circ$"
      ],
      correctIndex: 2,
      explanation: "Hai góc đối đỉnh thì bằng nhau, nên mỗi góc có số đo là $\\dfrac{140^\\circ}{2} = 70^\\circ$."
    },

    // --- Chương 3 - Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết ---
    {
      id: "g7_c3_b9_q1",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b9",
      question: "Cho hai đường thẳng phân biệt $a$ và $b$ cùng vuông góc với đường thẳng $c$ ($a \\perp c$ và $b \\perp c$). Khẳng định nào sau đây **đúng**?",
      options: [
        "$a \\perp b$",
        "$a \\parallel b$",
        "$a$ cắt $b$",
        "$a$ trùng $b$"
      ],
      correctIndex: 1,
      explanation: "Tính chất: Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng **song song** với nhau ($a \\parallel b$)."
    },
    {
      id: "g7_c3_b9_q2",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b9",
      question: "Nếu đường thẳng $c$ cắt hai đường thẳng phân biệt $a, b$ và trong các góc tạo thành có một cặp góc **so le trong bằng nhau** thì:",
      options: [
        "$a \\perp b$",
        "$a$ cắt $b$",
        "$a \\parallel b$",
        "$a$ trùng $b$"
      ],
      correctIndex: 2,
      explanation: "Dấu hiệu nhận biết: Nếu có một cặp góc so le trong bằng nhau (hoặc một cặp góc đồng vị bằng nhau) thì hai đường thẳng đó song song ($a \\parallel b$)."
    },
    {
      id: "g7_c3_b9_q3",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b9",
      question: "Qua một điểm $M$ nằm ngoài đường thẳng $a$, có bao nhiêu đường thẳng đi qua $M$ và song song với $a$?",
      options: [
        "Không có đường thẳng nào",
        "Chỉ có duy nhất $1$ đường thẳng",
        "Có $2$ đường thẳng",
        "Có vô số đường thẳng"
      ],
      correctIndex: 1,
      explanation: "Tiên đề Euclid: Qua một điểm ở ngoài một đường thẳng, **chỉ có một** đường thẳng song song với đường thẳng đó."
    },
    {
      id: "g7_c3_b9_q4",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b9",
      question: "Cho hai đường thẳng song song $a \\parallel b$. Đường thẳng $c$ cắt $a$ tại $A$ và cắt $b$ tại $B$. Biết một góc tại $A$ bằng $65^\\circ$, góc **đồng vị** với nó tại $B$ có số đo là:",
      options: [
        "$65^\\circ$",
        "$115^\\circ$",
        "$25^\\circ$",
        "$90^\\circ$"
      ],
      correctIndex: 0,
      explanation: "Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bằng nhau (cùng bằng $65^\\circ$)."
    },
    {
      id: "g7_c3_b9_q5",
      grade: 7,
      chapterId: "g7_c3",
      lessonId: "g7_c3_b9",
      question: "Cho $a \\parallel b$ và đường thẳng $c \\perp a$. Kết luận nào sau đây là **đúng**?",
      options: [
        "$c \\parallel b$",
        "$c \\perp b$",
        "$c$ trùng $b$",
        "Không xác định được"
      ],
      correctIndex: 1,
      explanation: "Một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng **vuông góc** với đường thẳng kia ($c \\perp b$)."
    }
  ];

  // ==================== 2. NGÂN HÀNG CÂU HỎI LỚP 11 (62 CÂU) ====================
  // Bám sát SGK Toán 11 (Kết nối tri thức): Chương 1 -> Chương 6 (bao gồm bộ chuyên đề Lôgarit)
  const grade11Questions = [
    // --- Chương 1 - Bài 1: Giá trị lượng giác của góc lượng giác ---
    {
      id: "g11_c1_b1_q1",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b1",
      question: "Đổi số đo của góc $60^\\circ$ sang đơn vị radian ta được:",
      options: [
        "$\\dfrac{\\pi}{6}$",
        "$\\dfrac{\\pi}{4}$",
        "$\\dfrac{\\pi}{3}$",
        "$\\dfrac{2\\pi}{3}$"
      ],
      correctIndex: 2,
      explanation: "Công thức đổi độ sang radian: $$\\alpha\\text{ (rad)} = a^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} \\Rightarrow 60^\\circ = 60 \\cdot \\dfrac{\\pi}{180} = \\dfrac{\\pi}{3}$$"
    },
    {
      id: "g11_c1_b1_q2",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b1",
      question: "Cho góc lượng giác $\\alpha$ thỏa mãn $\\dfrac{\\pi}{2} < \\alpha < \\pi$ và $\\sin\\alpha = \\dfrac{3}{5}$. Giá trị của $\\cos\\alpha$ bằng:",
      options: [
        "$\\dfrac{4}{5}$",
        "$-\\dfrac{4}{5}$",
        "$\\dfrac{2}{5}$",
        "$-\\dfrac{2}{5}$"
      ],
      correctIndex: 1,
      explanation: "Vì $\\alpha \\in \\left(\\dfrac{\\pi}{2}; \\pi\\right)$ (góc phần tư thứ II) nên $\\cos\\alpha < 0$: $$\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\dfrac{9}{25}} = -\\dfrac{4}{5}$$"
    },
    {
      id: "g11_c1_b1_q3",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b1",
      question: "Trong các hệ thức lượng giác giữa hai góc bù nhau sau đây, khẳng định nào **sai**?",
      options: [
        "$\\sin(\\pi - \\alpha) = \\sin\\alpha$",
        "$\\cos(\\pi - \\alpha) = \\cos\\alpha$",
        "$\\sin(\\pi + \\alpha) = -\\sin\\alpha$",
        "$\\cos(-\\alpha) = \\cos\\alpha$"
      ],
      correctIndex: 1,
      explanation: "Mẹo nhớ: \"Cos đối, sin bù, phụ chéo\". Với hai góc bù nhau ($\\pi - \\alpha$ và $\\alpha$), chỉ có $\\sin$ bằng nhau, còn $\\cos(\\pi - \\alpha) = -\\cos\\alpha$."
    },

    // --- Chương 1 - Bài 2: Công thức lượng giác ---
    {
      id: "g11_c1_b2_q1",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b2",
      question: "Trong các công thức cộng dưới đây, công thức nào **đúng**?",
      options: [
        "$\\cos(a - b) = \\cos a \\cos b - \\sin a \\sin b$",
        "$\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b$",
        "$\\sin(a - b) = \\sin a \\cos b + \\cos a \\sin b$",
        "$\\sin(a + b) = \\sin a \\sin b + \\cos a \\cos b$"
      ],
      correctIndex: 1,
      explanation: "Mẹo thơ: \"Cos thì cos cos sin sin (dấu ngược), sin thì sin cos cos sin (dấu cùng)\": $$\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b$$"
    },
    {
      id: "g11_c1_b2_q2",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b2",
      question: "Công thức nhân đôi nào sau đây **đúng** với mọi góc lượng giác $\\alpha$?",
      options: [
        "$\\cos 2\\alpha = 2\\cos^2\\alpha - 1$",
        "$\\cos 2\\alpha = 1 - 2\\cos^2\\alpha$",
        "$\\sin 2\\alpha = \\sin\\alpha \\cos\\alpha$",
        "$\\cos 2\\alpha = \\sin^2\\alpha - \\cos^2\\alpha$"
      ],
      correctIndex: 0,
      explanation: "Ba dạng của công thức nhân đôi $\\cos 2\\alpha$: $$\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha$$"
    },
    {
      id: "g11_c1_b2_q3",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b2",
      question: "Rút gọn biểu thức $M = (\\sin\\alpha + \\cos\\alpha)^2$ ta được:",
      options: [
        "$1$",
        "$1 + \\sin\\alpha\\cos\\alpha$",
        "$1 + \\sin 2\\alpha$",
        "$1 + 2\\sin 2\\alpha$"
      ],
      correctIndex: 2,
      explanation: "Khai triển hằng đẳng thức: $$(\\sin\\alpha + \\cos\\alpha)^2 = \\sin^2\\alpha + \\cos^2\\alpha + 2\\sin\\alpha\\cos\\alpha = 1 + \\sin 2\\alpha$$"
    },

    // --- Chương 1 - Bài 3: Hàm số lượng giác ---
    {
      id: "g11_c1_b3_q1",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b3",
      question: "Trong các khẳng định sau về hàm số lượng giác, khẳng định nào **đúng**?",
      options: [
        "Hàm số $y = \\sin x$ là hàm số chẵn",
        "Hàm số $y = \\cos x$ có tập giá trị là $\\mathbb{R}$",
        "Hàm số $y = \\tan x$ tuần hoàn với chu kì $\\pi$",
        "Hàm số $y = \\cos x$ là hàm số lẻ"
      ],
      correctIndex: 2,
      explanation: "$y = \\sin x, \\cos x$ có chu kì $2\\pi$ và tập giá trị $[-1; 1]$ ($\\cos x$ chẵn, $\\sin x$ lẻ). Còn $y = \\tan x$ và $y = \\cot x$ là hàm lẻ, tuần hoàn với chu kì $\\pi$."
    },
    {
      id: "g11_c1_b3_q2",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b3",
      question: "Tập xác định của hàm số $y = \\dfrac{\\cos x}{\\sin x - 1}$ là:",
      options: [
        "$\\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$",
        "$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k2\\pi \\;\\middle|\\; k \\in \\mathbb{Z}\\right\\}$",
        "$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\;\\middle|\\; k \\in \\mathbb{Z}\\right\\}$",
        "$\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$"
      ],
      correctIndex: 1,
      explanation: "Điều kiện xác định: $\\sin x - 1 \\neq 0 \\Leftrightarrow \\sin x \\neq 1 \\Leftrightarrow x \\neq \\dfrac{\\pi}{2} + k2\\pi$ ($k \\in \\mathbb{Z}$)."
    },
    {
      id: "g11_c1_b3_q3",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b3",
      question: "Giá trị lớn nhất của hàm số $y = 35 + 30\\sin\\left(\\dfrac{\\pi}{2}t - \\dfrac{\\pi}{2}\\right)$ bằng:",
      options: [
        "$35$",
        "$30$",
        "$65$",
        "$5$"
      ],
      correctIndex: 2,
      explanation: "Vì $-1 \\le \\sin u \\le 1$ nên $y_{\\max} = 35 + 30 \\cdot 1 = 65$ (và $y_{\\min} = 35 - 30 = 5$)."
    },

    // --- Chương 1 - Bài 4: Phương trình lượng giác cơ bản ---
    {
      id: "g11_c1_b4_q1",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b4",
      question: "Nghiệm của phương trình $\\sin x = \\dfrac{1}{2}$ là:",
      options: [
        "$x = \\pm\\dfrac{\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\dfrac{5\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $x = \\dfrac{2\\pi}{3} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$)"
      ],
      correctIndex: 1,
      explanation: "Ta có $\\dfrac{1}{2} = \\sin\\dfrac{\\pi}{6}$, nên: $$\\sin x = \\sin\\dfrac{\\pi}{6} \\Leftrightarrow x = \\dfrac{\\pi}{6} + k2\\pi \\text{ hoặc } x = \\pi - \\dfrac{\\pi}{6} + k2\\pi = \\dfrac{5\\pi}{6} + k2\\pi$$"
    },
    {
      id: "g11_c1_b4_q2",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b4",
      question: "Tất cả các nghiệm của phương trình $\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$ là:",
      options: [
        "$x = \\dfrac{\\pi}{3} + k\\pi$ hoặc $x = k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $x = k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{6} + k\\pi$ hoặc $x = -\\dfrac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{2\\pi}{3} + k2\\pi$ ($k \\in \\mathbb{Z}$)"
      ],
      correctIndex: 0,
      explanation: "$\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) = \\cos\\dfrac{\\pi}{3} \\Leftrightarrow 2x - \\dfrac{\\pi}{3} = \\pm\\dfrac{\\pi}{3} + k2\\pi \\Leftrightarrow x = \\dfrac{\\pi}{3} + k\\pi$ hoặc $x = k\\pi$."
    },
    {
      id: "g11_c1_b4_q3",
      grade: 11,
      chapterId: "g11_c1",
      lessonId: "g11_c1_b4",
      question: "Phương trình $\\tan x = \\sqrt{3}$ có tập nghiệm là:",
      options: [
        "$x = \\dfrac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\pm\\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$)"
      ],
      correctIndex: 2,
      explanation: "Phương trình $\\tan x = \\tan\\alpha \\Leftrightarrow x = \\alpha + k\\pi$. Vì $\\tan\\dfrac{\\pi}{3} = \\sqrt{3}$ nên $x = \\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$)."
    },

    // --- Chương 2 - Bài 5: Dãy số ---
    {
      id: "g11_c2_b5_q1",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b5",
      question: "Khẳng định nào sau đây là **sai** về tính tăng, giảm và bị chặn của dãy số?",
      options: [
        "Một dãy số tăng thì bị chặn dưới bởi $u_1$",
        "Một dãy số giảm thì bị chặn trên bởi $u_1$",
        "Một dãy số bị chặn thì bắt buộc phải là dãy tăng hoặc dãy giảm",
        "Một dãy số không đổi thì bị chặn"
      ],
      correctIndex: 2,
      explanation: "Phản ví dụ: Dãy $u_n = (-1)^n$ bị chặn (vì $-1 \\le u_n \\le 1$) nhưng đan dấu nên không tăng cũng không giảm."
    },
    {
      id: "g11_c2_b5_q2",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b5",
      question: "Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = 2n - 1$ ($n \\in \\mathbb{N}^*$). Số hạng thứ $10$ của dãy số là:",
      options: [
        "$19$",
        "$20$",
        "$21$",
        "$18$"
      ],
      correctIndex: 0,
      explanation: "Thay $n = 10$ vào công thức số hạng tổng quát: $u_{10} = 2 \\cdot 10 - 1 = 19$."
    },
    {
      id: "g11_c2_b5_q3",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b5",
      question: "Cho dãy số $1;\\; \\dfrac{1}{2};\\; \\dfrac{1}{4};\\; \\dfrac{1}{8};\\; \\dots$ (số hạng sau bằng một nửa số hạng liền trước). Số hạng tổng quát $u_n$ ($n \\ge 1$) là:",
      options: [
        "$u_n = \\left(\\dfrac{1}{2}\\right)^n$",
        "$u_n = \\dfrac{1}{2n}$",
        "$u_n = \\left(\\dfrac{1}{2}\\right)^{n-1}$",
        "$u_n = \\dfrac{(-1)^n}{2^{n-1}}$"
      ],
      correctIndex: 2,
      explanation: "Kiểm tra với $n = 1$: $u_1 = \\left(\\dfrac{1}{2}\\right)^{1-1} = 1$; $n = 2$: $u_2 = \\dfrac{1}{2}$; $n = 3$: $u_3 = \\dfrac{1}{4}$."
    },

    // --- Chương 2 - Bài 6: Cấp số cộng ---
    {
      id: "g11_c2_b6_q1",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b6",
      question: "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -3$ và công sai $d = 4$. Số hạng $u_{10}$ bằng:",
      options: [
        "$37$",
        "$40$",
        "$29$",
        "$33$"
      ],
      correctIndex: 3,
      explanation: "Số hạng tổng quát của cấp số cộng: $$u_n = u_1 + (n - 1)d \\Rightarrow u_{10} = -3 + 9 \\cdot 4 = 33$$"
    },
    {
      id: "g11_c2_b6_q2",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b6",
      question: "Cho dãy số $(u_n)$ với $u_n = 3n + 6$. Khẳng định nào sau đây **đúng**?",
      options: [
        "$(u_n)$ là cấp số cộng với công sai $d = 3$",
        "$(u_n)$ là cấp số cộng với công sai $d = 6$",
        "$(u_n)$ là cấp số nhân với công bội $q = 3$",
        "$(u_n)$ là cấp số nhân với công bội $q = 6$"
      ],
      correctIndex: 0,
      explanation: "Xét hiệu $u_{n+1} - u_n = [3(n+1) + 6] - (3n + 6) = 3$ (không đổi), nên $(u_n)$ là cấp số cộng có công sai $d = 3$."
    },
    {
      id: "g11_c2_b6_q3",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b6",
      question: "Một rạp hát có $20$ hàng ghế, hàng đầu có $18$ ghế, mỗi hàng sau nhiều hơn hàng liền trước $4$ ghế. Tổng số ghế của rạp là:",
      options: [
        "$1080$ ghế",
        "$1120$ ghế",
        "$1200$ ghế",
        "$960$ ghế"
      ],
      correctIndex: 1,
      explanation: "Cấp số cộng với $u_1 = 18, d = 4, n = 20$: $$S_{20} = \\dfrac{20(2 \\cdot 18 + 19 \\cdot 4)}{2} = 10 \\cdot (36 + 76) = 1120\\text{ ghế}$$"
    },

    // --- Chương 2 - Bài 7: Cấp số nhân ---
    {
      id: "g11_c2_b7_q1",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b7",
      question: "Trong các dãy số cho bởi hệ thức truy hồi sau, dãy số nào là **cấp số nhân**?",
      options: [
        "$u_1 = -1,\\; u_{n+1} = u_n^2$",
        "$u_1 = -1,\\; u_{n+1} = 2u_n$",
        "$u_1 = -1,\\; u_{n+1} = u_n + 2$",
        "$u_1 = -1,\\; u_{n+1} = u_n - 2$"
      ],
      correctIndex: 1,
      explanation: "Cấp số nhân có định nghĩa $u_{n+1} = u_n \\cdot q$ với công bội $q$ không đổi. Ở đây $u_{n+1} = 2u_n$ là CSN với $q = 2$."
    },
    {
      id: "g11_c2_b7_q2",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b7",
      question: "Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và $u_4 = 54$. Tổng $5$ số hạng đầu tiên $S_5$ của cấp số nhân đó bằng:",
      options: [
        "$162$",
        "$243$",
        "$242$",
        "$121$"
      ],
      correctIndex: 2,
      explanation: "$u_4 = u_1 q^3 \\Rightarrow 54 = 2q^3 \\Rightarrow q = 3$. Áp dụng công thức tổng CSN: $$S_5 = u_1 \\cdot \\dfrac{1 - q^5}{1 - q} = 2 \\cdot \\dfrac{1 - 243}{1 - 3} = 242$$"
    },
    {
      id: "g11_c2_b7_q3",
      grade: 11,
      chapterId: "g11_c2",
      lessonId: "g11_c2_b7",
      question: "Ba số dương $x;\\; 8;\\; 16$ theo thứ tự lập thành một cấp số nhân. Giá trị của $x$ bằng:",
      options: [
        "$2$",
        "$4$",
        "$6$",
        "$12$"
      ],
      correctIndex: 1,
      explanation: "Tính chất cấp số nhân $u_k^2 = u_{k-1} \\cdot u_{k+1}$: $$8^2 = x \\cdot 16 \\Rightarrow 64 = 16x \\Rightarrow x = 4$$"
    },

    // --- Chương 3 - Bài 8: Mẫu số liệu ghép nhóm ---
    {
      id: "g11_c3_b8_q1",
      grade: 11,
      chapterId: "g11_c3",
      lessonId: "g11_c3_b8",
      question: "Trong mẫu số liệu ghép nhóm, giá trị đại diện của nhóm $[20; 40)$ là:",
      options: [
        "$10$",
        "$20$",
        "$30$",
        "$40$"
      ],
      correctIndex: 2,
      explanation: "Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là trung bình cộng hai đầu mút: $$c_i = \\dfrac{20 + 40}{2} = 30$$"
    },
    {
      id: "g11_c3_b8_q2",
      grade: 11,
      chapterId: "g11_c3",
      lessonId: "g11_c3_b8",
      question: "Độ dài của nhóm $[155; 160)$ trong bảng tần số ghép nhóm bằng:",
      options: [
        "$157{,}5$",
        "$5$",
        "$10$",
        "$155$"
      ],
      correctIndex: 1,
      explanation: "Độ dài của nhóm $[a_i; a_{i+1})$ được tính bằng hiệu $h = a_{i+1} - a_i = 160 - 155 = 5$."
    },
    {
      id: "g11_c3_b8_q3",
      grade: 11,
      chapterId: "g11_c3",
      lessonId: "g11_c3_b8",
      question: "Khảo sát chiều cao học sinh được 5 nhóm có tần số lần lượt là $4;\\; 9;\\; 15;\\; 8;\\; 4$. Cỡ mẫu $n$ của mẫu số liệu bằng:",
      options: [
        "$15$",
        "$36$",
        "$40$",
        "$45$"
      ],
      correctIndex: 2,
      explanation: "Cỡ mẫu bằng tổng tần số của tất cả các nhóm: $n = 4 + 9 + 15 + 8 + 4 = 40$."
    },

    // --- Chương 3 - Bài 9: Các số đặc trưng đo xu thế trung tâm ---
    {
      id: "g11_c3_b9_q1",
      grade: 11,
      chapterId: "g11_c3",
      lessonId: "g11_c3_b9",
      question: "Cho mẫu số liệu ghép nhóm chiều cao có các nhóm $[150;155): 4$, $[155;160): 9$, $[160;165): 15$, $[165;170): 8$, $[170;175): 4$. Giá trị đại diện của **nhóm chứa mốt** là:",
      options: [
        "$157{,}5$",
        "$162{,}5$",
        "$160$",
        "$167{,}5$"
      ],
      correctIndex: 1,
      explanation: "Nhóm chứa mốt là nhóm có tần số lớn nhất: $[160; 165)$ (tần số $15$). Giá trị đại diện là $\\dfrac{160 + 165}{2} = 162{,}5$."
    },
    {
      id: "g11_c3_b9_q2",
      grade: 11,
      chapterId: "g11_c3",
      lessonId: "g11_c3_b9",
      question: "Cho mẫu số liệu thời gian làm bài ($n = 36$) gồm các nhóm: $[10;20): 6$, $[20;30): 8$, $[30;40): 12$, $[40;50): 7$, $[50;60): 3$. Nhóm chứa **tứ phân vị thứ nhất $Q_1$** là:",
      options: [
        "$[10; 20)$",
        "$[20; 30)$",
        "$[30; 40)$",
        "$[40; 50)$"
      ],
      correctIndex: 1,
      explanation: "Ta có $\\dfrac{n}{4} = \\dfrac{36}{4} = 9$. Tần số tích lũy nhóm 1 là $6 < 9$; đến nhóm 2 là $6 + 8 = 14 \\ge 9$. Vậy nhóm chứa $Q_1$ là $[20; 30)$."
    },
    {
      id: "g11_c3_b9_q3",
      grade: 11,
      chapterId: "g11_c3",
      lessonId: "g11_c3_b9",
      question: "Trong mẫu số liệu ghép nhóm, tứ phân vị thứ hai $Q_2$ luôn bằng số đặc trưng nào sau đây?",
      options: [
        "Số trung bình $\\bar{x}$",
        "Mốt $M_o$",
        "Trung vị $M_e$",
        "Trung bình cộng của $Q_1$ và $Q_3$"
      ],
      correctIndex: 2,
      explanation: "Theo định nghĩa, tứ phân vị thứ hai chia mẫu số liệu thành hai phần bằng nhau nên $Q_2 = M_e$ (Trung vị)."
    },

    // --- Chương 4 - Bài 10 & 11: Đường thẳng, mặt phẳng và hai đường thẳng song song ---
    {
      id: "g11_c4_b10_q1",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b10",
      question: "Qua ba điểm không thẳng hàng trong không gian, có bao nhiêu mặt phẳng đi qua cả ba điểm đó?",
      options: [
        "Không có mặt phẳng nào",
        "Có duy nhất một mặt phẳng",
        "Có hai mặt phẳng",
        "Có vô số mặt phẳng"
      ],
      correctIndex: 1,
      explanation: "Tính chất thừa nhận: Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng."
    },
    {
      id: "g11_c4_b10_q2",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b10",
      question: "Hai đường thẳng trong không gian được gọi là **chéo nhau** khi và chỉ khi:",
      options: [
        "Chúng không có điểm chung",
        "Chúng cùng nằm trong một mặt phẳng và không có điểm chung",
        "Không có mặt phẳng nào chứa cả hai đường thẳng đó",
        "Chúng vuông góc với nhau"
      ],
      correctIndex: 2,
      explanation: "Hai đường thẳng song song thì đồng phẳng và không có điểm chung; còn hai đường thẳng **chéo nhau** thì không đồng phẳng (không có mặt phẳng nào chứa cả hai)."
    },
    {
      id: "g11_c4_b10_q3",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b10",
      question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là:",
      options: [
        "Đường thẳng $SO$ (với $O$ là tâm đáy)",
        "Đường thẳng đi qua $S$ và song song với $AB, CD$",
        "Đường thẳng $AB$",
        "Đường thẳng đi qua $S$ và song song với $AD$"
      ],
      correctIndex: 1,
      explanation: "Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$ và lần lượt chứa hai đường thẳng song song $AB \\parallel CD$, nên giao tuyến của chúng là đường thẳng qua $S$ song song với $AB$ và $CD$."
    },

    // --- Chương 4 - Bài 12 & 13: Đường thẳng // mặt phẳng và hai mặt phẳng song song ---
    {
      id: "g11_c4_b12_q1",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b12",
      question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N$ lần lượt là trung điểm của $SA, SD$. Đường thẳng $MN$ song song với mặt phẳng nào sau đây?",
      options: [
        "$(SAB)$",
        "$(SBC)$",
        "$(SCD)$",
        "$(SAC)$"
      ],
      correctIndex: 1,
      explanation: "$MN$ là đường trung bình của $\\triangle SAD \\Rightarrow MN \\parallel AD$. Vì $AD \\parallel BC \\subset (SBC)$ và $MN \\not\\subset (SBC)$ nên $MN \\parallel (SBC)$."
    },
    {
      id: "g11_c4_b12_q2",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b12",
      question: "Cho đường thẳng $a \\parallel (P)$. Mặt phẳng $(Q)$ chứa $a$ và cắt $(P)$ theo giao tuyến $b$. Vị trí tương đối của $a$ và $b$ là:",
      options: [
        "Chéo nhau",
        "Cắt nhau",
        "Song song với nhau",
        "Trùng nhau"
      ],
      correctIndex: 2,
      explanation: "Định lí giao tuyến: Nếu $a \\parallel (P)$ và $(Q)$ chứa $a$ cắt $(P)$ theo giao tuyến $b$ thì $a \\parallel b$."
    },
    {
      id: "g11_c4_b12_q3",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b12",
      question: "Ba mặt phẳng $(P), (Q), (R)$ đôi một song song. Hai cát tuyến $a, b$ lần lượt cắt ba mặt phẳng tại $A, B, C$ và $A', B', C'$ ($B$ nằm giữa $A, C$). Biết $AB = 4, BC = 6$ và $A'C' = 15$. Độ dài $A'B'$ bằng:",
      options: [
        "$9$",
        "$5$",
        "$6$",
        "$10$"
      ],
      correctIndex: 2,
      explanation: "Theo định lí Thalès trong không gian: $$\\dfrac{A'B'}{AB} = \\dfrac{A'C'}{AC} \\Rightarrow \\dfrac{A'B'}{4} = \\dfrac{15}{4 + 6} = \\dfrac{3}{2} \\Rightarrow A'B' = 6$$"
    },

    // --- Chương 4 - Bài 14: Phép chiếu song song ---
    {
      id: "g11_c4_b14_q1",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b14",
      question: "Cho hình hộp $ABCD.A'B'C'D'$ có $O, O'$ lần lượt là tâm của hai đáy $ABCD$ và $A'B'C'D'$. Hình chiếu song song của $\\triangle OAB$ lên $(A'B'C'D')$ theo phương chiếu $AA'$ là:",
      options: [
        "$\\triangle O'C'D'$",
        "$\\triangle A'B'C'$",
        "$\\triangle O'A'D'$",
        "$\\triangle O'A'B'$"
      ],
      correctIndex: 3,
      explanation: "Vì $OO' \\parallel AA' \\parallel BB'$ nên ảnh chiếu song song theo phương $AA'$ lên $(A'B'C'D')$ của $O, A, B$ lần lượt là $O', A', B'$."
    },
    {
      id: "g11_c4_b14_q2",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b14",
      question: "Phép chiếu song song **không** nhất thiết bảo toàn yếu tố nào sau đây (với các đường thẳng không song song phương chiếu)?",
      options: [
        "Tính thẳng hàng của ba điểm",
        "Quan hệ song song giữa hai đường thẳng",
        "Độ dài đoạn thẳng và độ lớn góc",
        "Tỉ số độ dài của hai đoạn thẳng cùng nằm trên một đường thẳng"
      ],
      correctIndex: 2,
      explanation: "Phép chiếu song song bảo toàn tính thẳng hàng, thứ tự điểm, tính song song và tỉ số hai đoạn thẳng cùng phương, nhưng **không** bảo toàn độ dài đoạn thẳng hay số đo góc (ví dụ hình vuông có hình biểu diễn là hình bình hành)."
    },
    {
      id: "g11_c4_b14_q3",
      grade: 11,
      chapterId: "g11_c4",
      lessonId: "g11_c4_b14",
      question: "Hình biểu diễn của một hình bình hành qua phép chiếu song song (mặt phẳng chứa hình không song song với phương chiếu) là:",
      options: [
        "Luôn là hình chữ nhật",
        "Một hình bình hành",
        "Luôn là hình thoi",
        "Một hình thang không song song"
      ],
      correctIndex: 1,
      explanation: "Vì phép chiếu song song biến hai đường thẳng song song thành hai đường thẳng song song nên ảnh của hình bình hành là một hình bình hành."
    },

    // --- Chương 5 - Bài 15: Giới hạn của dãy số ---
    {
      id: "g11_c5_b15_q1",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b15",
      question: "Giá trị của giới hạn $\\lim_{n \\to +\\infty} \\dfrac{4n^2 - 3n + 1}{2n^2 + 5}$ bằng:",
      options: [
        "$2$",
        "$\\dfrac{1}{5}$",
        "$4$",
        "$0$"
      ],
      correctIndex: 0,
      explanation: "Chia cả tử và mẫu cho bậc cao nhất $n^2$: $$\\lim_{n \\to +\\infty} \\dfrac{4 - \\frac{3}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n^2}} = \\dfrac{4}{2} = 2$$"
    },
    {
      id: "g11_c5_b15_q2",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b15",
      question: "Với số thực $q$ thỏa mãn $|q| < 1$, giá trị của $\\lim_{n \\to +\\infty} q^n$ bằng:",
      options: [
        "$1$",
        "$0$",
        "$+\\infty$",
        "$q$"
      ],
      correctIndex: 1,
      explanation: "Giới hạn cơ bản: Khi $|q| < 1$ thì $\\lim_{n \\to +\\infty} q^n = 0$."
    },
    {
      id: "g11_c5_b15_q3",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b15",
      question: "Tổng của cấp số nhân lùi vô hạn có số hạng đầu $u_1 = \\dfrac{2}{3}$ và công bội $q = \\dfrac{1}{3}$ là:",
      options: [
        "$3$",
        "$2$",
        "$1$",
        "$\\dfrac{4}{3}$"
      ],
      correctIndex: 2,
      explanation: "Công thức tổng CSN lùi vô hạn ($|q| < 1$): $$S = \\dfrac{u_1}{1 - q} = \\dfrac{\\frac{2}{3}}{1 - \\frac{1}{3}} = 1$$"
    },

    // --- Chương 5 - Bài 16: Giới hạn của hàm số ---
    {
      id: "g11_c5_b16_q1",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b16",
      question: "Giá trị của giới hạn $\\lim_{x \\to 2^+} \\dfrac{x^2 - 4}{|x - 2|}$ bằng:",
      options: [
        "$-4$",
        "$0$",
        "$2$",
        "$4$"
      ],
      correctIndex: 3,
      explanation: "Khi $x \\to 2^+$ thì $x > 2 \\Rightarrow |x - 2| = x - 2$: $$\\lim_{x \\to 2^+} \\dfrac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2^+}(x + 2) = 4$$"
    },
    {
      id: "g11_c5_b16_q2",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b16",
      question: "Giá trị của giới hạn $\\lim_{x \\to 1} \\dfrac{x^2 + x - 2}{x - 1}$ bằng:",
      options: [
        "$0$",
        "$1$",
        "$2$",
        "$3$"
      ],
      correctIndex: 3,
      explanation: "Phân tích tử thức $x^2 + x - 2 = (x - 1)(x + 2)$ để khử dạng $\\dfrac{0}{0}$: $$\\lim_{x \\to 1} \\dfrac{(x - 1)(x + 2)}{x - 1} = \\lim_{x \\to 1}(x + 2) = 3$$"
    },
    {
      id: "g11_c5_b16_q3",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b16",
      question: "Giá trị của giới hạn $\\lim_{x \\to 2} \\dfrac{\\sqrt{2x + 5} - 3}{x - 2}$ bằng:",
      options: [
        "$\\dfrac{1}{3}$",
        "$\\dfrac{2}{3}$",
        "$\\dfrac{1}{6}$",
        "$0$"
      ],
      correctIndex: 0,
      explanation: "Nhân liên hợp tử thức: $$\\lim_{x \\to 2} \\dfrac{(2x + 5) - 9}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\lim_{x \\to 2} \\dfrac{2}{\\sqrt{2x + 5} + 3} = \\dfrac{2}{3 + 3} = \\dfrac{1}{3}$$"
    },

    // --- Chương 5 - Bài 17: Hàm số liên tục ---
    {
      id: "g11_c5_b17_q1",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b17",
      question: "Hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ chứa điểm $x_0$ được gọi là **liên tục tại $x_0$** khi và chỉ khi:",
      options: [
        "$\\lim_{x \\to x_0^+} f(x)$ tồn tại",
        "$\\lim_{x \\to x_0} f(x) = 0$",
        "$\\lim_{x \\to x_0} f(x) = f(x_0)$",
        "$f(x_0)$ xác định"
      ],
      correctIndex: 2,
      explanation: "Định nghĩa chuẩn: Hàm số $f(x)$ liên tục tại $x_0 \\Leftrightarrow \\lim_{x \\to x_0} f(x) = f(x_0)$."
    },
    {
      id: "g11_c5_b17_q2",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b17",
      question: "Cho hàm số $f(x) = \\dfrac{x^2 - 5x + 6}{x - 2}$ khi $x \\neq 2$ và $f(2) = 2a - 3$. Giá trị của $a$ để hàm số liên tục tại $x = 2$ là:",
      options: [
        "$a = -1$",
        "$a = 1$",
        "$a = 2$",
        "$a = 0$"
      ],
      correctIndex: 1,
      explanation: "Ta có $\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\dfrac{(x - 2)(x - 3)}{x - 2} = 2 - 3 = -1$. Để hàm liên tục tại $x = 2$ thì $2a - 3 = -1 \\Leftrightarrow a = 1$."
    },
    {
      id: "g11_c5_b17_q3",
      grade: 11,
      chapterId: "g11_c5",
      lessonId: "g11_c5_b17",
      question: "Nếu hàm số $y = f(x)$ liên tục trên đoạn $[a; b]$ và $f(a) \\cdot f(b) < 0$ thì phương trình $f(x) = 0$:",
      options: [
        "Vô nghiệm trên $(a; b)$",
        "Có duy nhất một nghiệm trên $(a; b)$",
        "Có ít nhất một nghiệm thuộc khoảng $(a; b)$",
        "Có đúng hai nghiệm trên $[a; b]$"
      ],
      correctIndex: 2,
      explanation: "Hệ quả định lí giá trị trung gian: Nếu $f$ liên tục trên $[a; b]$ và $f(a) \\cdot f(b) < 0$ thì đồ thị cắt trục hoành ít nhất tại một điểm trong $(a; b)$."
    },

    // --- Chương 6 - Bài 18: Luỹ thừa với số mũ thực ---
    {
      id: "g11_c6_b18_q1",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b18",
      question: "Với số thực dương $a$, biểu thức $a^{\\frac{1}{3}} \\cdot \\sqrt{a}$ viết dưới dạng luỹ thừa với số mũ hữu tỉ là:",
      options: [
        "$a^{\\frac{1}{6}}$",
        "$a^{\\frac{5}{6}}$",
        "$a^{\\frac{2}{3}}$",
        "$a^{\\frac{3}{2}}$"
      ],
      correctIndex: 1,
      explanation: "Đổi $\\sqrt{a} = a^{\\frac{1}{2}}$, sau đó cộng hai số mũ: $$a^{\\frac{1}{3}} \\cdot a^{\\frac{1}{2}} = a^{\\frac{1}{3} + \\frac{1}{2}} = a^{\\frac{5}{6}}$$"
    },
    {
      id: "g11_c6_b18_q2",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b18",
      question: "Giá trị của biểu thức $P = 8^{\\frac{2}{3}} + 9^{\\frac{1}{2}}$ bằng:",
      options: [
        "$7$",
        "$11$",
        "$10$",
        "$5$"
      ],
      correctIndex: 0,
      explanation: "Ta có $8^{\\frac{2}{3}} = (2^3)^{\\frac{2}{3}} = 2^2 = 4$ và $9^{\\frac{1}{2}} = \\sqrt{9} = 3$. Vậy $P = 4 + 3 = 7$."
    },
    {
      id: "g11_c6_b18_q3",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b18",
      question: "Với $a > 0$ và $m, n \\in \\mathbb{R}$, khẳng định nào sau đây **sai**?",
      options: [
        "$a^m \\cdot a^n = a^{m+n}$",
        "$\\dfrac{a^m}{a^n} = a^{m-n}$",
        "$(a^m)^n = a^{m+n}$",
        "$(ab)^m = a^m b^m$ (với $b > 0$)"
      ],
      correctIndex: 2,
      explanation: "Luỹ thừa của một luỹ thừa phải **nhân** hai số mũ: $(a^m)^n = a^{m \\cdot n}$, không phải cộng."
    },

    // --- Chương 6 - Bài 19: Lôgarit ---
    {
      id: "g11_c6_b19_q1",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b19",
      question: "Giá trị của biểu thức $A = \\log_5 125 + \\log_2 \\dfrac{1}{8}$ bằng:",
      options: [
        "$0$",
        "$6$",
        "$1$",
        "$-1$"
      ],
      correctIndex: 0,
      explanation: "Ta có $\\log_5 125 = \\log_5(5^3) = 3$ và $\\log_2\\dfrac{1}{8} = \\log_2(2^{-3}) = -3$. Suy ra $A = 3 + (-3) = 0$."
    },
    {
      id: "g11_c6_b19_q2",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b19",
      question: "Với $a > 0, a \\neq 1$, giá trị của $\\log_{\\sqrt{a}}(a^3)$ bằng:",
      options: [
        "$\\dfrac{3}{2}$",
        "$3$",
        "$6$",
        "$\\dfrac{2}{3}$"
      ],
      correctIndex: 2,
      explanation: "Áp dụng công thức $\\log_{a^\\alpha}(b^\\beta) = \\dfrac{\\beta}{\\alpha}\\log_a b$: $$\\log_{a^{1/2}}(a^3) = \\dfrac{3}{1/2}\\log_a a = 6$$"
    },
    {
      id: "g11_c6_b19_q3",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b19",
      question: "Giá trị của biểu thức $P = \\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 8$ bằng:",
      options: [
        "$2$",
        "$3$",
        "$4$",
        "$8$"
      ],
      correctIndex: 1,
      explanation: "Áp dụng quy tắc đổi cơ số nối đuôi $\\log_a b \\cdot \\log_b c = \\log_a c$: $$P = \\log_2 8 = \\log_2(2^3) = 3$$"
    },
    {
      id: "g11_c6_b19_q4",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b19",
      question: "Cho $a = \\log_2 5$. Biểu diễn $\\log_2 50$ theo $a$ ta được:",
      options: [
        "$2a + 1$",
        "$a + 2$",
        "$2a + 2$",
        "$a^2 + 1$"
      ],
      correctIndex: 0,
      explanation: "Phân tích $50 = 2 \\cdot 5^2$: $$\\log_2 50 = \\log_2 2 + \\log_2(5^2) = 1 + 2\\log_2 5 = 2a + 1$$"
    },
    {
      id: "g11_c6_b19_q5",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b19",
      question: "Mức cường độ âm $L = 10\\log\\left(\\dfrac{I}{I_0}\\right)$ (đơn vị dB) với $I_0 = 10^{-12}\\;\\text{W/m}^2$. Khi $I = 10^{-7}\\;\\text{W/m}^2$ thì mức cường độ âm $L$ bằng:",
      options: [
        "$50\\;\\text{dB}$",
        "$60\\;\\text{dB}$",
        "$70\\;\\text{dB}$",
        "$5\\;\\text{dB}$"
      ],
      correctIndex: 0,
      explanation: "Thay số: $$L = 10\\log\\left(\\dfrac{10^{-7}}{10^{-12}}\\right) = 10\\log(10^5) = 10 \\cdot 5 = 50\\;\\text{dB}$$"
    },

    // --- Chương 6 - Bài 20: Hàm số mũ và hàm số lôgarit ---
    {
      id: "g11_c6_b20_q1",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b20",
      question: "Tập xác định của hàm số $y = \\log_2(x - 3)$ là:",
      options: [
        "$(3; +\\infty)$",
        "$[3; +\\infty)$",
        "$(-\\infty; 3)$",
        "$\\mathbb{R} \\setminus \\{3\\}$"
      ],
      correctIndex: 0,
      explanation: "Biểu thức trong lôgarit phải dương hẳn: $x - 3 > 0 \\Leftrightarrow x > 3 \\Rightarrow D = (3; +\\infty)$."
    },
    {
      id: "g11_c6_b20_q2",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b20",
      question: "Tập xác định của hàm số $y = \\log_5(x^2 - 4)$ là:",
      options: [
        "$(-2; 2)$",
        "$(-\\infty; -2) \\cup (2; +\\infty)$",
        "$(2; +\\infty)$",
        "$\\mathbb{R} \\setminus \\{-2; 2\\}$"
      ],
      correctIndex: 1,
      explanation: "Điều kiện: $x^2 - 4 > 0 \\Leftrightarrow x < -2$ hoặc $x > 2$."
    },
    {
      id: "g11_c6_b20_q3",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b20",
      question: "Trong các hàm số dưới đây, hàm số nào **đồng biến** trên khoảng $(0; +\\infty)$?",
      options: [
        "$y = \\log_{\\frac{1}{2}} x$",
        "$y = \\log_{0{,}5} x$",
        "$y = \\log_{\\frac{3}{2}} x$",
        "$y = \\log_{\\frac{1}{3}} x$"
      ],
      correctIndex: 2,
      explanation: "Hàm số $y = \\log_a x$ đồng biến trên $(0; +\\infty)$ khi cơ số $a > 1$. Vì $\\dfrac{3}{2} = 1{,}5 > 1$ nên $y = \\log_{\\frac{3}{2}} x$ đồng biến."
    },
    {
      id: "g11_c6_b20_q4",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b20",
      question: "Trong các hàm số mũ sau đây, hàm số nào **nghịch biến** trên $\\mathbb{R}$?",
      options: [
        "$y = 2^x$",
        "$y = e^x$",
        "$y = \\left(\\dfrac{\\sqrt{5}}{2}\\right)^x$",
        "$y = \\left(\\dfrac{2}{3}\\right)^x$"
      ],
      correctIndex: 3,
      explanation: "Hàm số mũ $y = a^x$ nghịch biến trên $\\mathbb{R}$ khi $0 < a < 1$. Vì $0 < \\dfrac{2}{3} < 1$ nên $y = \\left(\\dfrac{2}{3}\\right)^x$ nghịch biến."
    },

    // --- Chương 6 - Bài 21: Phương trình, bất phương trình mũ và lôgarit ---
    {
      id: "g11_c6_b21_q1",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b21",
      question: "Nghiệm của phương trình $2^{x - 1} = 16$ là:",
      options: [
        "$x = 3$",
        "$x = 4$",
        "$x = 5$",
        "$x = 9$"
      ],
      correctIndex: 2,
      explanation: "Đưa về cùng cơ số $2$: $$2^{x - 1} = 2^4 \\Leftrightarrow x - 1 = 4 \\Leftrightarrow x = 5$$"
    },
    {
      id: "g11_c6_b21_q2",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b21",
      question: "Tập nghiệm của bất phương trình $\\log_2(x - 1) \\le 2$ là:",
      options: [
        "$(-\\infty; 5]$",
        "$(1; 5]$",
        "$[1; 5]$",
        "$(1; 3]$"
      ],
      correctIndex: 1,
      explanation: "Đừng quên điều kiện xác định $x - 1 > 0 \\Leftrightarrow x > 1$! Vì cơ số $2 > 1$ (giữ nguyên chiều): $$0 < x - 1 \\le 2^2 = 4 \\Leftrightarrow 1 < x \\le 5$$"
    },
    {
      id: "g11_c6_b21_q3",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b21",
      question: "Tập nghiệm của bất phương trình $\\log_{\\frac{1}{3}}(x + 2) \\ge -1$ là:",
      options: [
        "$(-2; 1]$",
        "$[1; +\\infty)$",
        "$(-\\infty; 1]$",
        "$(-2; -1]$"
      ],
      correctIndex: 0,
      explanation: "Điều kiện $x + 2 > 0 \\Leftrightarrow x > -2$. Vì cơ số $0 < \\dfrac{1}{3} < 1$ nên phải **đổi chiều** bất phương trình: $$0 < x + 2 \\le \\left(\\dfrac{1}{3}\\right)^{-1} = 3 \\Leftrightarrow -2 < x \\le 1$$"
    },
    {
      id: "g11_c6_b21_q4",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b21",
      question: "Tập nghiệm của bất phương trình $\\log_2(2x - 1) > \\log_2(x + 3)$ là:",
      options: [
        "$(4; +\\infty)$",
        "$\\left(\\dfrac{1}{2}; 4\\right)$",
        "$(-3; 4)$",
        "$[4; +\\infty)$"
      ],
      correctIndex: 0,
      explanation: "Vì cơ số $2 > 1$ nên $\\log_2(2x - 1) > \\log_2(x + 3) \\Leftrightarrow 2x - 1 > x + 3 > 0 \\Leftrightarrow x > 4$."
    },
    {
      id: "g11_c6_b21_q5",
      grade: 11,
      chapterId: "g11_c6",
      lessonId: "g11_c6_b21",
      question: "Ông Bình gửi $100$ triệu đồng lãi kép $6\\%/\\text{năm}$ theo công thức $T = 100(1{,}06)^n$. Để tổng tiền đạt ít nhất $200$ triệu đồng thì số năm nguyên ít nhất cần gửi là:",
      options: [
        "$10$ năm",
        "$11$ năm",
        "$12$ năm",
        "$13$ năm"
      ],
      correctIndex: 2,
      explanation: "Giải $100(1{,}06)^n \\ge 200 \\Leftrightarrow (1{,}06)^n \\ge 2 \\Leftrightarrow n \\ge \\log_{1{,}06} 2 \\approx 11{,}895$. Vì $n$ nguyên nên ít nhất là $12$ năm."
    }
  ];

  const allQuestions = [...grade7Questions, ...grade11Questions];

  // Hàm tiện ích lấy danh sách ID câu hỏi theo điều kiện
  const idsForLesson = (lessonId) =>
    allQuestions.filter((q) => q.lessonId === lessonId).map((q) => q.id);

  const idsForChapter = (chapterId) =>
    allQuestions.filter((q) => q.chapterId === chapterId).map((q) => q.id);

  const idsForChapters = (chapterIds) =>
    allQuestions.filter((q) => chapterIds.includes(q.chapterId)).map((q) => q.id);

  // ==================== 3. CẤU TRÚC 12 LỚP (LỚP 1 -> LỚP 12) ====================
  const grades = [];

  for (let g = 1; g <= 12; g++) {
    if (g === 7) {
      grades.push({
        grade: 7,
        name: "Lớp 7",
        subtitle: "Số hữu tỉ • Số thực • Hình học phẳng",
        chapters: [
          {
            id: "g7_c1",
            title: "Chương 1: Số hữu tỉ",
            lessons: [
              {
                id: "g7_c1_b1",
                title: "Quiz Bài 1: Tập hợp các số hữu tỉ",
                questionIds: idsForLesson("g7_c1_b1"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g7_c1_b2",
                title: "Quiz Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
                questionIds: idsForLesson("g7_c1_b2"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g7_c1_b3",
                title: "Quiz Bài 3: Luỹ thừa với số mũ tự nhiên của một số hữu tỉ",
                questionIds: idsForLesson("g7_c1_b3"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g7_c1_b4",
                title: "Quiz Bài 4: Thứ tự thực hiện phép tính. Quy tắc chuyển vế",
                questionIds: idsForLesson("g7_c1_b4"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g7_c1_sum",
              title: "Tổng kết Chương 1: Số hữu tỉ",
              questionIds: idsForChapter("g7_c1"),
              questionLimit: 10,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          },
          {
            id: "g7_c2",
            title: "Chương 2: Số thực",
            lessons: [
              {
                id: "g7_c2_b5",
                title: "Quiz Bài 5: Làm quen với số thập phân vô hạn tuần hoàn",
                questionIds: idsForLesson("g7_c2_b5"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g7_c2_b6",
                title: "Quiz Bài 6: Số vô tỉ. Căn bậc hai số học",
                questionIds: idsForLesson("g7_c2_b6"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g7_c2_sum",
              title: "Tổng kết Chương 2: Số thực",
              questionIds: idsForChapter("g7_c2"),
              questionLimit: 8,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          },
          {
            id: "g7_c3",
            title: "Chương 3: Góc và đường thẳng song song",
            lessons: [
              {
                id: "g7_c3_b8",
                title: "Quiz Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc",
                questionIds: idsForLesson("g7_c3_b8"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g7_c3_b9",
                title: "Quiz Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết",
                questionIds: idsForLesson("g7_c3_b9"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g7_c3_sum",
              title: "Tổng kết Chương 3: Góc và đường thẳng song song",
              questionIds: idsForChapter("g7_c3"),
              questionLimit: 8,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          }
        ],
        multiChapterQuizzes: [
          {
            id: "g7_multi_gk1",
            title: "Quiz tổng hợp Chương 1, 2, 3 — Ôn tập Giữa Học kì I",
            chapterIds: ["g7_c1", "g7_c2", "g7_c3"],
            questionIds: idsForChapters(["g7_c1", "g7_c2", "g7_c3"]),
            questionLimit: 12,
            shuffleQuestions: true,
            shuffleOptions: true,
            enabled: true
          },
          {
            id: "g7_multi_daiso",
            title: "Quiz tổng hợp Đại số 7 (Chương 1 & Chương 2)",
            chapterIds: ["g7_c1", "g7_c2"],
            questionIds: idsForChapters(["g7_c1", "g7_c2"]),
            questionLimit: 10,
            shuffleQuestions: true,
            shuffleOptions: true,
            enabled: true
          }
        ]
      });
    } else if (g === 11) {
      grades.push({
        grade: 11,
        name: "Lớp 11",
        subtitle: "Lượng giác • Dãy số • Thống kê • Hình không gian • Giới hạn • Mũ & Lôgarit",
        chapters: [
          {
            id: "g11_c1",
            title: "Chương 1: Hàm số lượng giác và phương trình lượng giác",
            lessons: [
              {
                id: "g11_c1_b1",
                title: "Quiz Bài 1: Giá trị lượng giác của góc lượng giác",
                questionIds: idsForLesson("g11_c1_b1"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c1_b2",
                title: "Quiz Bài 2: Công thức lượng giác",
                questionIds: idsForLesson("g11_c1_b2"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c1_b3",
                title: "Quiz Bài 3: Hàm số lượng giác",
                questionIds: idsForLesson("g11_c1_b3"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c1_b4",
                title: "Quiz Bài 4: Phương trình lượng giác cơ bản",
                questionIds: idsForLesson("g11_c1_b4"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g11_c1_sum",
              title: "Tổng kết Chương 1: Lượng giác",
              questionIds: idsForChapter("g11_c1"),
              questionLimit: 8,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          },
          {
            id: "g11_c2",
            title: "Chương 2: Dãy số. Cấp số cộng và cấp số nhân",
            lessons: [
              {
                id: "g11_c2_b5",
                title: "Quiz Bài 5: Dãy số",
                questionIds: idsForLesson("g11_c2_b5"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c2_b6",
                title: "Quiz Bài 6: Cấp số cộng",
                questionIds: idsForLesson("g11_c2_b6"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c2_b7",
                title: "Quiz Bài 7: Cấp số nhân",
                questionIds: idsForLesson("g11_c2_b7"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g11_c2_sum",
              title: "Tổng kết Chương 2: Dãy số, CSC & CSN",
              questionIds: idsForChapter("g11_c2"),
              questionLimit: 6,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          },
          {
            id: "g11_c3",
            title: "Chương 3: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
            lessons: [
              {
                id: "g11_c3_b8",
                title: "Quiz Bài 8: Mẫu số liệu ghép nhóm",
                questionIds: idsForLesson("g11_c3_b8"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c3_b9",
                title: "Quiz Bài 9: Các số đặc trưng đo xu thế trung tâm",
                questionIds: idsForLesson("g11_c3_b9"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g11_c3_sum",
              title: "Tổng kết Chương 3: Mẫu số liệu ghép nhóm",
              questionIds: idsForChapter("g11_c3"),
              questionLimit: 6,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          },
          {
            id: "g11_c4",
            title: "Chương 4: Quan hệ song song trong không gian",
            lessons: [
              {
                id: "g11_c4_b10",
                title: "Quiz Bài 10 & 11: Đường thẳng, mặt phẳng và hai đường thẳng song song",
                questionIds: idsForLesson("g11_c4_b10"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c4_b12",
                title: "Quiz Bài 12 & 13: Đường thẳng // mặt phẳng và hai mặt phẳng song song",
                questionIds: idsForLesson("g11_c4_b12"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c4_b14",
                title: "Quiz Bài 14: Phép chiếu song song",
                questionIds: idsForLesson("g11_c4_b14"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g11_c4_sum",
              title: "Tổng kết Chương 4: Quan hệ song song trong không gian",
              questionIds: idsForChapter("g11_c4"),
              questionLimit: 6,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          },
          {
            id: "g11_c5",
            title: "Chương 5: Giới hạn. Hàm số liên tục",
            lessons: [
              {
                id: "g11_c5_b15",
                title: "Quiz Bài 15: Giới hạn của dãy số",
                questionIds: idsForLesson("g11_c5_b15"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c5_b16",
                title: "Quiz Bài 16: Giới hạn của hàm số",
                questionIds: idsForLesson("g11_c5_b16"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c5_b17",
                title: "Quiz Bài 17: Hàm số liên tục",
                questionIds: idsForLesson("g11_c5_b17"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g11_c5_sum",
              title: "Tổng kết Chương 5: Giới hạn & Hàm số liên tục",
              questionIds: idsForChapter("g11_c5"),
              questionLimit: 6,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          },
          {
            id: "g11_c6",
            title: "Chương 6: Hàm số mũ và hàm số lôgarit",
            lessons: [
              {
                id: "g11_c6_b18",
                title: "Quiz Bài 18: Luỹ thừa với số mũ thực",
                questionIds: idsForLesson("g11_c6_b18"),
                questionLimit: 3,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c6_b19",
                title: "Quiz Bài 19: Lôgarit và các quy tắc biến đổi",
                questionIds: idsForLesson("g11_c6_b19"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c6_b20",
                title: "Quiz Bài 20: Hàm số mũ và hàm số lôgarit",
                questionIds: idsForLesson("g11_c6_b20"),
                questionLimit: 4,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              },
              {
                id: "g11_c6_b21",
                title: "Quiz Bài 21: Phương trình, bất phương trình mũ và lôgarit",
                questionIds: idsForLesson("g11_c6_b21"),
                questionLimit: 5,
                shuffleQuestions: true,
                shuffleOptions: true,
                enabled: true
              }
            ],
            summaryQuiz: {
              id: "g11_c6_sum",
              title: "Tổng kết Chương 6: Mũ và Lôgarit",
              questionIds: idsForChapter("g11_c6"),
              questionLimit: 10,
              shuffleQuestions: true,
              shuffleOptions: true,
              enabled: true
            }
          }
        ],
        multiChapterQuizzes: [
          {
            id: "g11_multi_hk1",
            title: "Quiz tổng hợp Học kì I (Chương 1, 2, 3, 4, 5)",
            chapterIds: ["g11_c1", "g11_c2", "g11_c3", "g11_c4", "g11_c5"],
            questionIds: idsForChapters(["g11_c1", "g11_c2", "g11_c3", "g11_c4", "g11_c5"]),
            questionLimit: 12,
            shuffleQuestions: true,
            shuffleOptions: true,
            enabled: true
          },
          {
            id: "g11_multi_all",
            title: "Quiz tổng hợp Đại số & Giải tích 11 (Chương 1, 2, 5, 6)",
            chapterIds: ["g11_c1", "g11_c2", "g11_c5", "g11_c6"],
            questionIds: idsForChapters(["g11_c1", "g11_c2", "g11_c5", "g11_c6"]),
            questionLimit: 15,
            shuffleQuestions: true,
            shuffleOptions: true,
            enabled: true
          }
        ]
      });
    } else {
      grades.push({
        grade: g,
        name: `Lớp ${g}`,
        subtitle: "Đang cập nhật ngân hàng câu hỏi",
        chapters: [],
        multiChapterQuizzes: []
      });
    }
  }

  window.DEFAULT_QUIZ_DB = {
    version: 2,
    grades,
    questionBank: allQuestions
  };
})();
