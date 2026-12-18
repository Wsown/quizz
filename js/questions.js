/**
 * ============================================================================
 * NGÂN HÀNG CÂU HỎI & CẤU TRÚC CHƯƠNG TRÌNH LỚP 1 -> LỚP 12 (questions.js)
 * ============================================================================
 *
 * BỘ DỮ LIỆU TÍCH HỢP SẴN (234 CÂU HỎI ĐÃ KIỂM ĐỊNH):
 * - Lớp 7:  3 Chương • 8 Bài học • 40 câu hỏi (Số hữu tỉ, Số thực, Hình học)
 * - Lớp 11: Đầy đủ 9 Chương • 33 Bài học (Bài 1 -> Bài 33) • 194 câu hỏi
 *   bám sát SGK Toán 11 Tập 1 & Tập 2 (Kết nối tri thức với cuộc sống)
 *   cùng các đề kiểm tra và chuyên đề Lôgarit.
 *
 * TÀI KHOẢN GIA SƯ MẶC ĐỊNH:
 * - Tên đăng nhập: giasu
 * - Mật khẩu:      123456
 *
 * HƯỚNG DẪN DÀNH CHO GIA SƯ:
 * Đăng nhập chế độ Gia sư ngay trên trang web để tích chọn câu hỏi, chỉnh số câu
 * cho từng bài, tự thêm câu hỏi mới và bấm "Tải file questions.js" để cập nhật!
 * ============================================================================
 */

window.TUTOR_DEFAULT_AUTH = {
  "username": "giasu",
  "password": "123456"
};

window.DEFAULT_QUIZ_DB = {
  "version": 3,
  "grades": [
    {
      "grade": 1,
      "name": "Lớp 1",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 2,
      "name": "Lớp 2",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 3,
      "name": "Lớp 3",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 4,
      "name": "Lớp 4",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 5,
      "name": "Lớp 5",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 6,
      "name": "Lớp 6",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 7,
      "name": "Lớp 7",
      "subtitle": "Số hữu tỉ • Số thực • Hình học phẳng",
      "chapters": [
        {
          "id": "g7_c1",
          "title": "Chương 1: Số hữu tỉ",
          "lessons": [
            {
              "id": "g7_c1_b1",
              "title": "Quiz Bài 1: Tập hợp các số hữu tỉ",
              "questionIds": [
                "g7_c1_b1_q1",
                "g7_c1_b1_q2",
                "g7_c1_b1_q3",
                "g7_c1_b1_q4",
                "g7_c1_b1_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g7_c1_b2",
              "title": "Quiz Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
              "questionIds": [
                "g7_c1_b2_q1",
                "g7_c1_b2_q2",
                "g7_c1_b2_q3",
                "g7_c1_b2_q4",
                "g7_c1_b2_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g7_c1_b3",
              "title": "Quiz Bài 3: Luỹ thừa với số mũ tự nhiên của một số hữu tỉ",
              "questionIds": [
                "g7_c1_b3_q1",
                "g7_c1_b3_q2",
                "g7_c1_b3_q3",
                "g7_c1_b3_q4",
                "g7_c1_b3_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g7_c1_b4",
              "title": "Quiz Bài 4: Thứ tự thực hiện phép tính. Quy tắc chuyển vế",
              "questionIds": [
                "g7_c1_b4_q1",
                "g7_c1_b4_q2",
                "g7_c1_b4_q3",
                "g7_c1_b4_q4",
                "g7_c1_b4_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g7_c1_sum",
            "title": "Tổng kết Chương 1: Số hữu tỉ",
            "questionIds": [
              "g7_c1_b1_q1",
              "g7_c1_b1_q2",
              "g7_c1_b1_q3",
              "g7_c1_b1_q4",
              "g7_c1_b1_q5",
              "g7_c1_b2_q1",
              "g7_c1_b2_q2",
              "g7_c1_b2_q3",
              "g7_c1_b2_q4",
              "g7_c1_b2_q5",
              "g7_c1_b3_q1",
              "g7_c1_b3_q2",
              "g7_c1_b3_q3",
              "g7_c1_b3_q4",
              "g7_c1_b3_q5",
              "g7_c1_b4_q1",
              "g7_c1_b4_q2",
              "g7_c1_b4_q3",
              "g7_c1_b4_q4",
              "g7_c1_b4_q5"
            ],
            "questionLimit": 10,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g7_c2",
          "title": "Chương 2: Số thực",
          "lessons": [
            {
              "id": "g7_c2_b5",
              "title": "Quiz Bài 5: Làm quen với số thập phân vô hạn tuần hoàn",
              "questionIds": [
                "g7_c2_b5_q1",
                "g7_c2_b5_q2",
                "g7_c2_b5_q3",
                "g7_c2_b5_q4",
                "g7_c2_b5_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g7_c2_b6",
              "title": "Quiz Bài 6: Số vô tỉ. Căn bậc hai số học",
              "questionIds": [
                "g7_c2_b6_q1",
                "g7_c2_b6_q2",
                "g7_c2_b6_q3",
                "g7_c2_b6_q4",
                "g7_c2_b6_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g7_c2_sum",
            "title": "Tổng kết Chương 2: Số thực",
            "questionIds": [
              "g7_c2_b5_q1",
              "g7_c2_b5_q2",
              "g7_c2_b5_q3",
              "g7_c2_b5_q4",
              "g7_c2_b5_q5",
              "g7_c2_b6_q1",
              "g7_c2_b6_q2",
              "g7_c2_b6_q3",
              "g7_c2_b6_q4",
              "g7_c2_b6_q5"
            ],
            "questionLimit": 8,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g7_c3",
          "title": "Chương 3: Góc và đường thẳng song song",
          "lessons": [
            {
              "id": "g7_c3_b8",
              "title": "Quiz Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc",
              "questionIds": [
                "g7_c3_b8_q1",
                "g7_c3_b8_q2",
                "g7_c3_b8_q3",
                "g7_c3_b8_q4",
                "g7_c3_b8_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g7_c3_b9",
              "title": "Quiz Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết",
              "questionIds": [
                "g7_c3_b9_q1",
                "g7_c3_b9_q2",
                "g7_c3_b9_q3",
                "g7_c3_b9_q4",
                "g7_c3_b9_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g7_c3_sum",
            "title": "Tổng kết Chương 3: Góc và đường thẳng song song",
            "questionIds": [
              "g7_c3_b8_q1",
              "g7_c3_b8_q2",
              "g7_c3_b8_q3",
              "g7_c3_b8_q4",
              "g7_c3_b8_q5",
              "g7_c3_b9_q1",
              "g7_c3_b9_q2",
              "g7_c3_b9_q3",
              "g7_c3_b9_q4",
              "g7_c3_b9_q5"
            ],
            "questionLimit": 8,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        }
      ],
      "multiChapterQuizzes": [
        {
          "id": "g7_multi_gk1",
          "title": "Quiz tổng hợp Chương 1, 2, 3 — Ôn tập Giữa Học kì I",
          "chapterIds": [
            "g7_c1",
            "g7_c2",
            "g7_c3"
          ],
          "questionIds": [
            "g7_c1_b1_q1",
            "g7_c1_b1_q2",
            "g7_c1_b1_q3",
            "g7_c1_b1_q4",
            "g7_c1_b1_q5",
            "g7_c1_b2_q1",
            "g7_c1_b2_q2",
            "g7_c1_b2_q3",
            "g7_c1_b2_q4",
            "g7_c1_b2_q5",
            "g7_c1_b3_q1",
            "g7_c1_b3_q2",
            "g7_c1_b3_q3",
            "g7_c1_b3_q4",
            "g7_c1_b3_q5",
            "g7_c1_b4_q1",
            "g7_c1_b4_q2",
            "g7_c1_b4_q3",
            "g7_c1_b4_q4",
            "g7_c1_b4_q5",
            "g7_c2_b5_q1",
            "g7_c2_b5_q2",
            "g7_c2_b5_q3",
            "g7_c2_b5_q4",
            "g7_c2_b5_q5",
            "g7_c2_b6_q1",
            "g7_c2_b6_q2",
            "g7_c2_b6_q3",
            "g7_c2_b6_q4",
            "g7_c2_b6_q5",
            "g7_c3_b8_q1",
            "g7_c3_b8_q2",
            "g7_c3_b8_q3",
            "g7_c3_b8_q4",
            "g7_c3_b8_q5",
            "g7_c3_b9_q1",
            "g7_c3_b9_q2",
            "g7_c3_b9_q3",
            "g7_c3_b9_q4",
            "g7_c3_b9_q5"
          ],
          "questionLimit": 12,
          "shuffleQuestions": true,
          "shuffleOptions": true,
          "enabled": true
        },
        {
          "id": "g7_multi_daiso",
          "title": "Quiz tổng hợp Đại số 7 (Chương 1 & Chương 2)",
          "chapterIds": [
            "g7_c1",
            "g7_c2"
          ],
          "questionIds": [
            "g7_c1_b1_q1",
            "g7_c1_b1_q2",
            "g7_c1_b1_q3",
            "g7_c1_b1_q4",
            "g7_c1_b1_q5",
            "g7_c1_b2_q1",
            "g7_c1_b2_q2",
            "g7_c1_b2_q3",
            "g7_c1_b2_q4",
            "g7_c1_b2_q5",
            "g7_c1_b3_q1",
            "g7_c1_b3_q2",
            "g7_c1_b3_q3",
            "g7_c1_b3_q4",
            "g7_c1_b3_q5",
            "g7_c1_b4_q1",
            "g7_c1_b4_q2",
            "g7_c1_b4_q3",
            "g7_c1_b4_q4",
            "g7_c1_b4_q5",
            "g7_c2_b5_q1",
            "g7_c2_b5_q2",
            "g7_c2_b5_q3",
            "g7_c2_b5_q4",
            "g7_c2_b5_q5",
            "g7_c2_b6_q1",
            "g7_c2_b6_q2",
            "g7_c2_b6_q3",
            "g7_c2_b6_q4",
            "g7_c2_b6_q5"
          ],
          "questionLimit": 10,
          "shuffleQuestions": true,
          "shuffleOptions": true,
          "enabled": true
        }
      ]
    },
    {
      "grade": 8,
      "name": "Lớp 8",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 9,
      "name": "Lớp 9",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 10,
      "name": "Lớp 10",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    },
    {
      "grade": 11,
      "name": "Lớp 11",
      "subtitle": "Đầy đủ 9 Chương • 33 Bài học (SGK Toán 11 Tập 1 & Tập 2 — Kết nối tri thức)",
      "chapters": [
        {
          "id": "g11_c1",
          "title": "Chương 1: Hàm số lượng giác và phương trình lượng giác",
          "lessons": [
            {
              "id": "g11_c1_b1",
              "title": "Quiz Bài 1: Giá trị lượng giác của góc lượng giác",
              "questionIds": [
                "g11_c1_b1_q1",
                "g11_c1_b1_q2",
                "g11_c1_b1_q3",
                "g11_c1_b1_q4",
                "g11_c1_b1_q5",
                "g11_c1_b1_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c1_b2",
              "title": "Quiz Bài 2: Công thức lượng giác",
              "questionIds": [
                "g11_c1_b2_q1",
                "g11_c1_b2_q2",
                "g11_c1_b2_q3",
                "g11_c1_b2_q4",
                "g11_c1_b2_q5",
                "g11_c1_b2_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c1_b3",
              "title": "Quiz Bài 3: Hàm số lượng giác",
              "questionIds": [
                "g11_c1_b3_q1",
                "g11_c1_b3_q2",
                "g11_c1_b3_q3",
                "g11_c1_b3_q4",
                "g11_c1_b3_q5",
                "g11_c1_b3_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c1_b4",
              "title": "Quiz Bài 4: Phương trình lượng giác cơ bản",
              "questionIds": [
                "g11_c1_b4_q1",
                "g11_c1_b4_q2",
                "g11_c1_b4_q3",
                "g11_c1_b4_q4",
                "g11_c1_b4_q5",
                "g11_c1_b4_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c1_sum",
            "title": "Tổng kết Chương 1: Hàm số lượng giác & PT lượng giác",
            "questionIds": [
              "g11_c1_b1_q1",
              "g11_c1_b1_q2",
              "g11_c1_b1_q3",
              "g11_c1_b1_q4",
              "g11_c1_b1_q5",
              "g11_c1_b1_q6",
              "g11_c1_b2_q1",
              "g11_c1_b2_q2",
              "g11_c1_b2_q3",
              "g11_c1_b2_q4",
              "g11_c1_b2_q5",
              "g11_c1_b2_q6",
              "g11_c1_b3_q1",
              "g11_c1_b3_q2",
              "g11_c1_b3_q3",
              "g11_c1_b3_q4",
              "g11_c1_b3_q5",
              "g11_c1_b3_q6",
              "g11_c1_b4_q1",
              "g11_c1_b4_q2",
              "g11_c1_b4_q3",
              "g11_c1_b4_q4",
              "g11_c1_b4_q5",
              "g11_c1_b4_q6"
            ],
            "questionLimit": 10,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c2",
          "title": "Chương 2: Dãy số. Cấp số cộng và cấp số nhân",
          "lessons": [
            {
              "id": "g11_c2_b5",
              "title": "Quiz Bài 5: Dãy số",
              "questionIds": [
                "g11_c2_b5_q1",
                "g11_c2_b5_q2",
                "g11_c2_b5_q3",
                "g11_c2_b5_q4",
                "g11_c2_b5_q5",
                "g11_c2_b5_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c2_b6",
              "title": "Quiz Bài 6: Cấp số cộng",
              "questionIds": [
                "g11_c2_b6_q1",
                "g11_c2_b6_q2",
                "g11_c2_b6_q3",
                "g11_c2_b6_q4",
                "g11_c2_b6_q5",
                "g11_c2_b6_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c2_b7",
              "title": "Quiz Bài 7: Cấp số nhân",
              "questionIds": [
                "g11_c2_b7_q1",
                "g11_c2_b7_q2",
                "g11_c2_b7_q3",
                "g11_c2_b7_q4",
                "g11_c2_b7_q5",
                "g11_c2_b7_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c2_sum",
            "title": "Tổng kết Chương 2: Dãy số, Cấp số cộng & Cấp số nhân",
            "questionIds": [
              "g11_c2_b5_q1",
              "g11_c2_b5_q2",
              "g11_c2_b5_q3",
              "g11_c2_b5_q4",
              "g11_c2_b5_q5",
              "g11_c2_b5_q6",
              "g11_c2_b6_q1",
              "g11_c2_b6_q2",
              "g11_c2_b6_q3",
              "g11_c2_b6_q4",
              "g11_c2_b6_q5",
              "g11_c2_b6_q6",
              "g11_c2_b7_q1",
              "g11_c2_b7_q2",
              "g11_c2_b7_q3",
              "g11_c2_b7_q4",
              "g11_c2_b7_q5",
              "g11_c2_b7_q6"
            ],
            "questionLimit": 10,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c3",
          "title": "Chương 3: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
          "lessons": [
            {
              "id": "g11_c3_b8",
              "title": "Quiz Bài 8: Mẫu số liệu ghép nhóm",
              "questionIds": [
                "g11_c3_b8_q1",
                "g11_c3_b8_q2",
                "g11_c3_b8_q3",
                "g11_c3_b8_q4",
                "g11_c3_b8_q5",
                "g11_c3_b8_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c3_b9",
              "title": "Quiz Bài 9: Các số đặc trưng đo xu thế trung tâm",
              "questionIds": [
                "g11_c3_b9_q1",
                "g11_c3_b9_q2",
                "g11_c3_b9_q3",
                "g11_c3_b9_q4",
                "g11_c3_b9_q5",
                "g11_c3_b9_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c3_sum",
            "title": "Tổng kết Chương 3: Mẫu số liệu ghép nhóm",
            "questionIds": [
              "g11_c3_b8_q1",
              "g11_c3_b8_q2",
              "g11_c3_b8_q3",
              "g11_c3_b8_q4",
              "g11_c3_b8_q5",
              "g11_c3_b8_q6",
              "g11_c3_b9_q1",
              "g11_c3_b9_q2",
              "g11_c3_b9_q3",
              "g11_c3_b9_q4",
              "g11_c3_b9_q5",
              "g11_c3_b9_q6"
            ],
            "questionLimit": 8,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c4",
          "title": "Chương 4: Quan hệ song song trong không gian",
          "lessons": [
            {
              "id": "g11_c4_b10",
              "title": "Quiz Bài 10: Đường thẳng và mặt phẳng trong không gian",
              "questionIds": [
                "g11_c4_b10_q1",
                "g11_c4_b10_q2",
                "g11_c4_b10_q3",
                "g11_c4_b10_q4",
                "g11_c4_b10_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c4_b11",
              "title": "Quiz Bài 11: Hai đường thẳng song song",
              "questionIds": [
                "g11_c4_b11_q1",
                "g11_c4_b11_q2",
                "g11_c4_b11_q3",
                "g11_c4_b11_q4",
                "g11_c4_b11_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c4_b12",
              "title": "Quiz Bài 12: Đường thẳng và mặt phẳng song song",
              "questionIds": [
                "g11_c4_b12_q1",
                "g11_c4_b12_q2",
                "g11_c4_b12_q3",
                "g11_c4_b12_q4",
                "g11_c4_b12_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c4_b13",
              "title": "Quiz Bài 13: Hai mặt phẳng song song",
              "questionIds": [
                "g11_c4_b13_q1",
                "g11_c4_b13_q2",
                "g11_c4_b13_q3",
                "g11_c4_b13_q4",
                "g11_c4_b13_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c4_b14",
              "title": "Quiz Bài 14: Phép chiếu song song",
              "questionIds": [
                "g11_c4_b14_q1",
                "g11_c4_b14_q2",
                "g11_c4_b14_q3",
                "g11_c4_b14_q4",
                "g11_c4_b14_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c4_sum",
            "title": "Tổng kết Chương 4: Quan hệ song song trong không gian",
            "questionIds": [
              "g11_c4_b10_q1",
              "g11_c4_b10_q2",
              "g11_c4_b10_q3",
              "g11_c4_b10_q4",
              "g11_c4_b10_q5",
              "g11_c4_b11_q1",
              "g11_c4_b11_q2",
              "g11_c4_b11_q3",
              "g11_c4_b11_q4",
              "g11_c4_b11_q5",
              "g11_c4_b12_q1",
              "g11_c4_b12_q2",
              "g11_c4_b12_q3",
              "g11_c4_b12_q4",
              "g11_c4_b12_q5",
              "g11_c4_b13_q1",
              "g11_c4_b13_q2",
              "g11_c4_b13_q3",
              "g11_c4_b13_q4",
              "g11_c4_b13_q5",
              "g11_c4_b14_q1",
              "g11_c4_b14_q2",
              "g11_c4_b14_q3",
              "g11_c4_b14_q4",
              "g11_c4_b14_q5"
            ],
            "questionLimit": 10,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c5",
          "title": "Chương 5: Giới hạn. Hàm số liên tục",
          "lessons": [
            {
              "id": "g11_c5_b15",
              "title": "Quiz Bài 15: Giới hạn của dãy số",
              "questionIds": [
                "g11_c5_b15_q1",
                "g11_c5_b15_q2",
                "g11_c5_b15_q3",
                "g11_c5_b15_q4",
                "g11_c5_b15_q5",
                "g11_c5_b15_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c5_b16",
              "title": "Quiz Bài 16: Giới hạn của hàm số",
              "questionIds": [
                "g11_c5_b16_q1",
                "g11_c5_b16_q2",
                "g11_c5_b16_q3",
                "g11_c5_b16_q4",
                "g11_c5_b16_q5",
                "g11_c5_b16_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c5_b17",
              "title": "Quiz Bài 17: Hàm số liên tục",
              "questionIds": [
                "g11_c5_b17_q1",
                "g11_c5_b17_q2",
                "g11_c5_b17_q3",
                "g11_c5_b17_q4",
                "g11_c5_b17_q5",
                "g11_c5_b17_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c5_sum",
            "title": "Tổng kết Chương 5: Giới hạn & Hàm số liên tục",
            "questionIds": [
              "g11_c5_b15_q1",
              "g11_c5_b15_q2",
              "g11_c5_b15_q3",
              "g11_c5_b15_q4",
              "g11_c5_b15_q5",
              "g11_c5_b15_q6",
              "g11_c5_b16_q1",
              "g11_c5_b16_q2",
              "g11_c5_b16_q3",
              "g11_c5_b16_q4",
              "g11_c5_b16_q5",
              "g11_c5_b16_q6",
              "g11_c5_b17_q1",
              "g11_c5_b17_q2",
              "g11_c5_b17_q3",
              "g11_c5_b17_q4",
              "g11_c5_b17_q5",
              "g11_c5_b17_q6"
            ],
            "questionLimit": 10,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c6",
          "title": "Chương 6: Hàm số mũ và hàm số lôgarit",
          "lessons": [
            {
              "id": "g11_c6_b18",
              "title": "Quiz Bài 18: Luỹ thừa với số mũ thực",
              "questionIds": [
                "g11_c6_b18_q1",
                "g11_c6_b18_q2",
                "g11_c6_b18_q3",
                "g11_c6_b18_q4",
                "g11_c6_b18_q5",
                "g11_c6_b18_q6",
                "g11_c6_b18_q7",
                "g11_c6_b18_q8"
              ],
              "questionLimit": 8,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c6_b19",
              "title": "Quiz Bài 19: Lôgarit",
              "questionIds": [
                "g11_c6_b19_q1",
                "g11_c6_b19_q2",
                "g11_c6_b19_q3",
                "g11_c6_b19_q4",
                "g11_c6_b19_q5",
                "g11_c6_b19_q6",
                "g11_c6_b19_q7",
                "g11_c6_b19_q8",
                "g11_c6_b19_q9",
                "g11_c6_b19_q10"
              ],
              "questionLimit": 10,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c6_b20",
              "title": "Quiz Bài 20: Hàm số mũ và hàm số lôgarit",
              "questionIds": [
                "g11_c6_b20_q1",
                "g11_c6_b20_q2",
                "g11_c6_b20_q3",
                "g11_c6_b20_q4",
                "g11_c6_b20_q5",
                "g11_c6_b20_q6",
                "g11_c6_b20_q7",
                "g11_c6_b20_q8"
              ],
              "questionLimit": 8,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c6_b21",
              "title": "Quiz Bài 21: Phương trình, bất phương trình mũ và lôgarit",
              "questionIds": [
                "g11_c6_b21_q1",
                "g11_c6_b21_q2",
                "g11_c6_b21_q3",
                "g11_c6_b21_q4",
                "g11_c6_b21_q5",
                "g11_c6_b21_q6",
                "g11_c6_b21_q7",
                "g11_c6_b21_q8",
                "g11_c6_b21_q9",
                "g11_c6_b21_q10"
              ],
              "questionLimit": 10,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c6_sum",
            "title": "Tổng kết Chương 6: Hàm số mũ và hàm số lôgarit",
            "questionIds": [
              "g11_c6_b18_q1",
              "g11_c6_b18_q2",
              "g11_c6_b18_q3",
              "g11_c6_b18_q4",
              "g11_c6_b18_q5",
              "g11_c6_b18_q6",
              "g11_c6_b18_q7",
              "g11_c6_b18_q8",
              "g11_c6_b19_q1",
              "g11_c6_b19_q2",
              "g11_c6_b19_q3",
              "g11_c6_b19_q4",
              "g11_c6_b19_q5",
              "g11_c6_b19_q6",
              "g11_c6_b19_q7",
              "g11_c6_b19_q8",
              "g11_c6_b19_q9",
              "g11_c6_b19_q10",
              "g11_c6_b20_q1",
              "g11_c6_b20_q2",
              "g11_c6_b20_q3",
              "g11_c6_b20_q4",
              "g11_c6_b20_q5",
              "g11_c6_b20_q6",
              "g11_c6_b20_q7",
              "g11_c6_b20_q8",
              "g11_c6_b21_q1",
              "g11_c6_b21_q2",
              "g11_c6_b21_q3",
              "g11_c6_b21_q4",
              "g11_c6_b21_q5",
              "g11_c6_b21_q6",
              "g11_c6_b21_q7",
              "g11_c6_b21_q8",
              "g11_c6_b21_q9",
              "g11_c6_b21_q10"
            ],
            "questionLimit": 12,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c7",
          "title": "Chương 7: Quan hệ vuông góc trong không gian",
          "lessons": [
            {
              "id": "g11_c7_b22",
              "title": "Quiz Bài 22: Hai đường thẳng vuông góc",
              "questionIds": [
                "g11_c7_b22_q1",
                "g11_c7_b22_q2",
                "g11_c7_b22_q3",
                "g11_c7_b22_q4",
                "g11_c7_b22_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c7_b23",
              "title": "Quiz Bài 23: Đường thẳng vuông góc với mặt phẳng",
              "questionIds": [
                "g11_c7_b23_q1",
                "g11_c7_b23_q2",
                "g11_c7_b23_q3",
                "g11_c7_b23_q4",
                "g11_c7_b23_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c7_b24",
              "title": "Quiz Bài 24: Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng",
              "questionIds": [
                "g11_c7_b24_q1",
                "g11_c7_b24_q2",
                "g11_c7_b24_q3",
                "g11_c7_b24_q4",
                "g11_c7_b24_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c7_b25",
              "title": "Quiz Bài 25: Hai mặt phẳng vuông góc",
              "questionIds": [
                "g11_c7_b25_q1",
                "g11_c7_b25_q2",
                "g11_c7_b25_q3",
                "g11_c7_b25_q4",
                "g11_c7_b25_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c7_b26",
              "title": "Quiz Bài 26: Khoảng cách",
              "questionIds": [
                "g11_c7_b26_q1",
                "g11_c7_b26_q2",
                "g11_c7_b26_q3",
                "g11_c7_b26_q4",
                "g11_c7_b26_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c7_b27",
              "title": "Quiz Bài 27: Thể tích",
              "questionIds": [
                "g11_c7_b27_q1",
                "g11_c7_b27_q2",
                "g11_c7_b27_q3",
                "g11_c7_b27_q4",
                "g11_c7_b27_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c7_sum",
            "title": "Tổng kết Chương 7: Quan hệ vuông góc trong không gian",
            "questionIds": [
              "g11_c7_b22_q1",
              "g11_c7_b22_q2",
              "g11_c7_b22_q3",
              "g11_c7_b22_q4",
              "g11_c7_b22_q5",
              "g11_c7_b23_q1",
              "g11_c7_b23_q2",
              "g11_c7_b23_q3",
              "g11_c7_b23_q4",
              "g11_c7_b23_q5",
              "g11_c7_b24_q1",
              "g11_c7_b24_q2",
              "g11_c7_b24_q3",
              "g11_c7_b24_q4",
              "g11_c7_b24_q5",
              "g11_c7_b25_q1",
              "g11_c7_b25_q2",
              "g11_c7_b25_q3",
              "g11_c7_b25_q4",
              "g11_c7_b25_q5",
              "g11_c7_b26_q1",
              "g11_c7_b26_q2",
              "g11_c7_b26_q3",
              "g11_c7_b26_q4",
              "g11_c7_b26_q5",
              "g11_c7_b27_q1",
              "g11_c7_b27_q2",
              "g11_c7_b27_q3",
              "g11_c7_b27_q4",
              "g11_c7_b27_q5"
            ],
            "questionLimit": 12,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c8",
          "title": "Chương 8: Các quy tắc tính xác suất",
          "lessons": [
            {
              "id": "g11_c8_b28",
              "title": "Quiz Bài 28: Biến cố hợp, biến cố giao, biến cố độc lập",
              "questionIds": [
                "g11_c8_b28_q1",
                "g11_c8_b28_q2",
                "g11_c8_b28_q3",
                "g11_c8_b28_q4",
                "g11_c8_b28_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c8_b29",
              "title": "Quiz Bài 29: Công thức cộng xác suất",
              "questionIds": [
                "g11_c8_b29_q1",
                "g11_c8_b29_q2",
                "g11_c8_b29_q3",
                "g11_c8_b29_q4",
                "g11_c8_b29_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c8_b30",
              "title": "Quiz Bài 30: Công thức nhân xác suất cho hai biến cố độc lập",
              "questionIds": [
                "g11_c8_b30_q1",
                "g11_c8_b30_q2",
                "g11_c8_b30_q3",
                "g11_c8_b30_q4",
                "g11_c8_b30_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c8_sum",
            "title": "Tổng kết Chương 8: Các quy tắc tính xác suất",
            "questionIds": [
              "g11_c8_b28_q1",
              "g11_c8_b28_q2",
              "g11_c8_b28_q3",
              "g11_c8_b28_q4",
              "g11_c8_b28_q5",
              "g11_c8_b29_q1",
              "g11_c8_b29_q2",
              "g11_c8_b29_q3",
              "g11_c8_b29_q4",
              "g11_c8_b29_q5",
              "g11_c8_b30_q1",
              "g11_c8_b30_q2",
              "g11_c8_b30_q3",
              "g11_c8_b30_q4",
              "g11_c8_b30_q5"
            ],
            "questionLimit": 10,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        },
        {
          "id": "g11_c9",
          "title": "Chương 9: Đạo hàm",
          "lessons": [
            {
              "id": "g11_c9_b31",
              "title": "Quiz Bài 31: Định nghĩa và ý nghĩa của đạo hàm",
              "questionIds": [
                "g11_c9_b31_q1",
                "g11_c9_b31_q2",
                "g11_c9_b31_q3",
                "g11_c9_b31_q4",
                "g11_c9_b31_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c9_b32",
              "title": "Quiz Bài 32: Các quy tắc tính đạo hàm",
              "questionIds": [
                "g11_c9_b32_q1",
                "g11_c9_b32_q2",
                "g11_c9_b32_q3",
                "g11_c9_b32_q4",
                "g11_c9_b32_q5",
                "g11_c9_b32_q6"
              ],
              "questionLimit": 6,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            },
            {
              "id": "g11_c9_b33",
              "title": "Quiz Bài 33: Đạo hàm cấp hai",
              "questionIds": [
                "g11_c9_b33_q1",
                "g11_c9_b33_q2",
                "g11_c9_b33_q3",
                "g11_c9_b33_q4",
                "g11_c9_b33_q5"
              ],
              "questionLimit": 5,
              "shuffleQuestions": true,
              "shuffleOptions": true,
              "enabled": true
            }
          ],
          "summaryQuiz": {
            "id": "g11_c9_sum",
            "title": "Tổng kết Chương 9: Đạo hàm",
            "questionIds": [
              "g11_c9_b31_q1",
              "g11_c9_b31_q2",
              "g11_c9_b31_q3",
              "g11_c9_b31_q4",
              "g11_c9_b31_q5",
              "g11_c9_b32_q1",
              "g11_c9_b32_q2",
              "g11_c9_b32_q3",
              "g11_c9_b32_q4",
              "g11_c9_b32_q5",
              "g11_c9_b32_q6",
              "g11_c9_b33_q1",
              "g11_c9_b33_q2",
              "g11_c9_b33_q3",
              "g11_c9_b33_q4",
              "g11_c9_b33_q5"
            ],
            "questionLimit": 10,
            "shuffleQuestions": true,
            "shuffleOptions": true,
            "enabled": true
          }
        }
      ],
      "multiChapterQuizzes": [
        {
          "id": "g11_multi_gk1",
          "title": "Quiz tổng hợp Giữa Học kì I (Chương 1, 2, 4)",
          "chapterIds": [
            "g11_c1",
            "g11_c2",
            "g11_c4"
          ],
          "questionIds": [
            "g11_c1_b1_q1",
            "g11_c1_b1_q2",
            "g11_c1_b1_q3",
            "g11_c1_b1_q4",
            "g11_c1_b1_q5",
            "g11_c1_b1_q6",
            "g11_c1_b2_q1",
            "g11_c1_b2_q2",
            "g11_c1_b2_q3",
            "g11_c1_b2_q4",
            "g11_c1_b2_q5",
            "g11_c1_b2_q6",
            "g11_c1_b3_q1",
            "g11_c1_b3_q2",
            "g11_c1_b3_q3",
            "g11_c1_b3_q4",
            "g11_c1_b3_q5",
            "g11_c1_b3_q6",
            "g11_c1_b4_q1",
            "g11_c1_b4_q2",
            "g11_c1_b4_q3",
            "g11_c1_b4_q4",
            "g11_c1_b4_q5",
            "g11_c1_b4_q6",
            "g11_c2_b5_q1",
            "g11_c2_b5_q2",
            "g11_c2_b5_q3",
            "g11_c2_b5_q4",
            "g11_c2_b5_q5",
            "g11_c2_b5_q6",
            "g11_c2_b6_q1",
            "g11_c2_b6_q2",
            "g11_c2_b6_q3",
            "g11_c2_b6_q4",
            "g11_c2_b6_q5",
            "g11_c2_b6_q6",
            "g11_c2_b7_q1",
            "g11_c2_b7_q2",
            "g11_c2_b7_q3",
            "g11_c2_b7_q4",
            "g11_c2_b7_q5",
            "g11_c2_b7_q6",
            "g11_c4_b10_q1",
            "g11_c4_b10_q2",
            "g11_c4_b10_q3",
            "g11_c4_b10_q4",
            "g11_c4_b10_q5",
            "g11_c4_b11_q1",
            "g11_c4_b11_q2",
            "g11_c4_b11_q3",
            "g11_c4_b11_q4",
            "g11_c4_b11_q5",
            "g11_c4_b12_q1",
            "g11_c4_b12_q2",
            "g11_c4_b12_q3",
            "g11_c4_b12_q4",
            "g11_c4_b12_q5",
            "g11_c4_b13_q1",
            "g11_c4_b13_q2",
            "g11_c4_b13_q3",
            "g11_c4_b13_q4",
            "g11_c4_b13_q5",
            "g11_c4_b14_q1",
            "g11_c4_b14_q2",
            "g11_c4_b14_q3",
            "g11_c4_b14_q4",
            "g11_c4_b14_q5"
          ],
          "questionLimit": 12,
          "shuffleQuestions": true,
          "shuffleOptions": true,
          "enabled": true
        },
        {
          "id": "g11_multi_hk1",
          "title": "Quiz tổng hợp Cuối Học kì I — Tập 1 (Chương 1, 2, 3, 4, 5)",
          "chapterIds": [
            "g11_c1",
            "g11_c2",
            "g11_c3",
            "g11_c4",
            "g11_c5"
          ],
          "questionIds": [
            "g11_c1_b1_q1",
            "g11_c1_b1_q2",
            "g11_c1_b1_q3",
            "g11_c1_b1_q4",
            "g11_c1_b1_q5",
            "g11_c1_b1_q6",
            "g11_c1_b2_q1",
            "g11_c1_b2_q2",
            "g11_c1_b2_q3",
            "g11_c1_b2_q4",
            "g11_c1_b2_q5",
            "g11_c1_b2_q6",
            "g11_c1_b3_q1",
            "g11_c1_b3_q2",
            "g11_c1_b3_q3",
            "g11_c1_b3_q4",
            "g11_c1_b3_q5",
            "g11_c1_b3_q6",
            "g11_c1_b4_q1",
            "g11_c1_b4_q2",
            "g11_c1_b4_q3",
            "g11_c1_b4_q4",
            "g11_c1_b4_q5",
            "g11_c1_b4_q6",
            "g11_c2_b5_q1",
            "g11_c2_b5_q2",
            "g11_c2_b5_q3",
            "g11_c2_b5_q4",
            "g11_c2_b5_q5",
            "g11_c2_b5_q6",
            "g11_c2_b6_q1",
            "g11_c2_b6_q2",
            "g11_c2_b6_q3",
            "g11_c2_b6_q4",
            "g11_c2_b6_q5",
            "g11_c2_b6_q6",
            "g11_c2_b7_q1",
            "g11_c2_b7_q2",
            "g11_c2_b7_q3",
            "g11_c2_b7_q4",
            "g11_c2_b7_q5",
            "g11_c2_b7_q6",
            "g11_c3_b8_q1",
            "g11_c3_b8_q2",
            "g11_c3_b8_q3",
            "g11_c3_b8_q4",
            "g11_c3_b8_q5",
            "g11_c3_b8_q6",
            "g11_c3_b9_q1",
            "g11_c3_b9_q2",
            "g11_c3_b9_q3",
            "g11_c3_b9_q4",
            "g11_c3_b9_q5",
            "g11_c3_b9_q6",
            "g11_c4_b10_q1",
            "g11_c4_b10_q2",
            "g11_c4_b10_q3",
            "g11_c4_b10_q4",
            "g11_c4_b10_q5",
            "g11_c4_b11_q1",
            "g11_c4_b11_q2",
            "g11_c4_b11_q3",
            "g11_c4_b11_q4",
            "g11_c4_b11_q5",
            "g11_c4_b12_q1",
            "g11_c4_b12_q2",
            "g11_c4_b12_q3",
            "g11_c4_b12_q4",
            "g11_c4_b12_q5",
            "g11_c4_b13_q1",
            "g11_c4_b13_q2",
            "g11_c4_b13_q3",
            "g11_c4_b13_q4",
            "g11_c4_b13_q5",
            "g11_c4_b14_q1",
            "g11_c4_b14_q2",
            "g11_c4_b14_q3",
            "g11_c4_b14_q4",
            "g11_c4_b14_q5",
            "g11_c5_b15_q1",
            "g11_c5_b15_q2",
            "g11_c5_b15_q3",
            "g11_c5_b15_q4",
            "g11_c5_b15_q5",
            "g11_c5_b15_q6",
            "g11_c5_b16_q1",
            "g11_c5_b16_q2",
            "g11_c5_b16_q3",
            "g11_c5_b16_q4",
            "g11_c5_b16_q5",
            "g11_c5_b16_q6",
            "g11_c5_b17_q1",
            "g11_c5_b17_q2",
            "g11_c5_b17_q3",
            "g11_c5_b17_q4",
            "g11_c5_b17_q5",
            "g11_c5_b17_q6"
          ],
          "questionLimit": 15,
          "shuffleQuestions": true,
          "shuffleOptions": true,
          "enabled": true
        },
        {
          "id": "g11_multi_gk2",
          "title": "Quiz tổng hợp Giữa Học kì II (Chương 6 & Chương 7)",
          "chapterIds": [
            "g11_c6",
            "g11_c7"
          ],
          "questionIds": [
            "g11_c6_b18_q1",
            "g11_c6_b18_q2",
            "g11_c6_b18_q3",
            "g11_c6_b18_q4",
            "g11_c6_b18_q5",
            "g11_c6_b18_q6",
            "g11_c6_b18_q7",
            "g11_c6_b18_q8",
            "g11_c6_b19_q1",
            "g11_c6_b19_q2",
            "g11_c6_b19_q3",
            "g11_c6_b19_q4",
            "g11_c6_b19_q5",
            "g11_c6_b19_q6",
            "g11_c6_b19_q7",
            "g11_c6_b19_q8",
            "g11_c6_b19_q9",
            "g11_c6_b19_q10",
            "g11_c6_b20_q1",
            "g11_c6_b20_q2",
            "g11_c6_b20_q3",
            "g11_c6_b20_q4",
            "g11_c6_b20_q5",
            "g11_c6_b20_q6",
            "g11_c6_b20_q7",
            "g11_c6_b20_q8",
            "g11_c6_b21_q1",
            "g11_c6_b21_q2",
            "g11_c6_b21_q3",
            "g11_c6_b21_q4",
            "g11_c6_b21_q5",
            "g11_c6_b21_q6",
            "g11_c6_b21_q7",
            "g11_c6_b21_q8",
            "g11_c6_b21_q9",
            "g11_c6_b21_q10",
            "g11_c7_b22_q1",
            "g11_c7_b22_q2",
            "g11_c7_b22_q3",
            "g11_c7_b22_q4",
            "g11_c7_b22_q5",
            "g11_c7_b23_q1",
            "g11_c7_b23_q2",
            "g11_c7_b23_q3",
            "g11_c7_b23_q4",
            "g11_c7_b23_q5",
            "g11_c7_b24_q1",
            "g11_c7_b24_q2",
            "g11_c7_b24_q3",
            "g11_c7_b24_q4",
            "g11_c7_b24_q5",
            "g11_c7_b25_q1",
            "g11_c7_b25_q2",
            "g11_c7_b25_q3",
            "g11_c7_b25_q4",
            "g11_c7_b25_q5",
            "g11_c7_b26_q1",
            "g11_c7_b26_q2",
            "g11_c7_b26_q3",
            "g11_c7_b26_q4",
            "g11_c7_b26_q5",
            "g11_c7_b27_q1",
            "g11_c7_b27_q2",
            "g11_c7_b27_q3",
            "g11_c7_b27_q4",
            "g11_c7_b27_q5"
          ],
          "questionLimit": 12,
          "shuffleQuestions": true,
          "shuffleOptions": true,
          "enabled": true
        },
        {
          "id": "g11_multi_hk2",
          "title": "Quiz tổng hợp Cuối Học kì II — Tập 2 (Chương 6, 7, 8, 9)",
          "chapterIds": [
            "g11_c6",
            "g11_c7",
            "g11_c8",
            "g11_c9"
          ],
          "questionIds": [
            "g11_c6_b18_q1",
            "g11_c6_b18_q2",
            "g11_c6_b18_q3",
            "g11_c6_b18_q4",
            "g11_c6_b18_q5",
            "g11_c6_b18_q6",
            "g11_c6_b18_q7",
            "g11_c6_b18_q8",
            "g11_c6_b19_q1",
            "g11_c6_b19_q2",
            "g11_c6_b19_q3",
            "g11_c6_b19_q4",
            "g11_c6_b19_q5",
            "g11_c6_b19_q6",
            "g11_c6_b19_q7",
            "g11_c6_b19_q8",
            "g11_c6_b19_q9",
            "g11_c6_b19_q10",
            "g11_c6_b20_q1",
            "g11_c6_b20_q2",
            "g11_c6_b20_q3",
            "g11_c6_b20_q4",
            "g11_c6_b20_q5",
            "g11_c6_b20_q6",
            "g11_c6_b20_q7",
            "g11_c6_b20_q8",
            "g11_c6_b21_q1",
            "g11_c6_b21_q2",
            "g11_c6_b21_q3",
            "g11_c6_b21_q4",
            "g11_c6_b21_q5",
            "g11_c6_b21_q6",
            "g11_c6_b21_q7",
            "g11_c6_b21_q8",
            "g11_c6_b21_q9",
            "g11_c6_b21_q10",
            "g11_c7_b22_q1",
            "g11_c7_b22_q2",
            "g11_c7_b22_q3",
            "g11_c7_b22_q4",
            "g11_c7_b22_q5",
            "g11_c7_b23_q1",
            "g11_c7_b23_q2",
            "g11_c7_b23_q3",
            "g11_c7_b23_q4",
            "g11_c7_b23_q5",
            "g11_c7_b24_q1",
            "g11_c7_b24_q2",
            "g11_c7_b24_q3",
            "g11_c7_b24_q4",
            "g11_c7_b24_q5",
            "g11_c7_b25_q1",
            "g11_c7_b25_q2",
            "g11_c7_b25_q3",
            "g11_c7_b25_q4",
            "g11_c7_b25_q5",
            "g11_c7_b26_q1",
            "g11_c7_b26_q2",
            "g11_c7_b26_q3",
            "g11_c7_b26_q4",
            "g11_c7_b26_q5",
            "g11_c7_b27_q1",
            "g11_c7_b27_q2",
            "g11_c7_b27_q3",
            "g11_c7_b27_q4",
            "g11_c7_b27_q5",
            "g11_c8_b28_q1",
            "g11_c8_b28_q2",
            "g11_c8_b28_q3",
            "g11_c8_b28_q4",
            "g11_c8_b28_q5",
            "g11_c8_b29_q1",
            "g11_c8_b29_q2",
            "g11_c8_b29_q3",
            "g11_c8_b29_q4",
            "g11_c8_b29_q5",
            "g11_c8_b30_q1",
            "g11_c8_b30_q2",
            "g11_c8_b30_q3",
            "g11_c8_b30_q4",
            "g11_c8_b30_q5",
            "g11_c9_b31_q1",
            "g11_c9_b31_q2",
            "g11_c9_b31_q3",
            "g11_c9_b31_q4",
            "g11_c9_b31_q5",
            "g11_c9_b32_q1",
            "g11_c9_b32_q2",
            "g11_c9_b32_q3",
            "g11_c9_b32_q4",
            "g11_c9_b32_q5",
            "g11_c9_b32_q6",
            "g11_c9_b33_q1",
            "g11_c9_b33_q2",
            "g11_c9_b33_q3",
            "g11_c9_b33_q4",
            "g11_c9_b33_q5"
          ],
          "questionLimit": 15,
          "shuffleQuestions": true,
          "shuffleOptions": true,
          "enabled": true
        },
        {
          "id": "g11_multi_canam",
          "title": "Quiz tổng hợp Cả năm Toán 11 (Chương 1 → Chương 9)",
          "chapterIds": [
            "g11_c1",
            "g11_c2",
            "g11_c3",
            "g11_c4",
            "g11_c5",
            "g11_c6",
            "g11_c7",
            "g11_c8",
            "g11_c9"
          ],
          "questionIds": [
            "g11_c1_b1_q1",
            "g11_c1_b1_q2",
            "g11_c1_b1_q3",
            "g11_c1_b1_q4",
            "g11_c1_b1_q5",
            "g11_c1_b1_q6",
            "g11_c1_b2_q1",
            "g11_c1_b2_q2",
            "g11_c1_b2_q3",
            "g11_c1_b2_q4",
            "g11_c1_b2_q5",
            "g11_c1_b2_q6",
            "g11_c1_b3_q1",
            "g11_c1_b3_q2",
            "g11_c1_b3_q3",
            "g11_c1_b3_q4",
            "g11_c1_b3_q5",
            "g11_c1_b3_q6",
            "g11_c1_b4_q1",
            "g11_c1_b4_q2",
            "g11_c1_b4_q3",
            "g11_c1_b4_q4",
            "g11_c1_b4_q5",
            "g11_c1_b4_q6",
            "g11_c2_b5_q1",
            "g11_c2_b5_q2",
            "g11_c2_b5_q3",
            "g11_c2_b5_q4",
            "g11_c2_b5_q5",
            "g11_c2_b5_q6",
            "g11_c2_b6_q1",
            "g11_c2_b6_q2",
            "g11_c2_b6_q3",
            "g11_c2_b6_q4",
            "g11_c2_b6_q5",
            "g11_c2_b6_q6",
            "g11_c2_b7_q1",
            "g11_c2_b7_q2",
            "g11_c2_b7_q3",
            "g11_c2_b7_q4",
            "g11_c2_b7_q5",
            "g11_c2_b7_q6",
            "g11_c3_b8_q1",
            "g11_c3_b8_q2",
            "g11_c3_b8_q3",
            "g11_c3_b8_q4",
            "g11_c3_b8_q5",
            "g11_c3_b8_q6",
            "g11_c3_b9_q1",
            "g11_c3_b9_q2",
            "g11_c3_b9_q3",
            "g11_c3_b9_q4",
            "g11_c3_b9_q5",
            "g11_c3_b9_q6",
            "g11_c4_b10_q1",
            "g11_c4_b10_q2",
            "g11_c4_b10_q3",
            "g11_c4_b10_q4",
            "g11_c4_b10_q5",
            "g11_c4_b11_q1",
            "g11_c4_b11_q2",
            "g11_c4_b11_q3",
            "g11_c4_b11_q4",
            "g11_c4_b11_q5",
            "g11_c4_b12_q1",
            "g11_c4_b12_q2",
            "g11_c4_b12_q3",
            "g11_c4_b12_q4",
            "g11_c4_b12_q5",
            "g11_c4_b13_q1",
            "g11_c4_b13_q2",
            "g11_c4_b13_q3",
            "g11_c4_b13_q4",
            "g11_c4_b13_q5",
            "g11_c4_b14_q1",
            "g11_c4_b14_q2",
            "g11_c4_b14_q3",
            "g11_c4_b14_q4",
            "g11_c4_b14_q5",
            "g11_c5_b15_q1",
            "g11_c5_b15_q2",
            "g11_c5_b15_q3",
            "g11_c5_b15_q4",
            "g11_c5_b15_q5",
            "g11_c5_b15_q6",
            "g11_c5_b16_q1",
            "g11_c5_b16_q2",
            "g11_c5_b16_q3",
            "g11_c5_b16_q4",
            "g11_c5_b16_q5",
            "g11_c5_b16_q6",
            "g11_c5_b17_q1",
            "g11_c5_b17_q2",
            "g11_c5_b17_q3",
            "g11_c5_b17_q4",
            "g11_c5_b17_q5",
            "g11_c5_b17_q6",
            "g11_c6_b18_q1",
            "g11_c6_b18_q2",
            "g11_c6_b18_q3",
            "g11_c6_b18_q4",
            "g11_c6_b18_q5",
            "g11_c6_b18_q6",
            "g11_c6_b18_q7",
            "g11_c6_b18_q8",
            "g11_c6_b19_q1",
            "g11_c6_b19_q2",
            "g11_c6_b19_q3",
            "g11_c6_b19_q4",
            "g11_c6_b19_q5",
            "g11_c6_b19_q6",
            "g11_c6_b19_q7",
            "g11_c6_b19_q8",
            "g11_c6_b19_q9",
            "g11_c6_b19_q10",
            "g11_c6_b20_q1",
            "g11_c6_b20_q2",
            "g11_c6_b20_q3",
            "g11_c6_b20_q4",
            "g11_c6_b20_q5",
            "g11_c6_b20_q6",
            "g11_c6_b20_q7",
            "g11_c6_b20_q8",
            "g11_c6_b21_q1",
            "g11_c6_b21_q2",
            "g11_c6_b21_q3",
            "g11_c6_b21_q4",
            "g11_c6_b21_q5",
            "g11_c6_b21_q6",
            "g11_c6_b21_q7",
            "g11_c6_b21_q8",
            "g11_c6_b21_q9",
            "g11_c6_b21_q10",
            "g11_c7_b22_q1",
            "g11_c7_b22_q2",
            "g11_c7_b22_q3",
            "g11_c7_b22_q4",
            "g11_c7_b22_q5",
            "g11_c7_b23_q1",
            "g11_c7_b23_q2",
            "g11_c7_b23_q3",
            "g11_c7_b23_q4",
            "g11_c7_b23_q5",
            "g11_c7_b24_q1",
            "g11_c7_b24_q2",
            "g11_c7_b24_q3",
            "g11_c7_b24_q4",
            "g11_c7_b24_q5",
            "g11_c7_b25_q1",
            "g11_c7_b25_q2",
            "g11_c7_b25_q3",
            "g11_c7_b25_q4",
            "g11_c7_b25_q5",
            "g11_c7_b26_q1",
            "g11_c7_b26_q2",
            "g11_c7_b26_q3",
            "g11_c7_b26_q4",
            "g11_c7_b26_q5",
            "g11_c7_b27_q1",
            "g11_c7_b27_q2",
            "g11_c7_b27_q3",
            "g11_c7_b27_q4",
            "g11_c7_b27_q5",
            "g11_c8_b28_q1",
            "g11_c8_b28_q2",
            "g11_c8_b28_q3",
            "g11_c8_b28_q4",
            "g11_c8_b28_q5",
            "g11_c8_b29_q1",
            "g11_c8_b29_q2",
            "g11_c8_b29_q3",
            "g11_c8_b29_q4",
            "g11_c8_b29_q5",
            "g11_c8_b30_q1",
            "g11_c8_b30_q2",
            "g11_c8_b30_q3",
            "g11_c8_b30_q4",
            "g11_c8_b30_q5",
            "g11_c9_b31_q1",
            "g11_c9_b31_q2",
            "g11_c9_b31_q3",
            "g11_c9_b31_q4",
            "g11_c9_b31_q5",
            "g11_c9_b32_q1",
            "g11_c9_b32_q2",
            "g11_c9_b32_q3",
            "g11_c9_b32_q4",
            "g11_c9_b32_q5",
            "g11_c9_b32_q6",
            "g11_c9_b33_q1",
            "g11_c9_b33_q2",
            "g11_c9_b33_q3",
            "g11_c9_b33_q4",
            "g11_c9_b33_q5"
          ],
          "questionLimit": 20,
          "shuffleQuestions": true,
          "shuffleOptions": true,
          "enabled": true
        }
      ]
    },
    {
      "grade": 12,
      "name": "Lớp 12",
      "subtitle": "Đang cập nhật ngân hàng câu hỏi",
      "chapters": [],
      "multiChapterQuizzes": []
    }
  ],
  "questionBank": [
    {
      "id": "g7_c1_b1_q1",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b1",
      "question": "Khẳng định nào sau đây là **đúng** về tập hợp số hữu tỉ $\\mathbb{Q}$?",
      "options": [
        "$-5 \\notin \\mathbb{Q}$",
        "$\\dfrac{-3}{7} \\in \\mathbb{Q}$",
        "$1{,}5 \\in \\mathbb{Z}$",
        "$\\dfrac{2}{5} \\in \\mathbb{N}$"
      ],
      "correctIndex": 1,
      "explanation": "Số hữu tỉ là số viết được dưới dạng phân số $\\dfrac{a}{b}$ với $a, b \\in \\mathbb{Z}, b \\neq 0$. Vì $-3; 7 \\in \\mathbb{Z}$ và $7 \\neq 0$ nên $\\dfrac{-3}{7} \\in \\mathbb{Q}$."
    },
    {
      "id": "g7_c1_b1_q2",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b1",
      "question": "Số đối của số hữu tỉ $-\\dfrac{4}{9}$ là:",
      "options": [
        "$-\\dfrac{9}{4}$",
        "$\\dfrac{9}{4}$",
        "$\\dfrac{4}{9}$",
        "$\\dfrac{-4}{9}$"
      ],
      "correctIndex": 2,
      "explanation": "Số đối của số hữu tỉ $a$ là $-a$. Do đó số đối của $-\\dfrac{4}{9}$ là $-\\left(-\\dfrac{4}{9}\\right) = \\dfrac{4}{9}$."
    },
    {
      "id": "g7_c1_b1_q3",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b1",
      "question": "So sánh hai số hữu tỉ $-\\dfrac{3}{4}$ và $-\\dfrac{5}{6}$, kết quả đúng là:",
      "options": [
        "$-\\dfrac{3}{4} > -\\dfrac{5}{6}$",
        "$-\\dfrac{3}{4} < -\\dfrac{5}{6}$",
        "$-\\dfrac{3}{4} = -\\dfrac{5}{6}$",
        "Không so sánh được"
      ],
      "correctIndex": 0,
      "explanation": "Quy đồng mẫu dương $12$: $-\\dfrac{3}{4} = \\dfrac{-9}{12}$ và $-\\dfrac{5}{6} = \\dfrac{-10}{12}$. Vì $-9 > -10$ nên $-\\dfrac{3}{4} > -\\dfrac{5}{6}$."
    },
    {
      "id": "g7_c1_b1_q4",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b1",
      "question": "Hỗn số $2\\dfrac{1}{3}$ được viết dưới dạng phân số tối giản là:",
      "options": [
        "$\\dfrac{5}{3}$",
        "$\\dfrac{7}{3}$",
        "$\\dfrac{6}{3}$",
        "$\\dfrac{3}{7}$"
      ],
      "correctIndex": 1,
      "explanation": "Quy tắc đổi hỗn số dương: $$2\\dfrac{1}{3} = \\dfrac{2 \\cdot 3 + 1}{3} = \\dfrac{7}{3}$$"
    },
    {
      "id": "g7_c1_b1_q5",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b1",
      "question": "Dãy các số hữu tỉ nào sau đây được sắp xếp theo thứ tự **tăng dần**?",
      "options": [
        "$0;\\; -\\dfrac{2}{3};\\; -\\dfrac{5}{3};\\; \\dfrac{3}{4}$",
        "$-\\dfrac{2}{3};\\; -\\dfrac{5}{3};\\; 0;\\; \\dfrac{3}{4}$",
        "$-\\dfrac{5}{3};\\; -\\dfrac{2}{3};\\; 0;\\; \\dfrac{3}{4}$",
        "$\\dfrac{3}{4};\\; 0;\\; -\\dfrac{2}{3};\\; -\\dfrac{5}{3}$"
      ],
      "correctIndex": 2,
      "explanation": "Vì $-5 < -2$ nên $-\\dfrac{5}{3} < -\\dfrac{2}{3} < 0 < \\dfrac{3}{4}$."
    },
    {
      "id": "g7_c1_b2_q1",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b2",
      "question": "Kết quả của phép tính $\\dfrac{-2}{7} + \\dfrac{5}{7}$ là:",
      "options": [
        "$\\dfrac{3}{7}$",
        "$\\dfrac{-7}{7}$",
        "$1$",
        "$\\dfrac{-3}{7}$"
      ],
      "correctIndex": 0,
      "explanation": "Hai phân số cùng mẫu dương: $$\\dfrac{-2}{7} + \\dfrac{5}{7} = \\dfrac{-2 + 5}{7} = \\dfrac{3}{7}$$"
    },
    {
      "id": "g7_c1_b2_q2",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b2",
      "question": "Kết quả tối giản của phép nhân $\\dfrac{-3}{5} \\cdot \\dfrac{5}{6}$ là:",
      "options": [
        "$\\dfrac{-15}{30}$",
        "$\\dfrac{-1}{2}$",
        "$\\dfrac{1}{2}$",
        "$\\dfrac{-9}{25}$"
      ],
      "correctIndex": 1,
      "explanation": "Rút gọn chéo thừa số $5$: $$\\dfrac{-3}{5} \\cdot \\dfrac{5}{6} = \\dfrac{-3}{6} = \\dfrac{-1}{2}$$"
    },
    {
      "id": "g7_c1_b2_q3",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b2",
      "question": "Kết quả của phép chia $\\dfrac{-12}{25} : \\left(-\\dfrac{9}{10}\\right)$ là:",
      "options": [
        "$\\dfrac{-8}{15}$",
        "$\\dfrac{8}{15}$",
        "$\\dfrac{27}{50}$",
        "$\\dfrac{15}{8}$"
      ],
      "correctIndex": 1,
      "explanation": "Chia hai số âm được kết quả dương, nhân nghịch đảo: $$\\dfrac{-12}{25} \\cdot \\dfrac{-10}{9} = \\dfrac{4 \\cdot 2}{5 \\cdot 3} = \\dfrac{8}{15}$$"
    },
    {
      "id": "g7_c1_b2_q4",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b2",
      "question": "Tính hợp lí biểu thức $A = \\dfrac{4}{7} \\cdot \\dfrac{5}{11} + \\dfrac{4}{7} \\cdot \\dfrac{6}{11} + \\dfrac{3}{7}$ ta được:",
      "options": [
        "$\\dfrac{4}{7}$",
        "$1$",
        "$\\dfrac{11}{7}$",
        "$0$"
      ],
      "correctIndex": 1,
      "explanation": "Đặt thừa số chung $\\dfrac{4}{7}$: $$A = \\dfrac{4}{7}\\left(\\dfrac{5}{11} + \\dfrac{6}{11}\\right) + \\dfrac{3}{7} = \\dfrac{4}{7} \\cdot 1 + \\dfrac{3}{7} = 1$$"
    },
    {
      "id": "g7_c1_b2_q5",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b2",
      "question": "Giá trị của biểu thức $\\dfrac{7}{8} + \\dfrac{1}{4} - \\dfrac{1}{2}$ bằng:",
      "options": [
        "$\\dfrac{3}{8}$",
        "$\\dfrac{5}{8}$",
        "$\\dfrac{7}{8}$",
        "$\\dfrac{1}{8}$"
      ],
      "correctIndex": 1,
      "explanation": "Quy đồng mẫu chung $8$: $$\\dfrac{7}{8} + \\dfrac{2}{8} - \\dfrac{4}{8} = \\dfrac{7 + 2 - 4}{8} = \\dfrac{5}{8}$$"
    },
    {
      "id": "g7_c1_b3_q1",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b3",
      "question": "Với mọi số hữu tỉ $x$, kết quả của phép nhân $x^5 \\cdot x^2$ là:",
      "options": [
        "$x^{10}$",
        "$x^3$",
        "$x^7$",
        "$x^{25}$"
      ],
      "correctIndex": 2,
      "explanation": "Nhân hai luỹ thừa cùng cơ số: $$x^m \\cdot x^n = x^{m+n} \\Rightarrow x^5 \\cdot x^2 = x^7$$"
    },
    {
      "id": "g7_c1_b3_q2",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b3",
      "question": "Với số hữu tỉ $x \\neq 0$, kết quả của phép chia $x^8 : x^2$ là:",
      "options": [
        "$x^4$",
        "$x^{10}$",
        "$x^{16}$",
        "$x^6$"
      ],
      "correctIndex": 3,
      "explanation": "Chia hai luỹ thừa cùng cơ số ($x \\neq 0$): $$x^8 : x^2 = x^{8 - 2} = x^6$$"
    },
    {
      "id": "g7_c1_b3_q3",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b3",
      "question": "Giá trị của biểu thức $2026^0 + \\left(\\dfrac{-1}{2}\\right)^2$ bằng:",
      "options": [
        "$\\dfrac{5}{4}$",
        "$\\dfrac{1}{4}$",
        "$2026\\dfrac{1}{4}$",
        "$\\dfrac{3}{4}$"
      ],
      "correctIndex": 0,
      "explanation": "Mọi số khác $0$ mũ $0$ đều bằng $1$, và $\\left(\\dfrac{-1}{2}\\right)^2 = \\dfrac{1}{4}$. Do đó $1 + \\dfrac{1}{4} = \\dfrac{5}{4}$."
    },
    {
      "id": "g7_c1_b3_q4",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b3",
      "question": "Tìm số hữu tỉ $x$ biết $(x - 1)^3 = 8$:",
      "options": [
        "$x = 1$",
        "$x = 2$",
        "$x = 3$",
        "$x = 9$"
      ],
      "correctIndex": 2,
      "explanation": "Ta có $(x - 1)^3 = 8 = 2^3 \\Rightarrow x - 1 = 2 \\Rightarrow x = 3$."
    },
    {
      "id": "g7_c1_b3_q5",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b3",
      "question": "Luỹ thừa của một luỹ thừa $\\left(x^2\\right)^3$ bằng:",
      "options": [
        "$x^5$",
        "$x^6$",
        "$x^8$",
        "$x^9$"
      ],
      "correctIndex": 1,
      "explanation": "Công thức luỹ thừa của luỹ thừa: $$\\left(x^m\\right)^n = x^{m \\cdot n} \\Rightarrow \\left(x^2\\right)^3 = x^6$$"
    },
    {
      "id": "g7_c1_b4_q1",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b4",
      "question": "Cho đẳng thức $x + \\dfrac{1}{3} = \\dfrac{4}{5}$. Áp dụng quy tắc chuyển vế, ta được:",
      "options": [
        "$x = \\dfrac{4}{5} - \\dfrac{1}{3}$",
        "$x = \\dfrac{4}{5} + \\dfrac{1}{3}$",
        "$x = \\dfrac{1}{3} - \\dfrac{4}{5}$",
        "$x = -\\dfrac{4}{5} - \\dfrac{1}{3}$"
      ],
      "correctIndex": 0,
      "explanation": "Khi chuyển một số hạng từ vế này sang vế kia của đẳng thức, ta phải **đổi dấu** số hạng đó ($+\\dfrac{1}{3}$ chuyển sang thành $-\\dfrac{1}{3}$)."
    },
    {
      "id": "g7_c1_b4_q2",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b4",
      "question": "Đối với biểu thức **không có dấu ngoặc**, thứ tự thực hiện các phép tính đúng là:",
      "options": [
        "Cộng và trừ $\\rightarrow$ Nhân và chia $\\rightarrow$ Luỹ thừa",
        "Nhân và chia $\\rightarrow$ Luỹ thừa $\\rightarrow$ Cộng và trừ",
        "Luỹ thừa $\\rightarrow$ Nhân và chia $\\rightarrow$ Cộng và trừ",
        "Thực hiện từ trái sang phải không phân biệt phép tính"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự chuẩn cho biểu thức không ngoặc: **Luỹ thừa $\\rightarrow$ Nhân và chia $\\rightarrow$ Cộng và trừ**."
    },
    {
      "id": "g7_c1_b4_q3",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b4",
      "question": "Khi bỏ dấu ngoặc đằng trước có dấu trừ của biểu thức $a - (b - c + d)$, ta được:",
      "options": [
        "$a - b - c + d$",
        "$a - b + c - d$",
        "$a + b - c + d$",
        "$a - b + c + d$"
      ],
      "correctIndex": 1,
      "explanation": "Bỏ ngoặc có dấu `−` đằng trước thì **đổi dấu tất cả** số hạng trong ngoặc: $a - (b - c + d) = a - b + c - d$."
    },
    {
      "id": "g7_c1_b4_q4",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b4",
      "question": "Tìm $x$ biết $\\dfrac{2}{3}x + \\dfrac{1}{2} = \\dfrac{5}{6}$:",
      "options": [
        "$x = \\dfrac{1}{3}$",
        "$x = \\dfrac{1}{2}$",
        "$x = \\dfrac{2}{9}$",
        "$x = 2$"
      ],
      "correctIndex": 1,
      "explanation": "Chuyển vế: $\\dfrac{2}{3}x = \\dfrac{5}{6} - \\dfrac{1}{2} = \\dfrac{1}{3} \\Rightarrow x = \\dfrac{1}{3} : \\dfrac{2}{3} = \\dfrac{1}{2}$."
    },
    {
      "id": "g7_c1_b4_q5",
      "grade": 7,
      "chapterId": "g7_c1",
      "lessonId": "g7_c1_b4",
      "question": "Giá trị của biểu thức $0{,}75 - \\left(\\dfrac{3}{4} - \\dfrac{5}{8}\\right)$ bằng:",
      "options": [
        "$-\\dfrac{5}{8}$",
        "$\\dfrac{5}{8}$",
        "$\\dfrac{3}{8}$",
        "$\\dfrac{11}{8}$"
      ],
      "correctIndex": 1,
      "explanation": "Đổi $0{,}75 = \\dfrac{3}{4}$ rồi bỏ ngoặc đổi dấu: $\\dfrac{3}{4} - \\dfrac{3}{4} + \\dfrac{5}{8} = \\dfrac{5}{8}$."
    },
    {
      "id": "g7_c2_b5_q1",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b5",
      "question": "Số thập phân vô hạn tuần hoàn $0{,}5555\\dots$ được viết gọn là:",
      "options": [
        "$0{,}5$",
        "$0{,}(555)$",
        "$5{,}(0)$",
        "$0{,}(5)$"
      ],
      "correctIndex": 3,
      "explanation": "Chữ số $5$ lặp lại mãi mãi với chu kì gọn nhất là $5$, kí hiệu là $0{,}(5)$."
    },
    {
      "id": "g7_c2_b5_q2",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b5",
      "question": "Trong các số sau, số nào là **số thập phân vô hạn tuần hoàn**?",
      "options": [
        "$0{,}25$",
        "$-3{,}15$",
        "$1{,}255$",
        "$2{,}1(3)$"
      ],
      "correctIndex": 3,
      "explanation": "$2{,}1(3) = 2{,}1333\\dots$ có chu kì $3$ lặp lại vô hạn lần."
    },
    {
      "id": "g7_c2_b5_q3",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b5",
      "question": "Làm tròn số $12{,}368$ với độ chính xác $0{,}05$ ta được kết quả là:",
      "options": [
        "$12{,}3$",
        "$12{,}4$",
        "$12{,}37$",
        "$12$"
      ],
      "correctIndex": 1,
      "explanation": "Độ chính xác $0{,}05$ tương ứng làm tròn đến hàng phần mười. Vì chữ số hàng phần trăm là $6 \\ge 5$ nên $12{,}368 \\approx 12{,}4$."
    },
    {
      "id": "g7_c2_b5_q4",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b5",
      "question": "Làm tròn số $5{,}2741$ với độ chính xác $0{,}005$ ta được kết quả là:",
      "options": [
        "$5{,}27$",
        "$5{,}28$",
        "$5{,}3$",
        "$5{,}274$"
      ],
      "correctIndex": 0,
      "explanation": "Độ chính xác $0{,}005$ tương ứng làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $4 < 5$ nên $5{,}2741 \\approx 5{,}27$."
    },
    {
      "id": "g7_c2_b5_q5",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b5",
      "question": "Phân số $\\dfrac{4}{11}$ viết dưới dạng số thập phân vô hạn tuần hoàn là:",
      "options": [
        "$0{,}(36)$",
        "$0{,}3(6)$",
        "$0{,}(4)$",
        "$0{,}36$"
      ],
      "correctIndex": 0,
      "explanation": "Thực hiện phép chia $4 : 11 = 0{,}363636\\dots = 0{,}(36)$ (chu kì là $36$)."
    },
    {
      "id": "g7_c2_b6_q1",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b6",
      "question": "Trong các số sau, số nào là **số vô tỉ** (thuộc tập $\\mathbb{I}$)?",
      "options": [
        "$\\dfrac{3}{4}$",
        "$-2{,}5$",
        "$0{,}(3)$",
        "$\\sqrt{2}$"
      ],
      "correctIndex": 3,
      "explanation": "Số vô tỉ là số thập phân vô hạn **không** tuần hoàn: $\\sqrt{2} = 1{,}41421356\\dots \\in \\mathbb{I}$."
    },
    {
      "id": "g7_c2_b6_q2",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b6",
      "question": "Căn bậc hai số học của $36$ là:",
      "options": [
        "$6$",
        "$-6$",
        "$6$ và $-6$",
        "$18$"
      ],
      "correctIndex": 0,
      "explanation": "Căn bậc hai số học của $a \\ge 0$ là số **không âm** $x$ sao cho $x^2 = a$. Vậy $\\sqrt{36} = 6$."
    },
    {
      "id": "g7_c2_b6_q3",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b6",
      "question": "Khẳng định nào sau đây là **đúng** về số $\\pi$?",
      "options": [
        "$4 \\in \\mathbb{I}$",
        "$\\pi \\in \\mathbb{I}$",
        "$\\dfrac{-2}{5} \\in \\mathbb{I}$",
        "$0{,}(7) \\in \\mathbb{I}$"
      ],
      "correctIndex": 1,
      "explanation": "Số $\\pi = 3{,}1415926\\dots$ là số thập phân vô hạn không tuần hoàn nên $\\pi \\in \\mathbb{I}$."
    },
    {
      "id": "g7_c2_b6_q4",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b6",
      "question": "Giá trị của biểu thức $\\sqrt{49} - \\sqrt{25}$ bằng:",
      "options": [
        "$24$",
        "$\\sqrt{24}$",
        "$2$",
        "$-2$"
      ],
      "correctIndex": 2,
      "explanation": "Tính từng căn trước khi trừ: $\\sqrt{49} - \\sqrt{25} = 7 - 5 = 2$."
    },
    {
      "id": "g7_c2_b6_q5",
      "grade": 7,
      "chapterId": "g7_c2",
      "lessonId": "g7_c2_b6",
      "question": "Giá trị của biểu thức $\\sqrt{25} \\cdot \\dfrac{2}{5} + \\sqrt{\\dfrac{4}{9}} - \\dfrac{5}{3}$ là:",
      "options": [
        "$1$",
        "$2$",
        "$\\dfrac{7}{3}$",
        "$0$"
      ],
      "correctIndex": 0,
      "explanation": "Ta có $5 \\cdot \\dfrac{2}{5} + \\dfrac{2}{3} - \\dfrac{5}{3} = 2 - 1 = 1$."
    },
    {
      "id": "g7_c3_b8_q1",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b8",
      "question": "Hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$. Biết $\\widehat{xOy} = 55^\\circ$, số đo góc đối đỉnh $\\widehat{x'Oy'}$ là:",
      "options": [
        "$35^\\circ$",
        "$55^\\circ$",
        "$125^\\circ$",
        "$180^\\circ$"
      ],
      "correctIndex": 1,
      "explanation": "Hai góc đối đỉnh thì bằng nhau nên $\\widehat{x'Oy'} = \\widehat{xOy} = 55^\\circ$."
    },
    {
      "id": "g7_c3_b8_q2",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b8",
      "question": "Cho hai góc $\\widehat{xOy}$ và $\\widehat{yOz}$ là hai góc **kề bù**. Biết $\\widehat{xOy} = 75^\\circ$, số đo góc $\\widehat{yOz}$ bằng:",
      "options": [
        "$105^\\circ$",
        "$75^\\circ$",
        "$15^\\circ$",
        "$115^\\circ$"
      ],
      "correctIndex": 0,
      "explanation": "Hai góc kề bù có tổng bằng $180^\\circ$: $\\widehat{yOz} = 180^\\circ - 75^\\circ = 105^\\circ$."
    },
    {
      "id": "g7_c3_b8_q3",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b8",
      "question": "Cho góc $\\widehat{xOy} = 80^\\circ$, tia $Oz$ là tia phân giác của góc $\\widehat{xOy}$. Số đo góc $\\widehat{xOz}$ là:",
      "options": [
        "$80^\\circ$",
        "$160^\\circ$",
        "$40^\\circ$",
        "$20^\\circ$"
      ],
      "correctIndex": 2,
      "explanation": "Tia phân giác chia góc thành hai góc bằng nhau: $\\widehat{xOz} = \\dfrac{80^\\circ}{2} = 40^\\circ$."
    },
    {
      "id": "g7_c3_b8_q4",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b8",
      "question": "Cho tia $Om$ là tia phân giác của góc $\\widehat{aOb}$. Biết $\\widehat{aOm} = 35^\\circ$, số đo của góc $\\widehat{aOb}$ là:",
      "options": [
        "$17{,}5^\\circ$",
        "$35^\\circ$",
        "$70^\\circ$",
        "$145^\\circ$"
      ],
      "correctIndex": 2,
      "explanation": "Vì $Om$ là tia phân giác nên $\\widehat{aOb} = 2 \\cdot 35^\\circ = 70^\\circ$."
    },
    {
      "id": "g7_c3_b8_q5",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b8",
      "question": "Hai góc đối đỉnh có tổng số đo bằng $140^\\circ$. Số đo của mỗi góc là:",
      "options": [
        "$140^\\circ$",
        "$40^\\circ$",
        "$70^\\circ$",
        "$90^\\circ$"
      ],
      "correctIndex": 2,
      "explanation": "Hai góc đối đỉnh bằng nhau nên mỗi góc có số đo $\\dfrac{140^\\circ}{2} = 70^\\circ$."
    },
    {
      "id": "g7_c3_b9_q1",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b9",
      "question": "Cho hai đường thẳng phân biệt $a$ và $b$ cùng vuông góc với đường thẳng $c$ ($a \\perp c$ và $b \\perp c$). Khẳng định nào sau đây **đúng**?",
      "options": [
        "$a \\perp b$",
        "$a \\parallel b$",
        "$a$ cắt $b$",
        "$a$ trùng $b$"
      ],
      "correctIndex": 1,
      "explanation": "Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song với nhau ($a \\parallel b$)."
    },
    {
      "id": "g7_c3_b9_q2",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b9",
      "question": "Nếu đường thẳng $c$ cắt hai đường thẳng phân biệt $a, b$ và trong các góc tạo thành có một cặp góc **so le trong bằng nhau** thì:",
      "options": [
        "$a \\perp b$",
        "$a$ cắt $b$",
        "$a \\parallel b$",
        "$a$ trùng $b$"
      ],
      "correctIndex": 2,
      "explanation": "Dấu hiệu nhận biết: Có một cặp góc so le trong bằng nhau thì $a \\parallel b$."
    },
    {
      "id": "g7_c3_b9_q3",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b9",
      "question": "Qua một điểm $M$ nằm ngoài đường thẳng $a$, có bao nhiêu đường thẳng đi qua $M$ và song song với $a$?",
      "options": [
        "Không có đường thẳng nào",
        "Chỉ có duy nhất $1$ đường thẳng",
        "Có $2$ đường thẳng",
        "Có vô số đường thẳng"
      ],
      "correctIndex": 1,
      "explanation": "Tiên đề Euclid: Qua một điểm nằm ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó."
    },
    {
      "id": "g7_c3_b9_q4",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b9",
      "question": "Cho $a \\parallel b$, đường thẳng $c$ cắt $a$ tại $A$ và cắt $b$ tại $B$. Biết một góc tại $A$ bằng $65^\\circ$, góc **đồng vị** với nó tại $B$ bằng:",
      "options": [
        "$65^\\circ$",
        "$115^\\circ$",
        "$25^\\circ$",
        "$90^\\circ$"
      ],
      "correctIndex": 0,
      "explanation": "Hai đường thẳng song song bị cắt bởi cát tuyến thì hai góc đồng vị bằng nhau ($65^\\circ$)."
    },
    {
      "id": "g7_c3_b9_q5",
      "grade": 7,
      "chapterId": "g7_c3",
      "lessonId": "g7_c3_b9",
      "question": "Cho $a \\parallel b$ và đường thẳng $c \\perp a$. Kết luận nào sau đây là **đúng**?",
      "options": [
        "$c \\parallel b$",
        "$c \\perp b$",
        "$c$ trùng $b$",
        "Không xác định được"
      ],
      "correctIndex": 1,
      "explanation": "Đường thẳng vuông góc với một trong hai đường thẳng song song thì cũng vuông góc với đường thẳng kia ($c \\perp b$)."
    },
    {
      "id": "g11_c1_b1_q1",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b1",
      "question": "Đổi số đo của góc $60^\\circ$ sang đơn vị radian ta được:",
      "options": [
        "$\\dfrac{\\pi}{6}$",
        "$\\dfrac{\\pi}{4}$",
        "$\\dfrac{\\pi}{3}$",
        "$\\dfrac{2\\pi}{3}$"
      ],
      "correctIndex": 2,
      "explanation": "Công thức đổi độ sang radian: $\\alpha = a^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = 60 \\cdot \\dfrac{\\pi}{180} = \\dfrac{\\pi}{3}$."
    },
    {
      "id": "g11_c1_b1_q2",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b1",
      "question": "Trên đường tròn có bán kính $R = 12\\text{ cm}$, độ dài của cung tròn có số đo $\\dfrac{\\pi}{3}\\text{ rad}$ bằng:",
      "options": [
        "$4\\pi\\text{ cm}$",
        "$6\\pi\\text{ cm}$",
        "$3\\pi\\text{ cm}$",
        "$12\\pi\\text{ cm}$"
      ],
      "correctIndex": 0,
      "explanation": "Công thức độ dài cung tròn ($\\alpha$ tính bằng radian): $$l = R \\cdot \\alpha = 12 \\cdot \\dfrac{\\pi}{3} = 4\\pi\\text{ cm}$$"
    },
    {
      "id": "g11_c1_b1_q3",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b1",
      "question": "Biểu diễn các góc lượng giác $\\alpha = -\\dfrac{5\\pi}{6}$, $\\beta = \\dfrac{\\pi}{3}$, $\\gamma = \\dfrac{25\\pi}{3}$, $\\delta = \\dfrac{17\\pi}{6}$ trên đường tròn lượng giác. Các góc nào có điểm biểu diễn trùng nhau? (BT 1.23 SGK)",
      "options": [
        "$\\beta$ và $\\gamma$",
        "$\\alpha, \\beta$ và $\\gamma$",
        "$\\beta, \\gamma$ và $\\delta$",
        "$\\alpha$ và $\\beta$"
      ],
      "correctIndex": 0,
      "explanation": "Ta có $\\gamma - \\beta = \\dfrac{25\\pi}{3} - \\dfrac{\\pi}{3} = 8\\pi = 4 \\cdot 2\\pi$ (bội nguyên của $2\\pi$) nên $\\beta$ và $\\gamma$ có cùng điểm biểu diễn trên đường tròn lượng giác."
    },
    {
      "id": "g11_c1_b1_q4",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b1",
      "question": "Cho góc lượng giác $\\alpha$ thỏa mãn $\\dfrac{\\pi}{2} < \\alpha < \\pi$ và $\\sin\\alpha = \\dfrac{3}{5}$. Giá trị của $\\cos\\alpha$ bằng:",
      "options": [
        "$\\dfrac{4}{5}$",
        "$-\\dfrac{4}{5}$",
        "$\\dfrac{2}{5}$",
        "$-\\dfrac{2}{5}$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $\\dfrac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư thứ II) nên $\\cos\\alpha < 0$: $$\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\dfrac{9}{25}} = -\\dfrac{4}{5}$$"
    },
    {
      "id": "g11_c1_b1_q5",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b1",
      "question": "Trong các khẳng định về góc liên quan đặc biệt dưới đây, khẳng định nào **sai**? (BT 1.24 SGK)",
      "options": [
        "$\\sin(\\pi - \\alpha) = \\sin\\alpha$",
        "$\\cos(\\pi - \\alpha) = \\cos\\alpha$",
        "$\\sin(\\pi + \\alpha) = -\\sin\\alpha$",
        "$\\cos(\\pi + \\alpha) = -\\cos\\alpha$"
      ],
      "correctIndex": 1,
      "explanation": "Quy tắc \\\"Cos đối, sin bù, phụ chéo, khác $\\pi$ tan cot\\\": Hai góc bù nhau ($\\pi - \\alpha$ và $\\alpha$) có $\\cos(\\pi - \\alpha) = -\\cos\\alpha$, nên B sai."
    },
    {
      "id": "g11_c1_b1_q6",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b1",
      "question": "Với mọi góc lượng giác $\\alpha$ làm cho biểu thức xác định, hệ thức nào sau đây **đúng**?",
      "options": [
        "$1 + \\tan^2\\alpha = \\dfrac{1}{\\sin^2\\alpha}$",
        "$1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$",
        "$\\tan\\alpha + \\cot\\alpha = 1$",
        "$\\sin^2\\alpha - \\cos^2\\alpha = 1$"
      ],
      "correctIndex": 1,
      "explanation": "Bốn hệ thức cơ bản: $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\tan\\alpha\\cdot\\cot\\alpha = 1$; $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$; $1 + \\cot^2\\alpha = \\dfrac{1}{\\sin^2\\alpha}$."
    },
    {
      "id": "g11_c1_b2_q1",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b2",
      "question": "Trong các công thức cộng sau đây, công thức nào **sai**? (BT 1.25 SGK)",
      "options": [
        "$\\cos(a - b) = \\cos a \\cos b - \\sin a \\sin b$",
        "$\\sin(a - b) = \\sin a \\cos b - \\cos a \\sin b$",
        "$\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b$",
        "$\\sin(a + b) = \\sin a \\cos b + \\cos a \\sin b$"
      ],
      "correctIndex": 0,
      "explanation": "Công thức cộng của $\\cos$ đổi dấu ở giữa: $\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b$, nên A sai."
    },
    {
      "id": "g11_c1_b2_q2",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b2",
      "question": "Rút gọn biểu thức $M = \\cos(a + b)\\cos(a - b) - \\sin(a + b)\\sin(a - b)$ ta được: (BT 1.26 SGK)",
      "options": [
        "$M = \\sin 4a$",
        "$M = 1 - 2\\cos^2 a$",
        "$M = 1 - 2\\sin^2 a$",
        "$M = \\cos 4a$"
      ],
      "correctIndex": 2,
      "explanation": "Áp dụng công thức cộng $\\cos x \\cos y - \\sin x \\sin y = \\cos(x + y)$ với $x = a+b, y = a-b$: $$M = \\cos[(a+b)+(a-b)] = \\cos 2a = 1 - 2\\sin^2 a$$"
    },
    {
      "id": "g11_c1_b2_q3",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b2",
      "question": "Rút gọn biểu thức $P = \\sin(a + b)\\cos(a - b) + \\cos(a + b)\\sin(a - b)$ ta được:",
      "options": [
        "$P = \\cos 2a$",
        "$P = \\sin 2b$",
        "$P = \\sin 2a$",
        "$P = \\cos 2b$"
      ],
      "correctIndex": 2,
      "explanation": "Theo công thức cộng của $\\sin$: $P = \\sin[(a + b) + (a - b)] = \\sin 2a$."
    },
    {
      "id": "g11_c1_b2_q4",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b2",
      "question": "Cho góc $\\alpha$ thỏa mãn $0 < \\alpha < \\dfrac{\\pi}{2}$ và $\\sin\\alpha = \\dfrac{3}{5}$. Giá trị của $\\sin 2\\alpha$ bằng:",
      "options": [
        "$\\dfrac{12}{25}$",
        "$\\dfrac{24}{25}$",
        "$\\dfrac{7}{25}$",
        "$\\dfrac{6}{5}$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $0 < \\alpha < \\dfrac{\\pi}{2}$ nên $\\cos\\alpha = \\sqrt{1 - \\dfrac{9}{25}} = \\dfrac{4}{5}$. Suy ra: $$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\dfrac{3}{5} \\cdot \\dfrac{4}{5} = \\dfrac{24}{25}$$"
    },
    {
      "id": "g11_c1_b2_q5",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b2",
      "question": "Giá trị của biểu thức $A = \\cos^4\\dfrac{\\pi}{8} - \\sin^4\\dfrac{\\pi}{8}$ bằng:",
      "options": [
        "$\\dfrac{1}{2}$",
        "$\\dfrac{\\sqrt{2}}{2}$",
        "$\\dfrac{\\sqrt{3}}{2}$",
        "$1$"
      ],
      "correctIndex": 1,
      "explanation": "Hằng đẳng thức: $\\cos^4\\alpha - \\sin^4\\alpha = (\\cos^2\\alpha - \\sin^2\\alpha)(\\cos^2\\alpha + \\sin^2\\alpha) = \\cos 2\\alpha$. Thay $\\alpha = \\dfrac{\\pi}{8}$ được $\\cos\\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2}$."
    },
    {
      "id": "g11_c1_b2_q6",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b2",
      "question": "Công thức biến đổi tổng thành tích nào sau đây **đúng**?",
      "options": [
        "$\\cos a + \\cos b = 2\\cos\\dfrac{a+b}{2}\\cos\\dfrac{a-b}{2}$",
        "$\\cos a + \\cos b = -2\\sin\\dfrac{a+b}{2}\\sin\\dfrac{a-b}{2}$",
        "$\\sin a + \\sin b = 2\\cos\\dfrac{a+b}{2}\\sin\\dfrac{a-b}{2}$",
        "$\\cos a - \\cos b = 2\\sin\\dfrac{a+b}{2}\\sin\\dfrac{a-b}{2}$"
      ],
      "correctIndex": 0,
      "explanation": "Mẹo nhớ: \\\"Cos cộng cos bằng hai cos cos, cos trừ cos bằng trừ hai sin sin, sin cộng sin bằng hai sin cos\\\"."
    },
    {
      "id": "g11_c1_b3_q1",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b3",
      "question": "Khẳng định nào sau đây là **sai** về hàm số $y = \\cos x$? (BT 1.27 SGK)",
      "options": [
        "Hàm số $y = \\cos x$ có tập xác định là $\\mathbb{R}$",
        "Hàm số $y = \\cos x$ có tập giá trị là $[-1; 1]$",
        "Hàm số $y = \\cos x$ là hàm số lẻ",
        "Hàm số $y = \\cos x$ tuần hoàn với chu kì $2\\pi$"
      ],
      "correctIndex": 2,
      "explanation": "Vì $\\cos(-x) = \\cos x$ với mọi $x \\in \\mathbb{R}$ nên $y = \\cos x$ là **hàm số chẵn** (không phải hàm lẻ)."
    },
    {
      "id": "g11_c1_b3_q2",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b3",
      "question": "Trong các hàm số sau đây, hàm số nào là hàm số tuần hoàn? (BT 1.28 SGK)",
      "options": [
        "$y = \\tan x + x$",
        "$y = x^2 + 1$",
        "$y = \\cot x$",
        "$y = \\dfrac{\\sin x}{x}$"
      ],
      "correctIndex": 2,
      "explanation": "Hàm số $y = \\cot x$ tuần hoàn với chu kì $T = \\pi$. Các hàm còn lại có chứa đa thức $x$ nên không tuần hoàn."
    },
    {
      "id": "g11_c1_b3_q3",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b3",
      "question": "Tập xác định của hàm số $y = \\dfrac{\\cos x}{\\sin x - 1}$ là: (BT 1.30 SGK)",
      "options": [
        "$\\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$",
        "$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k2\\pi \\;\\middle|\\; k \\in \\mathbb{Z}\\right\\}$",
        "$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\;\\middle|\\; k \\in \\mathbb{Z}\\right\\}$",
        "$\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$"
      ],
      "correctIndex": 1,
      "explanation": "Điều kiện: $\\sin x - 1 \\neq 0 \\Leftrightarrow \\sin x \\neq 1 \\Leftrightarrow x \\neq \\dfrac{\\pi}{2} + k2\\pi$ ($k \\in \\mathbb{Z}$)."
    },
    {
      "id": "g11_c1_b3_q4",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b3",
      "question": "Tập giá trị của hàm số $y = 2\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) - 1$ là: (BT 1.33a SGK)",
      "options": [
        "$[-1; 1]$",
        "$[-3; 1]$",
        "$[-2; 2]$",
        "$[-1; 3]$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $-1 \\le \\cos\\left(2x - \\dfrac{\\pi}{3}\\right) \\le 1$ nên $-2 - 1 \\le y \\le 2 - 1 \\Leftrightarrow -3 \\le y \\le 1$. Tập giá trị là $[-3; 1]$."
    },
    {
      "id": "g11_c1_b3_q5",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b3",
      "question": "Huyết áp của một người được mô hình hóa bởi $p(t) = 115 + 25\\sin(160\\pi t)$ ($t$ tính bằng phút). Chu kì tuần hoàn $T$ của hàm số $p(t)$ là: (BT 1.35 SGK)",
      "options": [
        "$T = \\dfrac{1}{80}\\text{ phút}$",
        "$T = 80\\text{ phút}$",
        "$T = \\dfrac{1}{160}\\text{ phút}$",
        "$T = 160\\pi\\text{ phút}$"
      ],
      "correctIndex": 0,
      "explanation": "Chu kì của hàm $y = A\\sin(\\omega t + \\varphi)$ là $T = \\dfrac{2\\pi}{|\\omega|} = \\dfrac{2\\pi}{160\\pi} = \\dfrac{1}{80}\\text{ phút}$ (tương ứng $80$ nhịp tim mỗi phút)."
    },
    {
      "id": "g11_c1_b3_q6",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b3",
      "question": "Giá trị lớn nhất của hàm số $y = \\sin x + \\cos x$ trên $\\mathbb{R}$ bằng: (BT 1.33b SGK)",
      "options": [
        "$1$",
        "$2$",
        "$\\sqrt{2}$",
        "$\\dfrac{\\sqrt{2}}{2}$"
      ],
      "correctIndex": 2,
      "explanation": "Biến đổi $\\sin x + \\cos x = \\sqrt{2}\\sin\\left(x + \\dfrac{\\pi}{4}\\right) \\in [-\\sqrt{2}; \\sqrt{2}]$, nên giá trị lớn nhất bằng $\\sqrt{2}$."
    },
    {
      "id": "g11_c1_b4_q1",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b4",
      "question": "Tất cả các nghiệm của phương trình $\\sin x = \\dfrac{1}{2}$ là:",
      "options": [
        "$x = \\pm\\dfrac{\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\dfrac{5\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $x = \\dfrac{2\\pi}{3} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$)"
      ],
      "correctIndex": 1,
      "explanation": "$\\sin x = \\sin\\dfrac{\\pi}{6} \\Leftrightarrow x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\pi - \\dfrac{\\pi}{6} + k2\\pi = \\dfrac{5\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$)."
    },
    {
      "id": "g11_c1_b4_q2",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b4",
      "question": "Tất cả các nghiệm của phương trình $\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$ là:",
      "options": [
        "$x = \\dfrac{\\pi}{3} + k\\pi$ hoặc $x = k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $x = k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{6} + k\\pi$ hoặc $x = -\\dfrac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{2\\pi}{3} + k2\\pi$ ($k \\in \\mathbb{Z}$)"
      ],
      "correctIndex": 0,
      "explanation": "$2x - \\dfrac{\\pi}{3} = \\pm\\dfrac{\\pi}{3} + k2\\pi \\Leftrightarrow x = \\dfrac{\\pi}{3} + k\\pi$ hoặc $x = k\\pi$ ($k \\in \\mathbb{Z}$)."
    },
    {
      "id": "g11_c1_b4_q3",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b4",
      "question": "Phương trình $\\tan x = \\sqrt{3}$ có tập nghiệm là:",
      "options": [
        "$x = \\dfrac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$)",
        "$x = \\pm\\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$)"
      ],
      "correctIndex": 2,
      "explanation": "Phương trình $\\tan x = \\tan\\alpha \\Leftrightarrow x = \\alpha + k\\pi$. Vì $\\tan\\dfrac{\\pi}{3} = \\sqrt{3}$ nên $x = \\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$)."
    },
    {
      "id": "g11_c1_b4_q4",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b4",
      "question": "Trên đoạn $[0; 2\\pi]$, phương trình $\\sin\\left(2x + \\dfrac{\\pi}{6}\\right) = \\dfrac{1}{2}$ có bao nhiêu nghiệm?",
      "options": [
        "$3$",
        "$4$",
        "$5$",
        "$2$"
      ],
      "correctIndex": 2,
      "explanation": "Giải ra $x = k\\pi$ hoặc $x = \\dfrac{\\pi}{3} + k\\pi$. Thuộc $[0; 2\\pi]$ có $5$ nghiệm: $0;\\; \\dfrac{\\pi}{3};\\; \\pi;\\; \\dfrac{4\\pi}{3};\\; 2\\pi$."
    },
    {
      "id": "g11_c1_b4_q5",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b4",
      "question": "Với giá trị nào của tham số $m$ thì phương trình $\\cos x = m - 1$ **vô nghiệm**?",
      "options": [
        "$0 \\le m \\le 2$",
        "$m < 0$ hoặc $m > 2$",
        "$-1 \\le m \\le 1$",
        "$m = 1$"
      ],
      "correctIndex": 1,
      "explanation": "Phương trình $\\cos x = M$ vô nghiệm khi $|M| > 1 \\Leftrightarrow |m - 1| > 1 \\Leftrightarrow m < 0$ hoặc $m > 2$."
    },
    {
      "id": "g11_c1_b4_q6",
      "grade": 11,
      "chapterId": "g11_c1",
      "lessonId": "g11_c1_b4",
      "question": "Đồ thị của hai hàm số $y = \\sin x$ và $y = \\cos x$ cắt nhau tại bao nhiêu điểm có hoành độ thuộc đoạn $\\left[-2\\pi; \\dfrac{5\\pi}{2}\\right]$? (BT 1.29 SGK)",
      "options": [
        "$5$",
        "$6$",
        "$4$",
        "$7$"
      ],
      "correctIndex": 0,
      "explanation": "Phương trình hoành độ giao điểm: $\\sin x = \\cos x \\Leftrightarrow \\tan x = 1 \\Leftrightarrow x = \\dfrac{\\pi}{4} + k\\pi$. Xét $-2\\pi \\le \\dfrac{\\pi}{4} + k\\pi \\le \\dfrac{5\\pi}{2} \\Leftrightarrow -2{,}25 \\le k \\le 2{,}25 \\Rightarrow k \\in \\{-2; -1; 0; 1; 2\\}$ ($5$ giao điểm)."
    },
    {
      "id": "g11_c2_b5_q1",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b5",
      "question": "Khẳng định nào sau đây là **sai** về tính chất của dãy số? (BT 2.22 SGK)",
      "options": [
        "Một dãy số tăng thì bị chặn dưới",
        "Một dãy số giảm thì bị chặn trên",
        "Một dãy số bị chặn thì phải tăng hoặc giảm",
        "Một dãy số không đổi thì bị chặn"
      ],
      "correctIndex": 2,
      "explanation": "Dãy số $u_n = (-1)^n$ bị chặn (vì $-1 \\le u_n \\le 1$) nhưng đan dấu nên không tăng cũng không giảm."
    },
    {
      "id": "g11_c2_b5_q2",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b5",
      "question": "Cho dãy số $1;\\; \\dfrac{1}{2};\\; \\dfrac{1}{4};\\; \\dfrac{1}{8};\\; \\dots$ (số hạng sau bằng một nửa số hạng liền trước). Công thức số hạng tổng quát $u_n$ ($n \\ge 1$) là: (BT 2.23 SGK)",
      "options": [
        "$u_n = \\left(\\dfrac{1}{2}\\right)^n$",
        "$u_n = \\dfrac{(-1)^n}{2^{n-1}}$",
        "$u_n = \\dfrac{1}{2n}$",
        "$u_n = \\left(\\dfrac{1}{2}\\right)^{n-1}$"
      ],
      "correctIndex": 3,
      "explanation": "Thử $n = 1 \\Rightarrow u_1 = \\left(\\dfrac{1}{2}\\right)^0 = 1$; $n = 2 \\Rightarrow u_2 = \\dfrac{1}{2}$; $n = 3 \\Rightarrow u_3 = \\dfrac{1}{4}$."
    },
    {
      "id": "g11_c2_b5_q3",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b5",
      "question": "Cho dãy số $(u_n)$ với $u_n = \\dfrac{n + 1}{n}$ ($n \\in \\mathbb{N}^*$). Khẳng định nào sau đây **đúng**?",
      "options": [
        "Dãy số $(u_n)$ là dãy số tăng",
        "Dãy số $(u_n)$ là dãy số giảm",
        "Dãy số $(u_n)$ không bị chặn trên",
        "$u_5 = \\dfrac{5}{6}$"
      ],
      "correctIndex": 1,
      "explanation": "Viết $u_n = 1 + \\dfrac{1}{n}$. Khi $n$ tăng thì $\\dfrac{1}{n}$ giảm nên $u_{n+1} < u_n$ với mọi $n \\ge 1$, tức là dãy số giảm."
    },
    {
      "id": "g11_c2_b5_q4",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b5",
      "question": "Cho dãy số $(u_n)$ xác định bởi $u_1 = 2$ và $u_{n+1} = 2u_n + 1$ ($n \\ge 1$). Số hạng thứ ba $u_3$ bằng:",
      "options": [
        "$5$",
        "$9$",
        "$11$",
        "$7$"
      ],
      "correctIndex": 2,
      "explanation": "Tính lần lượt theo hệ thức truy hồi: $u_2 = 2 \\cdot 2 + 1 = 5$; $u_3 = 2 \\cdot 5 + 1 = 11$."
    },
    {
      "id": "g11_c2_b5_q5",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b5",
      "question": "Dãy số $(u_n)$ với $u_n = \\dfrac{2n + 1}{n + 2}$ ($n \\in \\mathbb{N}^*$) bị chặn trên bởi số nào sau đây?",
      "options": [
        "$1$",
        "$\\dfrac{3}{2}$",
        "$2$",
        "$\\dfrac{5}{4}$"
      ],
      "correctIndex": 2,
      "explanation": "Ta có $u_n = \\dfrac{2(n + 2) - 3}{n + 2} = 2 - \\dfrac{3}{n + 2} < 2$ với mọi $n \\in \\mathbb{N}^*$, nên dãy bị chặn trên bởi $2$."
    },
    {
      "id": "g11_c2_b5_q6",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b5",
      "question": "Cho dãy số $(u_n)$ có $u_n = n^2 - 4n + 7$ ($n \\in \\mathbb{N}^*$). Giá trị nhỏ nhất của $u_n$ là:",
      "options": [
        "$7$",
        "$3$",
        "$4$",
        "$0$"
      ],
      "correctIndex": 1,
      "explanation": "Biến đổi $u_n = (n - 2)^2 + 3 \\ge 3$ với mọi $n \\in \\mathbb{N}^*$. Dấu bằng đạt tại $n = 2$ ($u_2 = 3$)."
    },
    {
      "id": "g11_c2_b6_q1",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b6",
      "question": "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -3$ và công sai $d = 4$. Số hạng $u_{10}$ bằng:",
      "options": [
        "$37$",
        "$40$",
        "$29$",
        "$33$"
      ],
      "correctIndex": 3,
      "explanation": "Công thức số hạng tổng quát: $u_{10} = u_1 + 9d = -3 + 9 \\cdot 4 = 33$."
    },
    {
      "id": "g11_c2_b6_q2",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b6",
      "question": "Cho dãy số $(u_n)$ với $u_n = 3n + 6$. Khẳng định nào sau đây là **đúng**? (BT 2.24 SGK)",
      "options": [
        "$(u_n)$ là cấp số cộng với công sai $d = 3$",
        "$(u_n)$ là cấp số cộng với công sai $d = 6$",
        "$(u_n)$ là cấp số nhân với công bội $q = 3$",
        "$(u_n)$ là cấp số nhân với công bội $q = 6$"
      ],
      "correctIndex": 0,
      "explanation": "Hiệu $u_{n+1} - u_n = [3(n+1) + 6] - (3n + 6) = 3$ không đổi nên $(u_n)$ là cấp số cộng với $d = 3$."
    },
    {
      "id": "g11_c2_b6_q3",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b6",
      "question": "Tổng $100$ số hạng đầu của dãy số $(u_n)$ với $u_n = 2n - 1$ là: (BT 2.26 SGK)",
      "options": [
        "$199$",
        "$2^{100} - 1$",
        "$10\\,000$",
        "$9\\,999$"
      ],
      "correctIndex": 2,
      "explanation": "Dãy số lẻ $u_1 = 1, u_{100} = 199$ là cấp số cộng có $d = 2$: $$S_{100} = \\dfrac{100(u_1 + u_{100})}{2} = \\dfrac{100(1 + 199)}{2} = 10\\,000$$"
    },
    {
      "id": "g11_c2_b6_q4",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b6",
      "question": "Một rạp hát có $20$ hàng ghế, hàng đầu có $18$ ghế, mỗi hàng sau nhiều hơn hàng liền trước $4$ ghế. Tổng số ghế của rạp là:",
      "options": [
        "$1080$ ghế",
        "$1120$ ghế",
        "$1200$ ghế",
        "$960$ ghế"
      ],
      "correctIndex": 1,
      "explanation": "Áp dụng tổng cấp số cộng với $u_1 = 18, d = 4, n = 20$: $$S_{20} = \\dfrac{20(2 \\cdot 18 + 19 \\cdot 4)}{2} = 1120\\text{ ghế}$$"
    },
    {
      "id": "g11_c2_b6_q5",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b6",
      "question": "Mặt sàn tầng một cao hơn mặt sân $0{,}6\\text{ m}$. Cầu thang lên tầng hai gồm $25$ bậc, mỗi bậc cao $16\\text{ cm}$. Độ cao của sàn tầng hai so với mặt sân là: (BT 2.31 SGK)",
      "options": [
        "$4{,}0\\text{ m}$",
        "$4{,}6\\text{ m}$",
        "$4{,}44\\text{ m}$",
        "$5{,}2\\text{ m}$"
      ],
      "correctIndex": 1,
      "explanation": "Đổi $16\\text{ cm} = 0{,}16\\text{ m}$. Độ cao sàn tầng hai (bậc thứ 25) so với mặt sân là $0{,}6 + 25 \\cdot 0{,}16 = 4{,}6\\text{ m}$."
    },
    {
      "id": "g11_c2_b6_q6",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b6",
      "question": "Ba số $x - 1;\\; 5;\\; 2x + 2$ theo thứ tự lập thành một cấp số cộng. Giá trị của $x$ bằng:",
      "options": [
        "$x = 3$",
        "$x = 4$",
        "$x = 2$",
        "$x = 5$"
      ],
      "correctIndex": 0,
      "explanation": "Tính chất trung bình cộng CSC: $(x - 1) + (2x + 2) = 2 \\cdot 5 \\Leftrightarrow 3x + 1 = 10 \\Leftrightarrow x = 3$."
    },
    {
      "id": "g11_c2_b7_q1",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b7",
      "question": "Trong các dãy số cho bởi công thức truy hồi sau, dãy số nào là **cấp số nhân**? (BT 2.25 SGK)",
      "options": [
        "$u_1 = -1,\\; u_{n+1} = u_n^2$",
        "$u_1 = -1,\\; u_{n+1} = 2u_n$",
        "$u_1 = -1,\\; u_{n+1} = u_n + 2$",
        "$u_1 = -1,\\; u_{n+1} = u_n - 2$"
      ],
      "correctIndex": 1,
      "explanation": "Cấp số nhân thỏa mãn $u_{n+1} = q \\cdot u_n$ với $q$ không đổi. Dãy $u_{n+1} = 2u_n$ là CSN với công bội $q = 2$."
    },
    {
      "id": "g11_c2_b7_q2",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b7",
      "question": "Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 3$ và công bội $q = -2$. Số hạng $u_6$ bằng:",
      "options": [
        "$96$",
        "$-48$",
        "$48$",
        "$-96$"
      ],
      "correctIndex": 3,
      "explanation": "$u_6 = u_1 \\cdot q^5 = 3 \\cdot (-2)^5 = 3 \\cdot (-32) = -96$."
    },
    {
      "id": "g11_c2_b7_q3",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b7",
      "question": "Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và $u_4 = 54$. Tổng $5$ số hạng đầu tiên $S_5$ của cấp số nhân đó bằng:",
      "options": [
        "$162$",
        "$243$",
        "$242$",
        "$121$"
      ],
      "correctIndex": 2,
      "explanation": "$u_4 = u_1 q^3 \\Rightarrow q^3 = 27 \\Rightarrow q = 3$. Tổng $S_5 = 2 \\cdot \\dfrac{1 - 3^5}{1 - 3} = 242$."
    },
    {
      "id": "g11_c2_b7_q4",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b7",
      "question": "Ba số dương $x;\\; 6;\\; 18$ theo thứ tự lập thành một cấp số nhân. Giá trị của $x$ bằng:",
      "options": [
        "$2$",
        "$3$",
        "$-6$",
        "$12$"
      ],
      "correctIndex": 0,
      "explanation": "Tính chất cấp số nhân $u_k^2 = u_{k-1} \\cdot u_{k+1} \\Rightarrow 6^2 = 18x \\Rightarrow x = 2$."
    },
    {
      "id": "g11_c2_b7_q5",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b7",
      "question": "Ban đầu có $100$ tế bào vi khuẩn *E. coli*, cứ sau mỗi $20$ phút mỗi tế bào lại phân đôi một lần. Sau $2$ giờ nuôi cấy, số tế bào vi khuẩn thu được là:",
      "options": [
        "$3200$",
        "$6400$",
        "$12\\,800$",
        "$1600$"
      ],
      "correctIndex": 1,
      "explanation": "Thời gian $2$ giờ $= 120$ phút ứng với $n = \\dfrac{120}{20} = 6$ lần phân đôi: $N = 100 \\cdot 2^6 = 6400$ tế bào."
    },
    {
      "id": "g11_c2_b7_q6",
      "grade": 11,
      "chapterId": "g11_c2",
      "lessonId": "g11_c2_b7",
      "question": "Ba số có tổng bằng $18$ lập thành một cấp số cộng; nếu lần lượt cộng thêm $1; 2; 7$ vào ba số đó thì được một cấp số nhân. Tích của ba số ban đầu có thể là:",
      "options": [
        "$162$",
        "$120$",
        "$216$",
        "$180$"
      ],
      "correctIndex": 0,
      "explanation": "Gọi ba số là $6 - d;\\; 6;\\; 6 + d$. Cộng $1; 2; 7$ được $7-d;\\; 8;\\; 13+d$ là CSN $\\Rightarrow (7-d)(13+d) = 64 \\Rightarrow d = 3$ (bộ $3; 6; 9$ có tích $162$) hoặc $d = -9$ (bộ $15; 6; -3$ có tích $-270$)."
    },
    {
      "id": "g11_c3_b8_q1",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b8",
      "question": "Trong mẫu số liệu ghép nhóm, giá trị đại diện của nhóm $[20; 40)$ là: (BT 3.8 SGK)",
      "options": [
        "$10$",
        "$20$",
        "$30$",
        "$40$"
      ],
      "correctIndex": 2,
      "explanation": "Giá trị đại diện của nhóm $[a_i; a_{i+1})$ bằng $\\dfrac{a_i + a_{i+1}}{2} = \\dfrac{20 + 40}{2} = 30$."
    },
    {
      "id": "g11_c3_b8_q2",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b8",
      "question": "Trong một mẫu số liệu ghép nhóm, nhóm $[15; 25)$ có độ dài nhóm $h$ và giá trị đại diện $c$ lần lượt là:",
      "options": [
        "$h = 10,\\; c = 20$",
        "$h = 20,\\; c = 10$",
        "$h = 10,\\; c = 15$",
        "$h = 5,\\; c = 20$"
      ],
      "correctIndex": 0,
      "explanation": "Độ dài nhóm $h = 25 - 15 = 10$; giá trị đại diện $c = \\dfrac{15 + 25}{2} = 20$."
    },
    {
      "id": "g11_c3_b8_q3",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b8",
      "question": "Khảo sát thời gian tập thể dục trong ngày của học sinh khối 11 thu được các nhóm $[0;20): 5$, $[20;40): 9$, $[40;60): 12$, $[60;80): 10$, $[80;100): 6$. Cỡ mẫu $n$ bằng: (BT 3.8 SGK)",
      "options": [
        "$40$",
        "$42$",
        "$44$",
        "$36$"
      ],
      "correctIndex": 1,
      "explanation": "Cỡ mẫu bằng tổng các tần số: $n = 5 + 9 + 12 + 10 + 6 = 42$."
    },
    {
      "id": "g11_c3_b8_q4",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b8",
      "question": "Khi ghép nhóm mẫu số liệu, nhóm $[a; b)$ bao gồm các giá trị $x$ thỏa mãn điều kiện nào?",
      "options": [
        "$a < x < b$",
        "$a \\le x \\le b$",
        "$a \\le x < b$",
        "$a < x \\le b$"
      ],
      "correctIndex": 2,
      "explanation": "Kí hiệu nửa khoảng $[a; b)$ gồm mọi giá trị $x$ sao cho $a \\le x < b$ (gồm đầu mút trái $a$, không gồm đầu mút phải $b$)."
    },
    {
      "id": "g11_c3_b8_q5",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b8",
      "question": "Cho bảng tần số ghép nhóm: $[10;20): 6$, $[20;30): 8$, $[30;40): 12$, $[40;50): 7$, $[50;60): 3$. Tần số tích lũy đến hết nhóm $[30; 40)$ là:",
      "options": [
        "$12$",
        "$14$",
        "$26$",
        "$33$"
      ],
      "correctIndex": 2,
      "explanation": "Tần số tích lũy đến nhóm thứ 3 là $cf_3 = m_1 + m_2 + m_3 = 6 + 8 + 12 = 26$."
    },
    {
      "id": "g11_c3_b8_q6",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b8",
      "question": "Cho mẫu số liệu ghép nhóm có cỡ mẫu $n = 50$, trong đó nhóm $[70; 90)$ có tần số là $18$. Tần số tương đối của nhóm $[70; 90)$ bằng:",
      "options": [
        "$18\\%$",
        "$36\\%$",
        "$25\\%$",
        "$45\\%$"
      ],
      "correctIndex": 1,
      "explanation": "Tần số tương đối $f_i = \\dfrac{m_i}{n} \\cdot 100\\% = \\dfrac{18}{50} \\cdot 100\\% = 36\\%$."
    },
    {
      "id": "g11_c3_b9_q1",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b9",
      "question": "Cho mẫu số liệu ghép nhóm chiều cao có các nhóm $[150;155): 4$, $[155;160): 9$, $[160;165): 15$, $[165;170): 8$, $[170;175): 4$. Giá trị đại diện của **nhóm chứa mốt** là:",
      "options": [
        "$157{,}5$",
        "$162{,}5$",
        "$160$",
        "$167{,}5$"
      ],
      "correctIndex": 1,
      "explanation": "Nhóm chứa mốt có tần số lớn nhất là $[160; 165)$ ($m = 15$), giá trị đại diện là $\\dfrac{160 + 165}{2} = 162{,}5$."
    },
    {
      "id": "g11_c3_b9_q2",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b9",
      "question": "Cho mẫu số liệu thời gian làm bài ($n = 36$): $[10;20): 6$, $[20;30): 8$, $[30;40): 12$, $[40;50): 7$, $[50;60): 3$. Nhóm chứa **tứ phân vị thứ nhất $Q_1$** là:",
      "options": [
        "$[10; 20)$",
        "$[20; 30)$",
        "$[30; 40)$",
        "$[40; 50)$"
      ],
      "correctIndex": 1,
      "explanation": "Ta có $\\dfrac{n}{4} = 9$. Tần số tích lũy nhóm 1 là $6 < 9$; nhóm 2 là $6 + 8 = 14 \\ge 9$, nên nhóm chứa $Q_1$ là $[20; 30)$."
    },
    {
      "id": "g11_c3_b9_q3",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b9",
      "question": "Điểm kiểm tra của $40$ học sinh: $[4;5): 3$, $[5;6): 6$, $[6;7): 10$, $[7;8): 12$, $[8;9): 6$, $[9;10): 3$. Nhóm chứa **trung vị $M_e$** là:",
      "options": [
        "$[5; 6)$",
        "$[6; 7)$",
        "$[7; 8)$",
        "$[8; 9)$"
      ],
      "correctIndex": 2,
      "explanation": "Cỡ mẫu $n = 40 \\Rightarrow \\dfrac{n}{2} = 20$. Tần số tích lũy đến $[6; 7)$ là $3 + 6 + 10 = 19 < 20$; đến $[7; 8)$ là $31 \\ge 20$. Vậy nhóm chứa $M_e$ là $[7; 8)$."
    },
    {
      "id": "g11_c3_b9_q4",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b9",
      "question": "Khảo sát thời gian tự học (phút) của $50$ học sinh: $[30;50): 6$, $[50;70): 10$, $[70;90): 18$, $[90;110): 12$, $[110;130): 4$. Số trung bình $\\bar{x}$ của mẫu số liệu là:",
      "options": [
        "$78{,}4$ phút",
        "$79{,}2$ phút",
        "$80{,}0$ phút",
        "$81{,}5$ phút"
      ],
      "correctIndex": 1,
      "explanation": "Giá trị đại diện là $40; 60; 80; 100; 120$: $$\\bar{x} = \\dfrac{6\\cdot 40 + 10\\cdot 60 + 18\\cdot 80 + 12\\cdot 100 + 4\\cdot 120}{50} = \\dfrac{3960}{50} = 79{,}2\\text{ phút}$$"
    },
    {
      "id": "g11_c3_b9_q5",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b9",
      "question": "Với mẫu số liệu $50$ học sinh: $[30;50): 6$, $[50;70): 10$, $[70;90): 18$, $[90;110): 12$, $[110;130): 4$, giá trị **trung vị $M_e$** bằng:",
      "options": [
        "$75$ phút",
        "$79{,}2$ phút",
        "$80$ phút",
        "$82$ phút"
      ],
      "correctIndex": 2,
      "explanation": "Nhóm chứa $M_e$ là $[70; 90)$ với $a_p = 70, m_p = 18, h = 20, cf_{p-1} = 16$: $$M_e = 70 + \\dfrac{25 - 16}{18} \\cdot 20 = 80\\text{ phút}$$"
    },
    {
      "id": "g11_c3_b9_q6",
      "grade": 11,
      "chapterId": "g11_c3",
      "lessonId": "g11_c3_b9",
      "question": "Khảo sát quãng đường đến trường (km) của $60$ học sinh: $[0;2): 8$, $[2;4): 16$, $[4;6): 20$, $[6;8): 10$, $[8;10): 6$. Giá trị **mốt $M_o$** (làm tròn đến hàng phần trăm) là:",
      "options": [
        "$4{,}57\\text{ km}$",
        "$4{,}86\\text{ km}$",
        "$4{,}60\\text{ km}$",
        "$5{,}00\\text{ km}$"
      ],
      "correctIndex": 0,
      "explanation": "Nhóm chứa mốt là $[4; 6)$ ($m_3 = 20, m_2 = 16, m_4 = 10, h = 2$): $$M_o = 4 + \\dfrac{20 - 16}{(20 - 16) + (20 - 10)} \\cdot 2 = 4 + \\dfrac{4}{7} \\approx 4{,}57\\text{ km}$$"
    },
    {
      "id": "g11_c4_b10_q1",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b10",
      "question": "Qua ba điểm không thẳng hàng trong không gian, xác định được bao nhiêu mặt phẳng?",
      "options": [
        "Không có mặt phẳng nào",
        "Duy nhất một mặt phẳng",
        "Hai mặt phẳng",
        "Vô số mặt phẳng"
      ],
      "correctIndex": 1,
      "explanation": "Tính chất thừa nhận: Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng."
    },
    {
      "id": "g11_c4_b10_q2",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b10",
      "question": "Nếu một đường thẳng có **hai điểm phân biệt** thuộc một mặt phẳng thì:",
      "options": [
        "Đường thẳng đó cắt mặt phẳng tại một điểm",
        "Đường thẳng đó song song với mặt phẳng",
        "Mọi điểm của đường thẳng đều thuộc mặt phẳng đó",
        "Đường thẳng đó chéo với mặt phẳng"
      ],
      "correctIndex": 2,
      "explanation": "Tính chất thừa nhận: Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó."
    },
    {
      "id": "g11_c4_b10_q3",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b10",
      "question": "Hình tứ diện có tất cả bao nhiêu cạnh và bao nhiêu mặt?",
      "options": [
        "$4$ cạnh, $4$ mặt",
        "$6$ cạnh, $4$ mặt",
        "$6$ cạnh, $6$ mặt",
        "$8$ cạnh, $4$ mặt"
      ],
      "correctIndex": 1,
      "explanation": "Hình tứ diện $ABCD$ có $4$ đỉnh, $4$ mặt là các tam giác và $6$ cạnh ($AB, AC, AD, BC, BD, CD$)."
    },
    {
      "id": "g11_c4_b10_q4",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b10",
      "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là tứ giác có hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là:",
      "options": [
        "Đường thẳng $SA$",
        "Đường thẳng $SO$",
        "Đường thẳng $AB$",
        "Đường thẳng $SC$"
      ],
      "correctIndex": 1,
      "explanation": "$S$ là điểm chung thứ nhất; $O = AC \\cap BD \\Rightarrow O \\in (SAC) \\cap (SBD)$ là điểm chung thứ hai. Vậy giao tuyến là $SO$."
    },
    {
      "id": "g11_c4_b10_q5",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b10",
      "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N$ là trung điểm $SB, SD$; $K$ là giao điểm của $(AMN)$ với $SC$. Tỉ số $\\dfrac{SK}{SC}$ bằng: (BT 4.39 SGK)",
      "options": [
        "$\\dfrac{1}{2}$",
        "$\\dfrac{1}{3}$",
        "$\\dfrac{1}{4}$",
        "$\\dfrac{2}{3}$"
      ],
      "correctIndex": 1,
      "explanation": "Gọi $O = AC \\cap BD$, $I = MN \\cap SO$ ($I$ là trung điểm $SO$). Trong $\\triangle SAC$, đường thẳng $AI$ cắt $SC$ tại $K$; kẻ $OE \\parallel AK$ ($E \\in SC$) suy ra $SK = KE = EC \\Rightarrow \\dfrac{SK}{SC} = \\dfrac{1}{3}$."
    },
    {
      "id": "g11_c4_b11_q1",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b11",
      "question": "Hai đường thẳng trong không gian được gọi là **song song** khi và chỉ khi:",
      "options": [
        "Chúng không có điểm chung",
        "Chúng cùng nằm trong một mặt phẳng và không có điểm chung",
        "Không có mặt phẳng nào chứa cả hai đường thẳng",
        "Chúng cùng cắt một đường thẳng thứ ba"
      ],
      "correctIndex": 1,
      "explanation": "Trong không gian, hai đường thẳng không có điểm chung có thể song song (đồng phẳng) hoặc chéo nhau (không đồng phẳng)."
    },
    {
      "id": "g11_c4_b11_q2",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b11",
      "question": "Hai đường thẳng **chéo nhau** trong không gian thì:",
      "options": [
        "Có một điểm chung duy nhất",
        "Cùng nằm trong một mặt phẳng",
        "Không đồng phẳng và không có điểm chung",
        "Luôn vuông góc với nhau"
      ],
      "correctIndex": 2,
      "explanation": "Hai đường thẳng chéo nhau là hai đường thẳng không cùng nằm trong bất kì mặt phẳng nào (do đó cũng không có điểm chung)."
    },
    {
      "id": "g11_c4_b11_q3",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b11",
      "question": "Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Vị trí tương đối của $MN$ và $BC$ là:",
      "options": [
        "Cắt nhau",
        "Chéo nhau",
        "Song song với nhau",
        "Trùng nhau"
      ],
      "correctIndex": 2,
      "explanation": "$MN$ là đường trung bình của $\\triangle ABC$ nên $MN \\parallel BC$."
    },
    {
      "id": "g11_c4_b11_q4",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b11",
      "question": "Trong tứ diện $ABCD$, cặp đường thẳng nào sau đây là **hai đường thẳng chéo nhau**?",
      "options": [
        "$AB$ và $AC$",
        "$AB$ và $BC$",
        "$AB$ và $CD$",
        "$BC$ và $BD$"
      ],
      "correctIndex": 2,
      "explanation": "Nếu $AB$ và $CD$ đồng phẳng thì bốn đỉnh $A, B, C, D$ cùng thuộc một mặt phẳng (trái giả thiết tứ diện), nên $AB$ và $CD$ chéo nhau."
    },
    {
      "id": "g11_c4_b11_q5",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b11",
      "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là: (BT 4.41 SGK)",
      "options": [
        "Đường thẳng $SO$",
        "Đường thẳng đi qua $S$ và song song với $AB, CD$",
        "Đường thẳng đi qua $S$ và song song với $AD$",
        "Đường thẳng $AB$"
      ],
      "correctIndex": 1,
      "explanation": "Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$ và lần lượt chứa hai đường thẳng song song $AB \\parallel CD$, nên giao tuyến là đường thẳng qua $S$ song song với $AB, CD$."
    },
    {
      "id": "g11_c4_b12_q1",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b12",
      "question": "Cho đường thẳng $a \\parallel (P)$. Mặt phẳng $(Q)$ chứa $a$ và cắt $(P)$ theo giao tuyến $b$. Vị trí tương đối của $a$ và $b$ là: (BT 4.35 SGK)",
      "options": [
        "Chéo nhau",
        "Cắt nhau",
        "Song song",
        "Trùng nhau"
      ],
      "correctIndex": 2,
      "explanation": "Định lí giao tuyến: Nếu $a \\parallel (P)$ và $(Q)$ chứa $a$ cắt $(P)$ theo giao tuyến $b$ thì $a \\parallel b$."
    },
    {
      "id": "g11_c4_b12_q2",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b12",
      "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N$ là trung điểm $SA, SD$. Đường thẳng $MN$ song song với mặt phẳng nào sau đây?",
      "options": [
        "$(SAB)$",
        "$(SBC)$",
        "$(SCD)$",
        "$(SAC)$"
      ],
      "correctIndex": 1,
      "explanation": "$MN \\parallel AD$ (đường trung bình $\\triangle SAD$), mà $AD \\parallel BC \\subset (SBC)$ và $MN \\not\\subset (SBC) \\Rightarrow MN \\parallel (SBC)$."
    },
    {
      "id": "g11_c4_b12_q3",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b12",
      "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành, $M$ là trung điểm $SD$. Đường thẳng $SB$ song song với mặt phẳng nào? (BT 4.36 SGK)",
      "options": [
        "$(CDM)$",
        "$(ACM)$",
        "$(ADM)$",
        "$(ACD)$"
      ],
      "correctIndex": 1,
      "explanation": "Gọi $O = AC \\cap BD$ ($O$ là trung điểm $BD$). Trong $\\triangle SBD$, $OM$ là đường trung bình nên $OM \\parallel SB$. Vì $OM \\subset (ACM)$ và $SB \\not\\subset (ACM)$ nên $SB \\parallel (ACM)$."
    },
    {
      "id": "g11_c4_b12_q4",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b12",
      "question": "Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Gọi $G, K$ lần lượt là trọng tâm $\\triangle SAD$ và $\\triangle SCD$. Khẳng định nào sau đây **đúng**? (BT 4.44 SGK)",
      "options": [
        "$GK$ cắt $(ABCD)$",
        "$GK \\parallel (ABCD)$",
        "$GK \\subset (ABCD)$",
        "$GK \\parallel SA$"
      ],
      "correctIndex": 1,
      "explanation": "Gọi $P, Q$ là trung điểm $AD, CD$. Ta có $\\dfrac{SG}{SP} = \\dfrac{SK}{SQ} = \\dfrac{2}{3} \\Rightarrow GK \\parallel PQ \\subset (ABCD) \\Rightarrow GK \\parallel (ABCD)$."
    },
    {
      "id": "g11_c4_b12_q5",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b12",
      "question": "Cho tứ diện $ABCD$, điểm $M$ thuộc cạnh $AB$ sao cho $BM = 3AM$. Mặt phẳng $(P)$ qua $M$ song song với $BC$ và $AD$, cắt $CD$ tại $K$. Tỉ số $\\dfrac{KC}{CD}$ bằng: (BT 4.46 SGK)",
      "options": [
        "$\\dfrac{1}{4}$",
        "$\\dfrac{1}{3}$",
        "$\\dfrac{3}{4}$",
        "$\\dfrac{2}{3}$"
      ],
      "correctIndex": 2,
      "explanation": "$(P)$ cắt $(ABC)$ theo $MN \\parallel BC$ ($N \\in AC$) $\\Rightarrow \\dfrac{AN}{AC} = \\dfrac{AM}{AB} = \\dfrac{1}{4} \\Rightarrow \\dfrac{CN}{CA} = \\dfrac{3}{4}$. $(P)$ cắt $(ACD)$ theo $NK \\parallel AD \\Rightarrow \\dfrac{KC}{CD} = \\dfrac{CN}{CA} = \\dfrac{3}{4}$."
    },
    {
      "id": "g11_c4_b13_q1",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b13",
      "question": "Điều kiện đủ để hai mặt phẳng phân biệt $(P)$ và $(Q)$ song song với nhau là:",
      "options": [
        "$(P)$ chứa một đường thẳng song song với $(Q)$",
        "$(P)$ chứa hai đường thẳng song song cùng song song với $(Q)$",
        "$(P)$ chứa hai đường thẳng **cắt nhau** cùng song song với $(Q)$",
        "$(P)$ và $(Q)$ cùng cắt mặt phẳng $(R)$"
      ],
      "correctIndex": 2,
      "explanation": "Dấu hiệu nhận biết chuẩn: Nếu mặt phẳng $(P)$ chứa hai đường thẳng **cắt nhau** $a, b$ và $a, b$ cùng song song với $(Q)$ thì $(P) \\parallel (Q)$."
    },
    {
      "id": "g11_c4_b13_q2",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b13",
      "question": "Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(AB'D')$ song song với mặt phẳng nào sau đây? (BT 4.37 SGK)",
      "options": [
        "$(ABCD)$",
        "$(BCC'B')$",
        "$(BDA')$",
        "$(BDC')$"
      ],
      "correctIndex": 3,
      "explanation": "Ta có $B'D' \\parallel BD$ và $AD' \\parallel BC'$, mà $B'D', AD'$ cắt nhau trong $(AB'D')$ nên $(AB'D') \\parallel (BDC')$."
    },
    {
      "id": "g11_c4_b13_q3",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b13",
      "question": "Ba mặt phẳng $(P), (Q), (R)$ đôi một song song. Đường thẳng $a$ cắt $(P), (Q), (R)$ tại $A, B, C$ với $\\dfrac{AB}{BC} = \\dfrac{2}{3}$; đường thẳng $b$ cắt tại $A', B', C'$. Tỉ số $\\dfrac{A'B'}{B'C'}$ bằng: (BT 4.38 SGK)",
      "options": [
        "$\\dfrac{2}{3}$",
        "$\\dfrac{1}{2}$",
        "$\\dfrac{3}{2}$",
        "$\\dfrac{2}{5}$"
      ],
      "correctIndex": 0,
      "explanation": "Theo định lí Thalès trong không gian: $\\dfrac{A'B'}{B'C'} = \\dfrac{AB}{BC} = \\dfrac{2}{3}$."
    },
    {
      "id": "g11_c4_b13_q4",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b13",
      "question": "Ba mặt phẳng $(P), (Q), (R)$ đôi một song song chắn trên hai cát tuyến các đoạn $AB = 4, BC = 6$ ($B$ nằm giữa $A, C$) và $A'C' = 15$. Độ dài $A'B'$ bằng:",
      "options": [
        "$9$",
        "$5$",
        "$6$",
        "$10$"
      ],
      "correctIndex": 2,
      "explanation": "Định lí Thalès: $\\dfrac{A'B'}{AB} = \\dfrac{A'C'}{AC} \\Rightarrow \\dfrac{A'B'}{4} = \\dfrac{15}{10} \\Rightarrow A'B' = 6$."
    },
    {
      "id": "g11_c4_b13_q5",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b13",
      "question": "Các mặt bên của một hình lăng trụ bất kì luôn là hình gì?",
      "options": [
        "Hình chữ nhật",
        "Hình bình hành",
        "Hình thoi",
        "Hình thang không song song"
      ],
      "correctIndex": 1,
      "explanation": "Trong hình lăng trụ, các cạnh bên đôi một song song và bằng nhau nên mọi mặt bên đều là **hình bình hành** (chỉ khi là lăng trụ đứng thì các mặt bên mới là hình chữ nhật)."
    },
    {
      "id": "g11_c4_b14_q1",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b14",
      "question": "Cho hình hộp $ABCD.A'B'C'D'$ có $M, M'$ lần lượt là trung điểm $BC, B'C'$. Hình chiếu của $\\triangle B'DM$ qua phép chiếu song song lên $(A'B'C'D')$ theo phương $AA'$ là: (BT 4.40 SGK)",
      "options": [
        "$\\triangle B'A'M'$",
        "$\\triangle C'D'M'$",
        "$\\triangle DMM'$",
        "$\\triangle B'D'M'$"
      ],
      "correctIndex": 3,
      "explanation": "Theo phương chiếu $AA'$, ảnh của $B'$ là $B'$, ảnh của $D$ là $D'$ (vì $DD' \\parallel AA'$), ảnh của $M$ là $M'$ (vì $MM' \\parallel BB' \\parallel AA'$). Vậy ảnh là $\\triangle B'D'M'$."
    },
    {
      "id": "g11_c4_b14_q2",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b14",
      "question": "Cho hình hộp $ABCD.A'B'C'D'$ có $O, O'$ lần lượt là tâm hai đáy $ABCD$ và $A'B'C'D'$. Hình chiếu song song của $\\triangle OAB$ lên $(A'B'C'D')$ theo phương $AA'$ là:",
      "options": [
        "$\\triangle O'C'D'$",
        "$\\triangle A'B'C'$",
        "$\\triangle O'A'D'$",
        "$\\triangle O'A'B'$"
      ],
      "correctIndex": 3,
      "explanation": "Vì $OO' \\parallel AA' \\parallel BB'$ nên ảnh chiếu song song của $O, A, B$ lần lượt là $O', A', B'$."
    },
    {
      "id": "g11_c4_b14_q3",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b14",
      "question": "Qua phép chiếu song song (với các đường thẳng không song song phương chiếu), tính chất nào sau đây **không** được bảo toàn?",
      "options": [
        "Tính thẳng hàng của ba điểm",
        "Thứ tự ba điểm thẳng hàng",
        "Tỉ số hai đoạn thẳng cùng nằm trên một đường thẳng",
        "Số đo góc và độ dài đoạn thẳng bất kì"
      ],
      "correctIndex": 3,
      "explanation": "Phép chiếu song song bảo toàn tính thẳng hàng, thứ tự điểm, quan hệ song song và tỉ số độ dài hai đoạn thẳng cùng phương; không bảo toàn độ lớn góc hay độ dài."
    },
    {
      "id": "g11_c4_b14_q4",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b14",
      "question": "Hình nào dưới đây **không thể** là hình biểu diễn của một hình chữ nhật qua phép chiếu song song?",
      "options": [
        "Hình bình hành",
        "Hình chữ nhật",
        "Hình thoi",
        "Hình thang có hai cạnh đáy không bằng nhau"
      ],
      "correctIndex": 3,
      "explanation": "Hình chữ nhật có các cặp cạnh đối song song và bằng nhau nên hình biểu diễn phải là một hình bình hành (hình chữ nhật, hình thoi cũng là trường hợp riêng của hình bình hành), không thể là hình thang hai đáy khác nhau."
    },
    {
      "id": "g11_c4_b14_q5",
      "grade": 11,
      "chapterId": "g11_c4",
      "lessonId": "g11_c4_b14",
      "question": "Qua phép chiếu song song, ảnh của trung điểm $I$ của đoạn thẳng $AB$ (với $AB$ không song song phương chiếu) là:",
      "options": [
        "Điểm chia đoạn ảnh $A'B'$ theo tỉ số $1 : 2$",
        "Trung điểm $I'$ của đoạn thẳng ảnh $A'B'$",
        "Một điểm nằm ngoài đoạn $A'B'$",
        "Trùng với $A'$"
      ],
      "correctIndex": 1,
      "explanation": "Vì phép chiếu song song bảo toàn thứ tự và tỉ số $\\dfrac{IA}{IB} = 1 \\Rightarrow \\dfrac{I'A'}{I'B'} = 1$, nên $I'$ là trung điểm của $A'B'$."
    },
    {
      "id": "g11_c5_b15_q1",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b15",
      "question": "Giá trị của giới hạn $\\lim_{n \\to +\\infty} \\dfrac{4n^2 - 3n + 1}{2n^2 + 5}$ bằng:",
      "options": [
        "$2$",
        "$\\dfrac{1}{5}$",
        "$4$",
        "$0$"
      ],
      "correctIndex": 0,
      "explanation": "Chia cả tử và mẫu cho $n^2$: $\\lim_{n\\to+\\infty}\\dfrac{4 - 3/n + 1/n^2}{2 + 5/n^2} = \\dfrac{4}{2} = 2$."
    },
    {
      "id": "g11_c5_b15_q2",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b15",
      "question": "Cho dãy số $(u_n)$ với $u_n = \\dfrac{2 + 2^2 + \\dots + 2^n}{2^n}$. Giới hạn $\\lim_{n \\to +\\infty} u_n$ bằng: (BT 5.19 SGK)",
      "options": [
        "$1$",
        "$2$",
        "$-1$",
        "$0$"
      ],
      "correctIndex": 1,
      "explanation": "Tử số là tổng CSN: $2 + 2^2 + \\dots + 2^n = 2(2^n - 1) = 2^{n+1} - 2$. Do đó $u_n = \\dfrac{2^{n+1} - 2}{2^n} = 2 - \\dfrac{1}{2^{n-1}} \\to 2$."
    },
    {
      "id": "g11_c5_b15_q3",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b15",
      "question": "Tổng của cấp số nhân lùi vô hạn có $u_n = \\dfrac{2}{3^n}$ ($n \\ge 1$) bằng: (BT 5.20 SGK)",
      "options": [
        "$3$",
        "$2$",
        "$1$",
        "$6$"
      ],
      "correctIndex": 2,
      "explanation": "Ta có $u_1 = \\dfrac{2}{3}$ và công bội $q = \\dfrac{1}{3}$ ($|q| < 1$): $$S = \\dfrac{u_1}{1 - q} = \\dfrac{2/3}{1 - 1/3} = 1$$"
    },
    {
      "id": "g11_c5_b15_q4",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b15",
      "question": "Cho cấp số nhân lùi vô hạn $(u_n)$ có số hạng đầu $u_1 = 6$ và công bội $q = \\dfrac{1}{3}$. Tổng của cấp số nhân lùi vô hạn đó bằng:",
      "options": [
        "$9$",
        "$18$",
        "$3$",
        "$12$"
      ],
      "correctIndex": 0,
      "explanation": "$S = \\dfrac{u_1}{1 - q} = \\dfrac{6}{1 - 1/3} = \\dfrac{6}{2/3} = 9$."
    },
    {
      "id": "g11_c5_b15_q5",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b15",
      "question": "Viết số thập phân vô hạn tuần hoàn $1{,}(01) = 1{,}010101\\dots$ dưới dạng phân số tối giản ta được: (BT 5.27a SGK)",
      "options": [
        "$\\dfrac{101}{100}$",
        "$\\dfrac{100}{99}$",
        "$\\dfrac{101}{99}$",
        "$\\dfrac{11}{10}$"
      ],
      "correctIndex": 1,
      "explanation": "$1{,}(01) = 1 + \\dfrac{1}{100} + \\dfrac{1}{100^2} + \\dots = 1 + \\dfrac{1/100}{1 - 1/100} = 1 + \\dfrac{1}{99} = \\dfrac{100}{99}$."
    },
    {
      "id": "g11_c5_b15_q6",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b15",
      "question": "Giá trị của giới hạn $\\lim_{n \\to +\\infty} \\left(\\sqrt{n^2 + 1} - \\sqrt{n}\\right)$ bằng: (BT 5.18 SGK)",
      "options": [
        "$0$",
        "$1$",
        "$+\\infty$",
        "$-\\infty$"
      ],
      "correctIndex": 2,
      "explanation": "Đặt $n$ ra ngoài: $\\sqrt{n^2 + 1} - \\sqrt{n} = n\\left(\\sqrt{1 + \\dfrac{1}{n^2}} - \\dfrac{1}{\\sqrt{n}}\\right)$. Vì $n \\to +\\infty$ và ngoặc tiến tới $1 > 0$ nên giới hạn bằng $+\\infty$."
    },
    {
      "id": "g11_c5_b16_q1",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b16",
      "question": "Giá trị của giới hạn $\\lim_{x \\to 2^+} \\dfrac{x^2 - 4}{|x - 2|}$ bằng:",
      "options": [
        "$-4$",
        "$0$",
        "$2$",
        "$4$"
      ],
      "correctIndex": 3,
      "explanation": "Khi $x \\to 2^+$ thì $x - 2 > 0 \\Rightarrow |x - 2| = x - 2$. Rút gọn được $\\lim_{x \\to 2^+}(x + 2) = 4$."
    },
    {
      "id": "g11_c5_b16_q2",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b16",
      "question": "Cho hàm số $f(x) = \\dfrac{x - x^2}{|x|}$. Khi đó $\\lim_{x \\to 0^+} f(x)$ bằng: (BT 5.22 SGK)",
      "options": [
        "$0$",
        "$1$",
        "$+\\infty$",
        "$-1$"
      ],
      "correctIndex": 1,
      "explanation": "Khi $x \\to 0^+$ thì $|x| = x$, nên $f(x) = \\dfrac{x(1 - x)}{x} = 1 - x \\to 1$."
    },
    {
      "id": "g11_c5_b16_q3",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b16",
      "question": "Giá trị của giới hạn $\\lim_{x \\to 1} \\dfrac{x^3 - 1}{x^2 - 1}$ bằng: (BT 5.28b SGK)",
      "options": [
        "$1$",
        "$\\dfrac{3}{2}$",
        "$\\dfrac{2}{3}$",
        "$3$"
      ],
      "correctIndex": 1,
      "explanation": "Khử nhân tử $(x - 1)$: $$\\lim_{x \\to 1} \\dfrac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 1)} = \\dfrac{1 + 1 + 1}{1 + 1} = \\dfrac{3}{2}$$"
    },
    {
      "id": "g11_c5_b16_q4",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b16",
      "question": "Giá trị của giới hạn $\\lim_{x \\to -\\infty} \\dfrac{3x + 2}{\\sqrt{4x^2 + 1}}$ bằng:",
      "options": [
        "$\\dfrac{3}{2}$",
        "$\\dfrac{3}{4}$",
        "$-\\dfrac{3}{4}$",
        "$-\\dfrac{3}{2}$"
      ],
      "correctIndex": 3,
      "explanation": "Lưu ý khi $x \\to -\\infty$ thì $x < 0 \\Rightarrow \\sqrt{4x^2 + 1} = |x|\\sqrt{4 + \\frac{1}{x^2}} = -x\\sqrt{4 + \\frac{1}{x^2}}$. Chia cho $x$ được $\\dfrac{3}{-2} = -\\dfrac{3}{2}$."
    },
    {
      "id": "g11_c5_b16_q5",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b16",
      "question": "Giá trị của giới hạn $I = \\lim_{x \\to 1} \\dfrac{x^3 - 1}{\\sqrt{x + 3} - 2}$ bằng:",
      "options": [
        "$6$",
        "$12$",
        "$3$",
        "$4$"
      ],
      "correctIndex": 1,
      "explanation": "Nhân liên hợp mẫu thức: $$I = \\lim_{x \\to 1} \\dfrac{(x - 1)(x^2 + x + 1)(\\sqrt{x + 3} + 2)}{(x + 3) - 4} = 3 \\cdot (2 + 2) = 12$$"
    },
    {
      "id": "g11_c5_b16_q6",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b16",
      "question": "Giá trị của giới hạn $\\lim_{x \\to +\\infty} \\left(\\sqrt{x + 1} - \\sqrt{x + 2}\\right)$ bằng: (BT 5.21 SGK)",
      "options": [
        "$-1$",
        "$0$",
        "$-\\infty$",
        "$1$"
      ],
      "correctIndex": 1,
      "explanation": "Nhân liên hợp: $\\sqrt{x + 1} - \\sqrt{x + 2} = \\dfrac{-1}{\\sqrt{x + 1} + \\sqrt{x + 2}} \\to 0$ khi $x \\to +\\infty$."
    },
    {
      "id": "g11_c5_b17_q1",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b17",
      "question": "Cho hàm số $f(x) = \\dfrac{x^2 + x - 2}{x - 1}$ khi $x \\neq 1$ và $f(1) = a$. Hàm số liên tục tại $x = 1$ khi: (BT 5.24 SGK)",
      "options": [
        "$a = 0$",
        "$a = 3$",
        "$a = -1$",
        "$a = 1$"
      ],
      "correctIndex": 1,
      "explanation": "$\\lim_{x \\to 1} f(x) = \\lim_{x \\to 1} \\dfrac{(x - 1)(x + 2)}{x - 1} = 3$. Để hàm liên tục tại $x = 1$ thì $f(1) = a = 3$."
    },
    {
      "id": "g11_c5_b17_q2",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b17",
      "question": "Hàm số $f(x) = \\dfrac{x + 1}{|x + 1|}$ liên tục trên tập nào sau đây? (BT 5.23 SGK)",
      "options": [
        "$(-\\infty; +\\infty)$",
        "$(-\\infty; -1]$",
        "$(-\\infty; -1) \\cup (-1; +\\infty)$",
        "$[-1; +\\infty)$"
      ],
      "correctIndex": 2,
      "explanation": "Hàm số không xác định tại $x = -1$; trên $(-\\infty; -1)$ hàm bằng $-1$ và trên $(-1; +\\infty)$ hàm bằng $1$, nên liên tục trên $(-\\infty; -1) \\cup (-1; +\\infty)$."
    },
    {
      "id": "g11_c5_b17_q3",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b17",
      "question": "Hàm số $f(x) = \\dfrac{2x + 1}{x^2 - 5x + 6}$ bị **gián đoạn** tại các điểm nào?",
      "options": [
        "$x = -2$ và $x = -3$",
        "$x = 2$ và $x = 3$",
        "$x = -\\dfrac{1}{2}$",
        "$x = 1$ và $x = 6$"
      ],
      "correctIndex": 1,
      "explanation": "Hàm phân thức hữu tỉ liên tục trên từng khoảng xác định và gián đoạn tại các nghiệm của mẫu thức: $x^2 - 5x + 6 = 0 \\Leftrightarrow x = 2$ hoặc $x = 3$."
    },
    {
      "id": "g11_c5_b17_q4",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b17",
      "question": "Cho hàm số $f(x) = \\dfrac{x^2 - 5x + 6}{x - 2}$ khi $x \\neq 2$ và $f(2) = 2a - 3$. Giá trị của $a$ để hàm số liên tục tại $x = 2$ là:",
      "options": [
        "$a = -1$",
        "$a = 1$",
        "$a = 2$",
        "$a = 0$"
      ],
      "correctIndex": 1,
      "explanation": "$\\lim_{x \\to 2} \\dfrac{(x - 2)(x - 3)}{x - 2} = -1$. Điều kiện liên tục: $2a - 3 = -1 \\Leftrightarrow a = 1$."
    },
    {
      "id": "g11_c5_b17_q5",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b17",
      "question": "Cho hàm số $f(x) = x + 2$ khi $x \\le a$ và $f(x) = x^2$ khi $x > a$. Tất cả các giá trị của $a$ để $f(x)$ liên tục trên $\\mathbb{R}$ là: (BT 5.34 SGK)",
      "options": [
        "$a = 2$",
        "$a = -1$",
        "$a = 2$ hoặc $a = -1$",
        "$a = 1$ hoặc $a = -2$"
      ],
      "correctIndex": 2,
      "explanation": "Hàm liên tục tại $x = a \\Leftrightarrow \\lim_{x \\to a^+} f(x) = \\lim_{x \\to a^-} f(x) = f(a) \\Leftrightarrow a^2 = a + 2 \\Leftrightarrow a = 2$ hoặc $a = -1$."
    },
    {
      "id": "g11_c5_b17_q6",
      "grade": 11,
      "chapterId": "g11_c5",
      "lessonId": "g11_c5_b17",
      "question": "Bằng định lí giá trị trung gian, phương trình $x^3 - 3x + 1 = 0$ có bao nhiêu nghiệm thực phân biệt thuộc khoảng $(-2; 2)$?",
      "options": [
        "$0$",
        "$1$",
        "$2$",
        "$3$"
      ],
      "correctIndex": 3,
      "explanation": "Xét $f(x) = x^3 - 3x + 1$ liên tục trên $\\mathbb{R}$: $f(-2) = -1 < 0,\\; f(0) = 1 > 0,\\; f(1) = -1 < 0,\\; f(2) = 3 > 0$. Đổi dấu trên 3 khoảng rời nhau $(-2;0), (0;1), (1;2)$ nên có đủ $3$ nghiệm phân biệt."
    },
    {
      "id": "g11_c6_b18_q1",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Cho hai số thực dương $x, y$ và hai số thực $\\alpha, \\beta$ tuỳ ý. Khẳng định nào sau đây là **sai**? (BT 6.27 SGK)",
      "options": [
        "$x^\\alpha \\cdot x^\\beta = x^{\\alpha + \\beta}$",
        "$x^\\alpha \\cdot y^\\beta = (xy)^{\\alpha + \\beta}$",
        "$\\left(x^\\alpha\\right)^\\beta = x^{\\alpha\\beta}$",
        "$(xy)^\\alpha = x^\\alpha \\cdot y^\\alpha$"
      ],
      "correctIndex": 1,
      "explanation": "Hai luỹ thừa khác cả cơ số lẫn số mũ thì không gộp thành $(xy)^{\\alpha+\\beta}$ được, nên B sai."
    },
    {
      "id": "g11_c6_b18_q2",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Rút gọn biểu thức $P = \\sqrt{x\\sqrt{x\\sqrt{x}}} : x^{\\frac{5}{8}}$ ($x > 0$) ta được: (BT 6.28 SGK)",
      "options": [
        "$\\sqrt[4]{x}$",
        "$\\sqrt{x}$",
        "$\\sqrt[3]{x}$",
        "$\\sqrt[5]{x}$"
      ],
      "correctIndex": 0,
      "explanation": "Đổi từ trong ra ngoài: $\\sqrt{x\\sqrt{x\\cdot x^{1/2}}} = \\sqrt{x\\cdot x^{3/4}} = \\sqrt{x^{7/4}} = x^{7/8}$. Khi đó $P = x^{\\frac{7}{8} - \\frac{5}{8}} = x^{\\frac{1}{4}} = \\sqrt[4]{x}$."
    },
    {
      "id": "g11_c6_b18_q3",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Với số thực dương $a$, biểu thức $a^{\\frac{1}{3}} \\cdot \\sqrt{a}$ viết dưới dạng luỹ thừa với số mũ hữu tỉ là:",
      "options": [
        "$a^{\\frac{1}{6}}$",
        "$a^{\\frac{5}{6}}$",
        "$a^{\\frac{2}{3}}$",
        "$a^{\\frac{3}{2}}$"
      ],
      "correctIndex": 1,
      "explanation": "$a^{\\frac{1}{3}} \\cdot a^{\\frac{1}{2}} = a^{\\frac{1}{3} + \\frac{1}{2}} = a^{\\frac{5}{6}}$."
    },
    {
      "id": "g11_c6_b18_q4",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Giá trị của biểu thức $P = 8^{\\frac{2}{3}} + 9^{\\frac{1}{2}} - 16^{-\\frac{1}{4}}$ bằng:",
      "options": [
        "$6{,}5$",
        "$7{,}5$",
        "$5{,}5$",
        "$6$"
      ],
      "correctIndex": 0,
      "explanation": "$8^{2/3} = (2^3)^{2/3} = 4$; $9^{1/2} = 3$; $16^{-1/4} = (2^4)^{-1/4} = 2^{-1} = 0{,}5$. Suy ra $P = 4 + 3 - 0{,}5 = 6{,}5$."
    },
    {
      "id": "g11_c6_b18_q5",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Cho số thực $a$ thỏa mãn $0 < a < 1$. So sánh nào sau đây **đúng**?",
      "options": [
        "$a^{\\sqrt{3}} > a^{\\sqrt{2}}$",
        "$a^{\\sqrt{3}} < a^{\\sqrt{2}}$",
        "$a^{\\sqrt{3}} = a^{\\sqrt{2}}$",
        "$a^2 > a$"
      ],
      "correctIndex": 1,
      "explanation": "Khi cơ số $0 < a < 1$, luỹ thừa nghịch biến theo số mũ: vì $\\sqrt{3} > \\sqrt{2}$ nên $a^{\\sqrt{3}} < a^{\\sqrt{2}}$."
    },
    {
      "id": "g11_c6_b18_q6",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Với $a > 0$, rút gọn biểu thức $Q = \\dfrac{a^{\\sqrt{5} + 1} \\cdot a^{2 - \\sqrt{5}}}{\\left(a^{\\sqrt{2} - 1}\\right)^{\\sqrt{2} + 1}}$ ta được:",
      "options": [
        "$a$",
        "$a^2$",
        "$a^3$",
        "$1$"
      ],
      "correctIndex": 1,
      "explanation": "Tử thức: $a^{(\\sqrt{5}+1)+(2-\\sqrt{5})} = a^3$. Mẫu thức: $a^{(\\sqrt{2}-1)(\\sqrt{2}+1)} = a^{2-1} = a^1$. Vậy $Q = \\dfrac{a^3}{a} = a^2$."
    },
    {
      "id": "g11_c6_b18_q7",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Theo công thức tính sức mua khi có lạm phát $A = P\\left(1 - \\dfrac{r}{100}\\right)^n$, nếu tỉ lệ lạm phát là $8\\%/\\text{năm}$ thì sức mua của $100$ triệu đồng sau $2$ năm còn lại là: (BT 6.38a SGK)",
      "options": [
        "$84$ triệu đồng",
        "$84{,}64$ triệu đồng",
        "$92$ triệu đồng",
        "$85{,}2$ triệu đồng"
      ],
      "correctIndex": 1,
      "explanation": "Thay $P = 100, r = 8, n = 2$: $$A = 100 \\cdot (1 - 0{,}08)^2 = 100 \\cdot 0{,}92^2 = 84{,}64\\text{ triệu đồng}$$"
    },
    {
      "id": "g11_c6_b18_q8",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b18",
      "question": "Với $x > 0$, biểu thức $\\sqrt[3]{x^2 \\cdot \\sqrt{x}}$ viết dưới dạng luỹ thừa với số mũ hữu tỉ là:",
      "options": [
        "$x^{\\frac{5}{6}}$",
        "$x^{\\frac{7}{6}}$",
        "$x^{\\frac{3}{4}}$",
        "$x^{\\frac{2}{3}}$"
      ],
      "correctIndex": 0,
      "explanation": "$x^2 \\cdot \\sqrt{x} = x^{2 + 1/2} = x^{5/2} \\Rightarrow \\sqrt[3]{x^{5/2}} = x^{\\frac{5}{2} \\cdot \\frac{1}{3}} = x^{\\frac{5}{6}}$."
    },
    {
      "id": "g11_c6_b19_q1",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Cho hai số thực dương $a, b$ với $a \\neq 1$. Khẳng định nào sau đây là **đúng**? (BT 6.29 SGK)",
      "options": [
        "$\\log_a(a^3 b^2) = 3 + \\log_a b$",
        "$\\log_a(a^3 b^2) = 3 + 2\\log_a b$",
        "$\\log_a(a^3 b^2) = \\dfrac{3}{2} + \\log_a b$",
        "$\\log_a(a^3 b^2) = \\dfrac{1}{3} + \\dfrac{1}{2}\\log_a b$"
      ],
      "correctIndex": 1,
      "explanation": "$\\log_a(a^3 b^2) = \\log_a(a^3) + \\log_a(b^2) = 3 + 2\\log_a b$."
    },
    {
      "id": "g11_c6_b19_q2",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Cho bốn số thực dương $a, b, x, y$ với $a, b \\neq 1$. Khẳng định nào sau đây là **sai**? (BT 6.30 SGK)",
      "options": [
        "$\\log_a(xy) = \\log_a x + \\log_a y$",
        "$\\log_a\\dfrac{x}{y} = \\log_a x - \\log_a y$",
        "$\\log_a\\dfrac{1}{x} = \\dfrac{1}{\\log_a x}$",
        "$\\log_a b \\cdot \\log_b x = \\log_a x$"
      ],
      "correctIndex": 2,
      "explanation": "Ta có $\\log_a\\dfrac{1}{x} = \\log_a(x^{-1}) = -\\log_a x$, chứ không phải $\\dfrac{1}{\\log_a x}$ (đó là $\\log_x a$)."
    },
    {
      "id": "g11_c6_b19_q3",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Đặt $\\log_2 5 = a$ và $\\log_3 5 = b$. Khi đó $\\log_6 5$ tính theo $a$ và $b$ bằng: (BT 6.31 SGK)",
      "options": [
        "$\\dfrac{ab}{a + b}$",
        "$\\dfrac{1}{a + b}$",
        "$a^2 + b^2$",
        "$a + b$"
      ],
      "correctIndex": 0,
      "explanation": "Đảo cơ số: $\\log_5 2 = \\dfrac{1}{a}$, $\\log_5 3 = \\dfrac{1}{b}$. Khi đó: $$\\log_6 5 = \\dfrac{1}{\\log_5 6} = \\dfrac{1}{\\log_5 2 + \\log_5 3} = \\dfrac{1}{\\frac{1}{a} + \\frac{1}{b}} = \\dfrac{ab}{a + b}$$"
    },
    {
      "id": "g11_c6_b19_q4",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Giá trị của biểu thức $A = \\log_5 125 + \\log_2 \\dfrac{1}{8}$ bằng:",
      "options": [
        "$0$",
        "$6$",
        "$1$",
        "$-1$"
      ],
      "correctIndex": 0,
      "explanation": "$\\log_5(5^3) + \\log_2(2^{-3}) = 3 + (-3) = 0$."
    },
    {
      "id": "g11_c6_b19_q5",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Với $a > 0, a \\neq 1$, giá trị của $\\log_{\\sqrt{a}}(a^3)$ bằng:",
      "options": [
        "$\\dfrac{3}{2}$",
        "$3$",
        "$6$",
        "$\\dfrac{2}{3}$"
      ],
      "correctIndex": 2,
      "explanation": "$\\log_{a^{1/2}}(a^3) = \\dfrac{3}{1/2}\\log_a a = 6$."
    },
    {
      "id": "g11_c6_b19_q6",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Giá trị của biểu thức $P = \\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 8$ bằng:",
      "options": [
        "$2$",
        "$3$",
        "$4$",
        "$8$"
      ],
      "correctIndex": 1,
      "explanation": "Áp dụng nối cơ số: $\\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 8 = \\log_2 8 = 3$."
    },
    {
      "id": "g11_c6_b19_q7",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Đặt $a = \\log_2 3$ và $b = \\log_5 3$. Biểu diễn $\\log_6 45$ theo $a$ và $b$ ta được:",
      "options": [
        "$\\dfrac{2ab + a}{ab + b}$",
        "$\\dfrac{2ab + b}{ab + a}$",
        "$\\dfrac{ab + 2a}{ab + b}$",
        "$\\dfrac{2ab + a}{a + b}$"
      ],
      "correctIndex": 0,
      "explanation": "Đổi sang cơ số $3$: $\\log_3 2 = \\dfrac{1}{a}, \\log_3 5 = \\dfrac{1}{b}$. Khi đó: $$\\log_6 45 = \\dfrac{\\log_3(9 \\cdot 5)}{\\log_3(2 \\cdot 3)} = \\dfrac{2 + \\frac{1}{b}}{\\frac{1}{a} + 1} = \\dfrac{2ab + a}{ab + b}$$"
    },
    {
      "id": "g11_c6_b19_q8",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Cho hai số thực dương $a, b$ thỏa mãn $a^2 + 4b^2 = 12ab$. Giá trị của biểu thức $P = \\log_2(a + 2b) - \\dfrac{1}{2}\\log_2 a - \\dfrac{1}{2}\\log_2 b$ bằng:",
      "options": [
        "$1$",
        "$2$",
        "$3$",
        "$4$"
      ],
      "correctIndex": 1,
      "explanation": "Cộng $4ab$ hai vế: $(a + 2b)^2 = 16ab \\Rightarrow a + 2b = 4\\sqrt{ab}$. Suy ra $P = \\log_2\\dfrac{a + 2b}{\\sqrt{ab}} = \\log_2 4 = 2$."
    },
    {
      "id": "g11_c6_b19_q9",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Mức cường độ âm $L = 10\\log\\left(\\dfrac{I}{I_0}\\right)$ (đơn vị dB) với $I_0 = 10^{-12}\\;\\text{W/m}^2$. Khi $I = 10^{-7}\\;\\text{W/m}^2$ thì $L$ bằng:",
      "options": [
        "$50\\;\\text{dB}$",
        "$60\\;\\text{dB}$",
        "$70\\;\\text{dB}$",
        "$5\\;\\text{dB}$"
      ],
      "correctIndex": 0,
      "explanation": "$L = 10\\log\\left(\\dfrac{10^{-7}}{10^{-12}}\\right) = 10\\log(10^5) = 50\\;\\text{dB}$."
    },
    {
      "id": "g11_c6_b19_q10",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b19",
      "question": "Theo định luật Benford, xác suất chữ số đầu tiên là $d$ ($d \\in \\{1,\\dots,9\\}$) được ước tính bởi $P = \\log\\dfrac{d + 1}{d}$. Xác suất để chữ số đầu tiên bằng $1$ là khoảng: (BT 6.40c SGK)",
      "options": [
        "$10{,}0\\%$",
        "$30{,}1\\%$",
        "$47{,}7\\%$",
        "$17{,}6\\%$"
      ],
      "correctIndex": 1,
      "explanation": "Thay $d = 1$: $P = \\log\\dfrac{2}{1} = \\log 2 \\approx 0{,}30103 \\approx 30{,}1\\%$."
    },
    {
      "id": "g11_c6_b20_q1",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Cho hàm số $y = 2^x$. Khẳng định nào sau đây là **sai**? (BT 6.32 SGK)",
      "options": [
        "Tập xác định của hàm số là $\\mathbb{R}$",
        "Tập giá trị của hàm số là $(0; +\\infty)$",
        "Đồ thị của hàm số cắt trục $Ox$ tại đúng một điểm",
        "Hàm số đồng biến trên tập xác định của nó"
      ],
      "correctIndex": 2,
      "explanation": "Vì $2^x > 0$ với mọi $x \\in \\mathbb{R}$ nên đồ thị nằm hoàn toàn phía trên trục hoành $Ox$ (không cắt $Ox$)."
    },
    {
      "id": "g11_c6_b20_q2",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Hàm số nào sau đây **đồng biến** trên tập xác định của nó? (BT 6.33 SGK)",
      "options": [
        "$y = \\log_{0{,}5} x$",
        "$y = e^{-x}$",
        "$y = \\left(\\dfrac{1}{3}\\right)^x$",
        "$y = \\ln x$"
      ],
      "correctIndex": 3,
      "explanation": "Hàm số $y = \\ln x = \\log_e x$ có cơ số $e \\approx 2{,}718 > 1$ nên đồng biến trên $(0; +\\infty)$."
    },
    {
      "id": "g11_c6_b20_q3",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Tập xác định của hàm số $y = \\log_5(x^2 - 4)$ là:",
      "options": [
        "$(-2; 2)$",
        "$(-\\infty; -2) \\cup (2; +\\infty)$",
        "$(2; +\\infty)$",
        "$\\mathbb{R} \\setminus \\{-2; 2\\}$"
      ],
      "correctIndex": 1,
      "explanation": "Điều kiện biểu thức dưới dấu lôgarit dương: $x^2 - 4 > 0 \\Leftrightarrow x < -2$ hoặc $x > 2$."
    },
    {
      "id": "g11_c6_b20_q4",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Tập xác định của hàm số $y = \\ln(1 - \\ln x)$ là: (BT 6.37b SGK)",
      "options": [
        "$(0; e)$",
        "$(0; 1)$",
        "$(-\\infty; e)$",
        "$(0; e]$"
      ],
      "correctIndex": 0,
      "explanation": "Điều kiện: $x > 0$ và $1 - \\ln x > 0 \\Leftrightarrow \\ln x < 1 \\Leftrightarrow 0 < x < e$."
    },
    {
      "id": "g11_c6_b20_q5",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Tập xác định của hàm số $y = \\sqrt{4^x - 2^{x+1}}$ là: (BT 6.37a SGK)",
      "options": [
        "$[0; +\\infty)$",
        "$[1; +\\infty)$",
        "$(1; +\\infty)$",
        "$(-\\infty; 1]$"
      ],
      "correctIndex": 1,
      "explanation": "Điều kiện trong căn: $4^x - 2^{x+1} \\ge 0 \\Leftrightarrow 2^{2x} \\ge 2^{x+1} \\Leftrightarrow 2x \\ge x + 1 \\Leftrightarrow x \\ge 1$."
    },
    {
      "id": "g11_c6_b20_q6",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Đồ thị hàm số lôgarit $y = \\log_a x$ ($0 < a \\neq 1$) luôn đi qua điểm cố định nào sau đây?",
      "options": [
        "$(0; 1)$",
        "$(1; 0)$",
        "$(a; 0)$",
        "$(0; 0)$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $\\log_a 1 = 0$ với mọi cơ số $0 < a \\neq 1$ nên đồ thị luôn đi qua điểm $(1; 0)$."
    },
    {
      "id": "g11_c6_b20_q7",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Xét ba hàm số $y = \\log_a x, y = \\log_b x, y = \\log_c x$ trên $(0; +\\infty)$. Biết tại $x = 2$, ta có $\\log_a 2 > \\log_b 2 > 0 > \\log_c 2$. Thứ tự đúng của ba cơ số là: (BT 6.34 SGK)",
      "options": [
        "$a > b > c$",
        "$b > a > c$",
        "$a > c > b$",
        "$b > c > a$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $\\log_c 2 < 0$ nên $0 < c < 1$. Với $a, b > 1$, từ $\\log_a 2 > \\log_b 2 > 0 \\Rightarrow \\log_2 b > \\log_2 a > 0 \\Rightarrow b > a > 1 > c$."
    },
    {
      "id": "g11_c6_b20_q8",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b20",
      "question": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-5; 5]$ để hàm số $y = \\log_2(x^2 - 2x + m)$ có tập xác định là $\\mathbb{R}$?",
      "options": [
        "$4$",
        "$5$",
        "$6$",
        "$3$"
      ],
      "correctIndex": 0,
      "explanation": "$x^2 - 2x + m > 0,\\;\\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = 1 - m < 0 \\Leftrightarrow m > 1 \\Rightarrow m \\in \\{2; 3; 4; 5\\}$ ($4$ giá trị)."
    },
    {
      "id": "g11_c6_b21_q1",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Nghiệm của phương trình $2^{x - 1} = 16$ là:",
      "options": [
        "$x = 3$",
        "$x = 4$",
        "$x = 5$",
        "$x = 9$"
      ],
      "correctIndex": 2,
      "explanation": "$2^{x - 1} = 2^4 \\Leftrightarrow x - 1 = 4 \\Leftrightarrow x = 5$."
    },
    {
      "id": "g11_c6_b21_q2",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Nghiệm của phương trình $3^{1 - 2x} = 4^x$ là: (BT 6.36a SGK)",
      "options": [
        "$x = \\log_{36} 3$",
        "$x = \\log_{12} 3$",
        "$x = \\log_3 36$",
        "$x = \\dfrac{1}{2}\\log_4 3$"
      ],
      "correctIndex": 0,
      "explanation": "Viết $\\dfrac{3}{9^x} = 4^x \\Leftrightarrow 36^x = 3 \\Leftrightarrow x = \\log_{36} 3$."
    },
    {
      "id": "g11_c6_b21_q3",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Nghiệm của phương trình $\\log_2(x - 1) + \\log_2(x + 1) = 3$ là:",
      "options": [
        "$x = 3$",
        "$x = -3$",
        "$x = 3$ hoặc $x = -3$",
        "$x = \\sqrt{7}$"
      ],
      "correctIndex": 0,
      "explanation": "Điều kiện $x > 1$. Phương trình $\\Leftrightarrow \\log_2(x^2 - 1) = 3 \\Leftrightarrow x^2 - 1 = 8 \\Leftrightarrow x^2 = 9$. Kết hợp $x > 1$ được $x = 3$."
    },
    {
      "id": "g11_c6_b21_q4",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Nghiệm của phương trình $\\log_3(x + 1) + \\log_3(x + 4) = 2$ là: (BT 6.36b SGK)",
      "options": [
        "$x = \\dfrac{-5 + 3\\sqrt{5}}{2}$",
        "$x = \\dfrac{-5 - 3\\sqrt{5}}{2}$",
        "$x = 2$",
        "$x = \\dfrac{5 + 3\\sqrt{5}}{2}$"
      ],
      "correctIndex": 0,
      "explanation": "Điều kiện $x > -1$. Phương trình $\\Leftrightarrow (x+1)(x+4) = 9 \\Leftrightarrow x^2 + 5x - 5 = 0$. So điều kiện $x > -1$, nhận $x = \\dfrac{-5 + 3\\sqrt{5}}{2}$."
    },
    {
      "id": "g11_c6_b21_q5",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Tập nghiệm của bất phương trình $\\log_2(x - 1) \\le 2$ là:",
      "options": [
        "$(-\\infty; 5]$",
        "$(1; 5]$",
        "$[1; 5]$",
        "$(1; 3]$"
      ],
      "correctIndex": 1,
      "explanation": "Điều kiện $x > 1$. Vì cơ số $2 > 1$: $0 < x - 1 \\le 4 \\Leftrightarrow 1 < x \\le 5$."
    },
    {
      "id": "g11_c6_b21_q6",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Tập nghiệm của bất phương trình $\\log_{\\frac{1}{3}}(x + 2) \\ge -1$ là:",
      "options": [
        "$(-2; 1]$",
        "$[1; +\\infty)$",
        "$(-\\infty; 1]$",
        "$(-2; -1]$"
      ],
      "correctIndex": 0,
      "explanation": "Điều kiện $x > -2$. Vì cơ số $0 < \\dfrac{1}{3} < 1$ nên đổi chiều: $0 < x + 2 \\le 3 \\Leftrightarrow -2 < x \\le 1$."
    },
    {
      "id": "g11_c6_b21_q7",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Tập nghiệm của bất phương trình $\\left(\\dfrac{1}{2}\\right)^{x^2 - 3x + 4} \\ge \\dfrac{1}{4}$ là:",
      "options": [
        "$[1; 2]$",
        "$(-\\infty; 1] \\cup [2; +\\infty)$",
        "$(1; 2)$",
        "$[-2; -1]$"
      ],
      "correctIndex": 0,
      "explanation": "Vì cơ số $0 < \\dfrac{1}{2} < 1$ và $\\dfrac{1}{4} = \\left(\\dfrac{1}{2}\\right)^2$ nên đổi chiều: $x^2 - 3x + 4 \\le 2 \\Leftrightarrow x^2 - 3x + 2 \\le 0 \\Leftrightarrow x \\in [1; 2]$."
    },
    {
      "id": "g11_c6_b21_q8",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Tập nghiệm của bất phương trình $\\log_2(x^2 - 3x) \\le 2$ là:",
      "options": [
        "$[-1; 4]$",
        "$[-1; 0) \\cup (3; 4]$",
        "$(-1; 0) \\cup (3; 4)$",
        "$(3; 4]$"
      ],
      "correctIndex": 1,
      "explanation": "Kết hợp điều kiện xác định $x^2 - 3x > 0$ và $x^2 - 3x \\le 4$: $$0 < x^2 - 3x \\le 4 \\Leftrightarrow x \\in [-1; 0) \\cup (3; 4]$$"
    },
    {
      "id": "g11_c6_b21_q9",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Ông Bình gửi $100$ triệu đồng lãi kép $6\\%/\\text{năm}$ theo công thức $T = 100(1{,}06)^n$. Để tổng tiền đạt ít nhất $200$ triệu đồng thì số năm nguyên ít nhất cần gửi là:",
      "options": [
        "$10$ năm",
        "$11$ năm",
        "$12$ năm",
        "$13$ năm"
      ],
      "correctIndex": 2,
      "explanation": "$(1{,}06)^n \\ge 2 \\Leftrightarrow n \\ge \\log_{1{,}06} 2 \\approx 11{,}895 \\Rightarrow$ ít nhất $12$ năm."
    },
    {
      "id": "g11_c6_b21_q10",
      "grade": 11,
      "chapterId": "g11_c6",
      "lessonId": "g11_c6_b21",
      "question": "Số lượng vi khuẩn tăng trưởng theo $N(t) = N_0 e^{rt}$ ($t$ tính bằng giờ). Ban đầu có $N_0 = 500$ con, sau $3$ giờ tăng lên $2000$ con. Hỏi sau đúng $6$ giờ kể từ ban đầu có bao nhiêu con vi khuẩn?",
      "options": [
        "$4000$ con",
        "$6000$ con",
        "$8000$ con",
        "$16\\,000$ con"
      ],
      "correctIndex": 2,
      "explanation": "Sau $3$ giờ: $e^{3r} = \\dfrac{2000}{500} = 4$. Sau $6$ giờ: $N(6) = 500 \\cdot e^{6r} = 500 \\cdot (e^{3r})^2 = 500 \\cdot 4^2 = 8000$ con."
    },
    {
      "id": "g11_c7_b22_q1",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b22",
      "question": "Trong không gian, góc giữa hai đường thẳng bất kì $a$ và $b$ luôn có số đo nằm trong khoảng/đoạn nào?",
      "options": [
        "$0^\\circ \\le (a, b) \\le 180^\\circ$",
        "$0^\\circ \\le (a, b) \\le 90^\\circ$",
        "$0^\\circ < (a, b) < 90^\\circ$",
        "$0^\\circ \\le (a, b) < 180^\\circ$"
      ],
      "correctIndex": 1,
      "explanation": "Theo định nghĩa SGK Toán 11 Tập 2, góc giữa hai đường thẳng trong không gian luôn thỏa mãn $0^\\circ \\le (a, b) \\le 90^\\circ$."
    },
    {
      "id": "g11_c7_b22_q2",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b22",
      "question": "Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai đường thẳng chéo nhau $AB$ và $B'C'$ bằng:",
      "options": [
        "$30^\\circ$",
        "$45^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$"
      ],
      "correctIndex": 3,
      "explanation": "Vì $B'C' \\parallel BC$ nên $(AB, B'C') = (AB, BC) = 90^\\circ$ (do $ABCD$ là hình vuông)."
    },
    {
      "id": "g11_c7_b22_q3",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b22",
      "question": "Cho hình lăng trụ $ABC.A'B'C'$ có các đáy là các tam giác đều. Góc giữa hai đường thẳng $AB$ và $B'C'$ bằng: (BT 7.1 SGK)",
      "options": [
        "$30^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$",
        "$120^\\circ$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $B'C' \\parallel BC$ nên $(AB, B'C') = (AB, BC) = \\widehat{ABC} = 60^\\circ$ (do $\\triangle ABC$ đều)."
    },
    {
      "id": "g11_c7_b22_q4",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b22",
      "question": "Cho hình hộp $ABCD.A'B'C'D'$ có đáy $ABCD$ là hình thoi. Góc giữa hai đường thẳng $AC$ và $B'D'$ bằng: (Ví dụ tr. 30 SGK)",
      "options": [
        "$45^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$",
        "$120^\\circ$"
      ],
      "correctIndex": 2,
      "explanation": "Vì $B'D' \\parallel BD$ nên $(AC, B'D') = (AC, BD) = 90^\\circ$ (hai đường chéo của hình thoi vuông góc với nhau)."
    },
    {
      "id": "g11_c7_b22_q5",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b22",
      "question": "Cho tứ diện $ABCD$ có $\\widehat{CBD} = 90^\\circ$. Gọi $M, N$ lần lượt là trung điểm của $AB, AD$. Góc giữa $MN$ và $BC$ bằng: (BT 7.3a SGK)",
      "options": [
        "$30^\\circ$",
        "$45^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$"
      ],
      "correctIndex": 3,
      "explanation": "$MN$ là đường trung bình của $\\triangle ABD \\Rightarrow MN \\parallel BD$. Do đó $(MN, BC) = (BD, BC) = \\widehat{CBD} = 90^\\circ$."
    },
    {
      "id": "g11_c7_b23_q1",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b23",
      "question": "Điều kiện đủ để đường thẳng $\\Delta$ vuông góc với mặt phẳng $(P)$ là:",
      "options": [
        "$\\Delta$ vuông góc với một đường thẳng nằm trong $(P)$",
        "$\\Delta$ vuông góc với hai đường thẳng song song nằm trong $(P)$",
        "$\\Delta$ vuông góc với hai đường thẳng **cắt nhau** nằm trong $(P)$",
        "$\\Delta$ cắt mặt phẳng $(P)$"
      ],
      "correctIndex": 2,
      "explanation": "Định lí: Nếu một đường thẳng vuông góc với hai đường thẳng **cắt nhau** cùng thuộc mặt phẳng $(P)$ thì nó vuông góc với mặt phẳng $(P)$."
    },
    {
      "id": "g11_c7_b23_q2",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b23",
      "question": "Tập hợp tất cả các điểm $M$ trong không gian cách đều hai đầu mút của đoạn thẳng $AB$ ($MA = MB$) là:",
      "options": [
        "Đường trung trực của $AB$ trong một mặt phẳng",
        "Mặt phẳng trung trực của đoạn thẳng $AB$",
        "Mặt cầu đường kính $AB$",
        "Trung điểm $I$ của $AB$"
      ],
      "correctIndex": 1,
      "explanation": "Mặt phẳng đi qua trung điểm $I$ của $AB$ và vuông góc với $AB$ gọi là **mặt phẳng trung trực** của đoạn $AB$, là tập hợp mọi điểm cách đều $A$ và $B$ trong không gian."
    },
    {
      "id": "g11_c7_b23_q3",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b23",
      "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA \\perp (ABCD)$. Khẳng định nào sau đây **đúng**? (Ví dụ 6 tr. 36 SGK)",
      "options": [
        "$BD \\perp (SAB)$",
        "$BD \\perp (SAC)$",
        "$AC \\perp (SBD)$",
        "$BC \\perp (SAC)$"
      ],
      "correctIndex": 1,
      "explanation": "Ta có $BD \\perp AC$ (hình vuông) và $BD \\perp SA$ (do $SA \\perp (ABCD)$), mà $AC \\cap SA = A$ trong $(SAC)$ nên $BD \\perp (SAC)$."
    },
    {
      "id": "g11_c7_b23_q4",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b23",
      "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật và $SA \\perp (ABCD)$. Khẳng định nào sau đây **đúng**? (BT 7.6 SGK)",
      "options": [
        "$BC \\perp (SAB)$",
        "$BC \\perp (SAD)$",
        "$CD \\perp (SAB)$",
        "$SC \\perp (ABCD)$"
      ],
      "correctIndex": 0,
      "explanation": "Vì $BC \\perp AB$ (hình chữ nhật) và $BC \\perp SA$ (do $SA \\perp (ABCD)$) nên $BC \\perp (SAB)$, suy ra $\\triangle SBC$ vuông tại $B$."
    },
    {
      "id": "g11_c7_b23_q5",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b23",
      "question": "Một cột bóng rổ dựng trên sân phẳng. Bạn Hùng đo khoảng cách từ điểm $A$ trên sân (cách chân cột $O$ là $1\\text{ m}$) đến điểm $B$ trên cột (cách chân cột $O$ là $1\\text{ m}$) được $AB = 1{,}5\\text{ m}$. Kết luận nào đúng? (BT 7.9 SGK)",
      "options": [
        "Cột vuông góc với mặt sân",
        "Cột không vuông góc với mặt sân",
        "$\\widehat{AOB} = 90^\\circ$",
        "Không thể kết luận"
      ],
      "correctIndex": 1,
      "explanation": "Nếu cột vuông góc với sân tại $O$ thì $\\triangle OAB$ vuông tại $O$, khi đó $AB = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\approx 1{,}414\\text{ m} \\neq 1{,}5\\text{ m}$. Vậy cột không vuông góc với mặt sân."
    },
    {
      "id": "g11_c7_b24_q1",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b24",
      "question": "Cho đường thẳng $d$ cắt mặt phẳng $(P)$ nhưng không vuông góc với $(P)$, gọi $d'$ là hình chiếu vuông góc của $d$ trên $(P)$. Góc giữa $d$ và $(P)$ là:",
      "options": [
        "Góc giữa $d$ và mọi đường thẳng trong $(P)$",
        "Góc giữa $d$ và hình chiếu vuông góc $d'$ của nó trên $(P)$",
        "$90^\\circ$",
        "$0^\\circ$"
      ],
      "correctIndex": 1,
      "explanation": "Định nghĩa: Nếu $d$ không vuông góc với $(P)$ thì góc giữa $d$ và $(P)$ là góc giữa $d$ và hình chiếu vuông góc $d'$ của nó trên $(P)$ ($0^\\circ \\le (d,(P)) \\le 90^\\circ$)."
    },
    {
      "id": "g11_c7_b24_q2",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b24",
      "question": "Nếu đường thẳng $d \\perp (P)$ thì góc giữa đường thẳng $d$ và mặt phẳng $(P)$ bằng:",
      "options": [
        "$0^\\circ$",
        "$45^\\circ$",
        "$90^\\circ$",
        "$180^\\circ$"
      ],
      "correctIndex": 2,
      "explanation": "Quy ước định nghĩa: Nếu $d \\perp (P)$ thì $(d, (P)) = 90^\\circ$; nếu $d \\parallel (P)$ hoặc $d \\subset (P)$ thì $(d, (P)) = 0^\\circ$."
    },
    {
      "id": "g11_c7_b24_q3",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b24",
      "question": "Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, đáy $\\triangle ABC$ vuông cân tại $B$ có $AB = a$ và $SA = a\\sqrt{2}$. Góc giữa cạnh bên $SC$ và mặt phẳng $(ABC)$ bằng:",
      "options": [
        "$30^\\circ$",
        "$45^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $SA \\perp (ABC)$ nên $AC$ là hình chiếu vuông góc của $SC$ trên $(ABC)$, suy ra $(SC, (ABC)) = \\widehat{SCA}$. Có $AC = a\\sqrt{2} = SA \\Rightarrow \\triangle SAC$ vuông cân tại $A \\Rightarrow \\widehat{SCA} = 45^\\circ$."
    },
    {
      "id": "g11_c7_b24_q4",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b24",
      "question": "Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $a$. Giá trị $\\tan$ của góc giữa đường chéo $AC'$ và mặt phẳng đáy $(ABCD)$ bằng:",
      "options": [
        "$1$",
        "$\\sqrt{2}$",
        "$\\dfrac{\\sqrt{2}}{2}$",
        "$\\dfrac{\\sqrt{3}}{3}$"
      ],
      "correctIndex": 2,
      "explanation": "Vì $C'C \\perp (ABCD)$ nên hình chiếu của $AC'$ trên $(ABCD)$ là $AC$. Do đó $\\tan\\widehat{C'AC} = \\dfrac{CC'}{AC} = \\dfrac{a}{a\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$."
    },
    {
      "id": "g11_c7_b24_q5",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b24",
      "question": "Cho điểm $S \\notin (P)$ có hình chiếu vuông góc là $H \\in (P)$. Với hai điểm $M, M' \\in (P)$ khác $H$, khẳng định nào **đúng**? (BT 7.13 SGK)",
      "options": [
        "$SM > SM' \\Leftrightarrow HM < HM'$",
        "$SM = SM' \\Leftrightarrow HM = HM'$",
        "$SM < SH$",
        "Đường xiên luôn nhỏ hơn hình chiếu"
      ],
      "correctIndex": 1,
      "explanation": "Theo định lí Py-ta-go $SM^2 = SH^2 + HM^2$: Hai đường xiên bằng nhau khi và chỉ khi hai hình chiếu bằng nhau ($SM = SM' \\Leftrightarrow HM = HM'$)."
    },
    {
      "id": "g11_c7_b25_q1",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b25",
      "question": "Nếu $\\varphi$ là góc giữa hai mặt phẳng $(P)$ và $(Q)$ thì $\\varphi$ luôn thỏa mãn: (Chú ý tr. 44 SGK)",
      "options": [
        "$0^\\circ \\le \\varphi \\le 180^\\circ$",
        "$0^\\circ \\le \\varphi \\le 90^\\circ$",
        "$0^\\circ < \\varphi < 90^\\circ$",
        "$0^\\circ \\le \\varphi < 180^\\circ$"
      ],
      "correctIndex": 1,
      "explanation": "Góc giữa hai mặt phẳng là góc giữa hai đường thẳng lần lượt vuông góc với hai mặt phẳng đó, nên luôn thỏa mãn $0^\\circ \\le \\varphi \\le 90^\\circ$ (còn góc nhị diện mới từ $0^\\circ$ đến $180^\\circ$)."
    },
    {
      "id": "g11_c7_b25_q2",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b25",
      "question": "Điều kiện đủ để hai mặt phẳng $(P)$ và $(Q)$ vuông góc với nhau là:",
      "options": [
        "$(P)$ chứa một đường thẳng song song với $(Q)$",
        "$(P)$ chứa một đường thẳng **vuông góc** với $(Q)$",
        "$(P)$ và $(Q)$ có giao tuyến",
        "Mọi đường thẳng trong $(P)$ đều vuông góc với $(Q)$"
      ],
      "correctIndex": 1,
      "explanation": "Định lí: Nếu mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia thì hai mặt phẳng đó vuông góc với nhau."
    },
    {
      "id": "g11_c7_b25_q3",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b25",
      "question": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = a, BC = b, CC' = c$. Độ dài đường chéo $AC'$ bằng: (BT 7.18c SGK)",
      "options": [
        "$a + b + c$",
        "$\\sqrt{a^2 + b^2 + c^2}$",
        "$a^2 + b^2 + c^2$",
        "$\\sqrt{a^2 + b^2}$"
      ],
      "correctIndex": 1,
      "explanation": "Trong $\\triangle A'C'C$ hoặc $\\triangle ACC'$ vuông tại $C$: $AC' = \\sqrt{AC^2 + CC'^2} = \\sqrt{a^2 + b^2 + c^2}$."
    },
    {
      "id": "g11_c7_b25_q4",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b25",
      "question": "Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $a$. Độ dài đường chéo của hình lập phương bằng: (BT 7.17a SGK)",
      "options": [
        "$a\\sqrt{2}$",
        "$a\\sqrt{3}$",
        "$2a$",
        "$3a$"
      ],
      "correctIndex": 1,
      "explanation": "Áp dụng công thức đường chéo hình hộp chữ nhật với $a = b = c$: $AC' = \\sqrt{a^2 + a^2 + a^2} = a\\sqrt{3}$."
    },
    {
      "id": "g11_c7_b25_q5",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b25",
      "question": "Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $\\triangle ABC$ vuông tại $A$, $\\widehat{ABC} = 30^\\circ$, $AC = a$, $SA = \\dfrac{a\\sqrt{3}}{2}$. Số đo góc nhị diện $[S, BC, A]$ bằng: (BT 7.16b SGK)",
      "options": [
        "$30^\\circ$",
        "$45^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$"
      ],
      "correctIndex": 1,
      "explanation": "Kẻ $AH \\perp BC \\Rightarrow SH \\perp BC$, góc phẳng nhị diện là $\\widehat{SHA}$. Trong $\\triangle ABC$ vuông tại $A$: $AB = AC\\cot 30^\\circ = a\\sqrt{3} \\Rightarrow AH = AB\\sin 30^\\circ = \\dfrac{a\\sqrt{3}}{2} = SA \\Rightarrow \\widehat{SHA} = 45^\\circ$."
    },
    {
      "id": "g11_c7_b26_q1",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b26",
      "question": "Cho điểm $M$ và mặt phẳng $(P)$, gọi $H$ là hình chiếu vuông góc của $M$ trên $(P)$. Khoảng cách $d(M, (P))$ bằng: (SGK tr. 54)",
      "options": [
        "Độ dài đoạn $MK$ với $K$ bất kì thuộc $(P)$",
        "Độ dài đoạn $MH$",
        "$2MH$",
        "$0$ với mọi $M$"
      ],
      "correctIndex": 1,
      "explanation": "Định nghĩa: Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là độ dài đoạn thẳng $MH$, với $H$ là hình chiếu vuông góc của $M$ trên $(P)$."
    },
    {
      "id": "g11_c7_b26_q2",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b26",
      "question": "Cho hình hộp đứng $ABCD.A'B'C'D'$ có cạnh bên $AA' = h$. Khoảng cách giữa đường thẳng $A'C'$ và mặt phẳng $(ABCD)$ bằng: (Ví dụ 2 tr. 56 SGK)",
      "options": [
        "$\\dfrac{h}{2}$",
        "$h$",
        "$h\\sqrt{2}$",
        "$2h$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $A'C' \\parallel (ABCD)$ và hình hộp đứng có $AA' \\perp (ABCD)$ nên $d(A'C', (ABCD)) = d(A', (ABCD)) = AA' = h$."
    },
    {
      "id": "g11_c7_b26_q3",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b26",
      "question": "Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$ và $SA = h$. Gọi $M, N, P$ lần lượt là trung điểm của $SA, SB, SC$. Khoảng cách giữa hai mặt phẳng song song $(MNP)$ và $(ABC)$ bằng: (Luyện tập 2a tr. 56 SGK)",
      "options": [
        "$h$",
        "$\\dfrac{h}{2}$",
        "$\\dfrac{h}{3}$",
        "$\\dfrac{h}{4}$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $(MNP) \\parallel (ABC)$ và $M \\in (MNP)$ với $MA \\perp (ABC)$ nên $d((MNP), (ABC)) = d(M, (ABC)) = MA = \\dfrac{SA}{2} = \\dfrac{h}{2}$."
    },
    {
      "id": "g11_c7_b26_q4",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b26",
      "question": "Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = a\\sqrt{3}$, đáy $\\triangle ABC$ vuông tại $B$ và $AB = a$. Khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng: (Luyện tập 2b tr. 56 SGK)",
      "options": [
        "$\\dfrac{a}{2}$",
        "$\\dfrac{a\\sqrt{3}}{2}$",
        "$a$",
        "$\\dfrac{a\\sqrt{2}}{2}$"
      ],
      "correctIndex": 1,
      "explanation": "Kẻ $AH \\perp SB$. Vì $BC \\perp AB$ và $BC \\perp SA \\Rightarrow BC \\perp (SAB) \\Rightarrow BC \\perp AH$, nên $AH \\perp (SBC)$. Trong $\\triangle SAB$ vuông tại $A$: $\\dfrac{1}{AH^2} = \\dfrac{1}{a^2} + \\dfrac{1}{3a^2} = \\dfrac{4}{3a^2} \\Rightarrow AH = \\dfrac{a\\sqrt{3}}{2}$."
    },
    {
      "id": "g11_c7_b26_q5",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b26",
      "question": "Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $a$. Khoảng cách giữa hai đường thẳng chéo nhau $AA'$ và $BC$ bằng:",
      "options": [
        "$\\dfrac{a}{2}$",
        "$a$",
        "$a\\sqrt{2}$",
        "$a\\sqrt{3}$"
      ],
      "correctIndex": 1,
      "explanation": "Đoạn thẳng $AB$ vừa vuông góc với $AA'$ tại $A$, vừa vuông góc với $BC$ tại $B$ (đường vuông góc chung), nên $d(AA', BC) = AB = a$."
    },
    {
      "id": "g11_c7_b27_q1",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b27",
      "question": "Công thức tính thể tích $V$ của khối chóp có diện tích đáy $S$ và chiều cao $h$ là:",
      "options": [
        "$V = S \\cdot h$",
        "$V = \\dfrac{1}{2} S \\cdot h$",
        "$V = \\dfrac{1}{3} S \\cdot h$",
        "$V = 3 S \\cdot h$"
      ],
      "correctIndex": 2,
      "explanation": "Công thức thể tích khối chóp: $$V = \\dfrac{1}{3} S \\cdot h$$"
    },
    {
      "id": "g11_c7_b27_q2",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b27",
      "question": "Công thức tính thể tích $V$ của khối lăng trụ có diện tích đáy $S$ và chiều cao $h$ là:",
      "options": [
        "$V = S \\cdot h$",
        "$V = \\dfrac{1}{3} S \\cdot h$",
        "$V = \\dfrac{1}{2} S \\cdot h$",
        "$V = 2 S \\cdot h$"
      ],
      "correctIndex": 0,
      "explanation": "Công thức thể tích khối lăng trụ: $$V = S \\cdot h$$ (không có hệ số $\\dfrac{1}{3}$ như khối chóp)."
    },
    {
      "id": "g11_c7_b27_q3",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b27",
      "question": "Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $a$ và chiều cao $SO = 3a$. Thể tích của khối chóp $S.ABCD$ bằng:",
      "options": [
        "$3a^3$",
        "$a^3$",
        "$\\dfrac{1}{3}a^3$",
        "$9a^3$"
      ],
      "correctIndex": 1,
      "explanation": "Diện tích đáy hình vuông $S = a^2$, chiều cao $h = 3a$: $$V = \\dfrac{1}{3} \\cdot a^2 \\cdot 3a = a^3$$"
    },
    {
      "id": "g11_c7_b27_q4",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b27",
      "question": "Cho khối lăng trụ tam giác đều $ABC.A'B'C'$ có cạnh đáy bằng $2a$ và cạnh bên $AA' = 3a$. Thể tích của khối lăng trụ bằng:",
      "options": [
        "$a^3\\sqrt{3}$",
        "$3a^3\\sqrt{3}$",
        "$6a^3\\sqrt{3}$",
        "$2a^3\\sqrt{3}$"
      ],
      "correctIndex": 1,
      "explanation": "Đáy là tam giác đều cạnh $2a$ có $S = \\dfrac{(2a)^2\\sqrt{3}}{4} = a^2\\sqrt{3}$; lăng trụ đều là lăng trụ đứng nên $h = AA' = 3a \\Rightarrow V = S \\cdot h = 3a^3\\sqrt{3}$."
    },
    {
      "id": "g11_c7_b27_q5",
      "grade": 11,
      "chapterId": "g11_c7",
      "lessonId": "g11_c7_b27",
      "question": "Công thức tính thể tích khối chóp cụt đều có chiều cao $h$ và diện tích hai đáy lần lượt là $S, S'$ là:",
      "options": [
        "$V = \\dfrac{1}{2}h(S + S')$",
        "$V = \\dfrac{1}{3}h(S + S')$",
        "$V = \\dfrac{1}{3}h\\left(S + \\sqrt{SS'} + S'\\right)$",
        "$V = h\\left(S + \\sqrt{SS'} + S'\\right)$"
      ],
      "correctIndex": 2,
      "explanation": "Công thức chuẩn thể tích khối chóp cụt đều (SGK Toán 11 Tập 2): $$V = \\dfrac{1}{3}h\\left(S + \\sqrt{S \\cdot S'} + S'\\right)$$"
    },
    {
      "id": "g11_c8_b28_q1",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b28",
      "question": "Cho hai biến cố $A$ và $B$ cùng liên quan đến một phép thử. Biến cố \\\"**$A$ xảy ra hoặc $B$ xảy ra**\\\" được gọi là:",
      "options": [
        "Biến cố giao của $A$ và $B$ ($AB$)",
        "Biến cố hợp của $A$ và $B$ ($A \\cup B$)",
        "Biến cố đối của $A$ ($\\overline{A}$)",
        "Hai biến cố xung khắc"
      ],
      "correctIndex": 1,
      "explanation": "Biến cố hợp $A \\cup B$ xảy ra khi và chỉ khi có ít nhất một trong hai biến cố $A, B$ xảy ra ($A$ hoặc $B$)."
    },
    {
      "id": "g11_c8_b28_q2",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b28",
      "question": "Biến cố \\\"**Cả hai biến cố $A$ và $B$ đều xảy ra**\\\" được kí hiệu là:",
      "options": [
        "$A \\cup B$",
        "$A \\cap B$ (hoặc $AB$)",
        "$A \\setminus B$",
        "$\\overline{A \\cup B}$"
      ],
      "correctIndex": 1,
      "explanation": "Biến cố giao $A \\cap B$ (thường viết gọn là $AB$) xảy ra khi và chỉ khi cả $A$ và $B$ đồng thời xảy ra."
    },
    {
      "id": "g11_c8_b28_q3",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b28",
      "question": "Hai biến cố $A$ và $B$ được gọi là **xung khắc** với nhau khi và chỉ khi:",
      "options": [
        "$A \\cup B = \\Omega$",
        "$A \\cap B = \\varnothing$",
        "$P(AB) = P(A) \\cdot P(B)$",
        "$P(A) = P(B)$"
      ],
      "correctIndex": 1,
      "explanation": "Hai biến cố xung khắc là hai biến cố không bao giờ cùng xảy ra trong một lần thực hiện phép thử, tức là $A \\cap B = \\varnothing$."
    },
    {
      "id": "g11_c8_b28_q4",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b28",
      "question": "Gieo một con xúc xắc cân đối một lần. Gọi $A$: \\\"Số chấm xuất hiện là số chẵn\\\", $B$: \\\"Số chấm xuất hiện lớn hơn $3$\\\". Tập hợp mô tả biến cố giao $AB$ là:",
      "options": [
        "$\\{2; 4; 6\\}$",
        "$\\{4; 5; 6\\}$",
        "$\\{4; 6\\}$",
        "$\\{2; 4; 5; 6\\}$"
      ],
      "correctIndex": 2,
      "explanation": "Ta có $A = \\{2; 4; 6\\}$ và $B = \\{4; 5; 6\\}$, nên $AB = A \\cap B = \\{4; 6\\}$."
    },
    {
      "id": "g11_c8_b28_q5",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b28",
      "question": "Hai biến cố $A$ và $B$ được gọi là **độc lập** với nhau nếu:",
      "options": [
        "$A$ và $B$ không thể đồng thời xảy ra",
        "Việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng tới xác suất xảy ra của biến cố kia",
        "$A \\cup B = \\Omega$",
        "$P(A) + P(B) = 1$"
      ],
      "correctIndex": 1,
      "explanation": "Định nghĩa SGK: Hai biến cố độc lập nếu việc xảy ra hay không xảy ra của biến cố này không ảnh hưởng đến xác suất xảy ra của biến cố kia."
    },
    {
      "id": "g11_c8_b29_q1",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b29",
      "question": "Với hai biến cố $A$ và $B$ **bất kì**, công thức cộng xác suất tổng quát là:",
      "options": [
        "$P(A \\cup B) = P(A) + P(B)$",
        "$P(A \\cup B) = P(A) + P(B) - P(AB)$",
        "$P(A \\cup B) = P(A) + P(B) + P(AB)$",
        "$P(A \\cup B) = P(A) \\cdot P(B)$"
      ],
      "correctIndex": 1,
      "explanation": "Công thức cộng xác suất tổng quát: $$P(A \\cup B) = P(A) + P(B) - P(AB)$$ (Chỉ khi $A, B$ xung khắc thì $P(AB) = 0$ nên mới còn $P(A) + P(B)$)."
    },
    {
      "id": "g11_c8_b29_q2",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b29",
      "question": "Cho hai biến cố **xung khắc** $A$ và $B$ có $P(A) = 0{,}35$ và $P(B) = 0{,}4$. Xác suất $P(A \\cup B)$ bằng:",
      "options": [
        "$0{,}75$",
        "$0{,}14$",
        "$0{,}61$",
        "$0{,}05$"
      ],
      "correctIndex": 0,
      "explanation": "Vì $A$ và $B$ xung khắc nên $P(A \\cup B) = P(A) + P(B) = 0{,}35 + 0{,}4 = 0{,}75$."
    },
    {
      "id": "g11_c8_b29_q3",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b29",
      "question": "Cho hai biến cố $A, B$ có $P(A) = 0{,}5$, $P(B) = 0{,}6$ và $P(AB) = 0{,}3$. Giá trị của $P(A \\cup B)$ bằng:",
      "options": [
        "$1{,}1$",
        "$0{,}8$",
        "$0{,}9$",
        "$0{,}3$"
      ],
      "correctIndex": 1,
      "explanation": "$P(A \\cup B) = P(A) + P(B) - P(AB) = 0{,}5 + 0{,}6 - 0{,}3 = 0{,}8$."
    },
    {
      "id": "g11_c8_b29_q4",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b29",
      "question": "Một lớp có $40$ học sinh, trong đó có $22$ em giỏi Toán, $18$ em giỏi Anh và $10$ em giỏi cả hai môn. Chọn ngẫu nhiên $1$ học sinh, xác suất chọn được em giỏi **ít nhất một** trong hai môn là:",
      "options": [
        "$\\dfrac{3}{4}$",
        "$1$",
        "$\\dfrac{1}{2}$",
        "$\\dfrac{4}{5}$"
      ],
      "correctIndex": 0,
      "explanation": "$P(A \\cup B) = \\dfrac{22}{40} + \\dfrac{18}{40} - \\dfrac{10}{40} = \\dfrac{30}{40} = \\dfrac{3}{4}$."
    },
    {
      "id": "g11_c8_b29_q5",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b29",
      "question": "Cho hai biến cố $A, B$ có $P(A) = 0{,}4$, $P(B) = 0{,}5$ và $P(A \\cup B) = 0{,}7$. Khi đó xác suất $P(AB)$ bằng:",
      "options": [
        "$0{,}1$",
        "$0{,}2$",
        "$0{,}3$",
        "$0{,}9$"
      ],
      "correctIndex": 1,
      "explanation": "Từ công thức cộng: $P(AB) = P(A) + P(B) - P(A \\cup B) = 0{,}4 + 0{,}5 - 0{,}7 = 0{,}2$."
    },
    {
      "id": "g11_c8_b30_q1",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b30",
      "question": "Nếu hai biến cố $A$ và $B$ **độc lập** với nhau thì công thức nhân xác suất là:",
      "options": [
        "$P(AB) = P(A) + P(B)$",
        "$P(AB) = P(A) \\cdot P(B)$",
        "$P(AB) = |P(A) - P(B)|$",
        "$P(AB) = 0$"
      ],
      "correctIndex": 1,
      "explanation": "Công thức nhân xác suất cho hai biến cố độc lập: $$P(AB) = P(A) \\cdot P(B)$$"
    },
    {
      "id": "g11_c8_b30_q2",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b30",
      "question": "Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}6$ và $P(B) = 0{,}7$. Xác suất của biến cố giao $P(AB)$ bằng:",
      "options": [
        "$0{,}42$",
        "$1{,}3$",
        "$0{,}88$",
        "$0{,}18$"
      ],
      "correctIndex": 0,
      "explanation": "Vì $A, B$ độc lập nên $P(AB) = P(A) \\cdot P(B) = 0{,}6 \\cdot 0{,}7 = 0{,}42$."
    },
    {
      "id": "g11_c8_b30_q3",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b30",
      "question": "Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}6$ và $P(B) = 0{,}5$. Xác suất của biến cố hợp $P(A \\cup B)$ bằng:",
      "options": [
        "$1{,}1$",
        "$0{,}8$",
        "$0{,}3$",
        "$0{,}7$"
      ],
      "correctIndex": 1,
      "explanation": "Vì $A, B$ độc lập nên $P(AB) = 0{,}6 \\cdot 0{,}5 = 0{,}3$. Áp dụng công thức cộng: $P(A \\cup B) = 0{,}6 + 0{,}5 - 0{,}3 = 0{,}8$."
    },
    {
      "id": "g11_c8_b30_q4",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b30",
      "question": "Hai xạ thủ bắn độc lập vào bia, xác suất bắn trúng của người thứ nhất là $0{,}8$, của người thứ hai là $0{,}7$. Xác suất để **có ít nhất một người** bắn trúng bia là:",
      "options": [
        "$0{,}56$",
        "$0{,}94$",
        "$0{,}38$",
        "$0{,}06$"
      ],
      "correctIndex": 1,
      "explanation": "Dùng biến cố đối (cả hai cùng trượt): $P = 1 - P(\\overline{A})P(\\overline{B}) = 1 - (1 - 0{,}8)(1 - 0{,}7) = 1 - 0{,}06 = 0{,}94$."
    },
    {
      "id": "g11_c8_b30_q5",
      "grade": 11,
      "chapterId": "g11_c8",
      "lessonId": "g11_c8_b30",
      "question": "Hai động cơ hoạt động độc lập có xác suất hoạt động tốt trong ngày lần lượt là $0{,}9$ và $0{,}8$. Xác suất để trong ngày có **đúng một** động cơ hoạt động tốt là:",
      "options": [
        "$0{,}72$",
        "$0{,}26$",
        "$0{,}98$",
        "$0{,}18$"
      ],
      "correctIndex": 1,
      "explanation": "$P(A\\overline{B} \\cup \\overline{A}B) = P(A)P(\\overline{B}) + P(\\overline{A})P(B) = 0{,}9 \\cdot 0{,}2 + 0{,}1 \\cdot 0{,}8 = 0{,}18 + 0{,}08 = 0{,}26$."
    },
    {
      "id": "g11_c9_b31_q1",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b31",
      "question": "Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ chứa $x_0$. Theo định nghĩa, đạo hàm $f'(x_0)$ (nếu tồn tại) bằng giới hạn nào sau đây?",
      "options": [
        "$\\lim_{x \\to x_0} \\dfrac{f(x) + f(x_0)}{x - x_0}$",
        "$\\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}$",
        "$\\lim_{x \\to x_0} \\dfrac{x - x_0}{f(x) - f(x_0)}$",
        "$\\lim_{x \\to 0} \\dfrac{f(x) - f(x_0)}{x - x_0}$"
      ],
      "correctIndex": 1,
      "explanation": "Định nghĩa đạo hàm tại một điểm: $$f'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}$$"
    },
    {
      "id": "g11_c9_b31_q2",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b31",
      "question": "Hệ số góc $k$ của tiếp tuyến với đồ thị hàm số $y = f(x)$ tại điểm $M_0(x_0; f(x_0))$ được tính bằng:",
      "options": [
        "$k = f(x_0)$",
        "$k = f'(x_0)$",
        "$k = -f'(x_0)$",
        "$k = \\dfrac{1}{f'(x_0)}$"
      ],
      "correctIndex": 1,
      "explanation": "Ý nghĩa hình học của đạo hàm: Đạo hàm $f'(x_0)$ chính là hệ số góc của tiếp tuyến đồ thị $y = f(x)$ tại điểm $M_0(x_0; f(x_0))$."
    },
    {
      "id": "g11_c9_b31_q3",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b31",
      "question": "Phương trình tiếp tuyến của đồ thị hàm số $y = x^2 + 1$ tại điểm $M(2; 5)$ là:",
      "options": [
        "$y = 4x - 3$",
        "$y = 4x + 5$",
        "$y = 2x + 1$",
        "$y = 4x - 5$"
      ],
      "correctIndex": 0,
      "explanation": "Ta có $y' = 2x \\Rightarrow y'(2) = 4$. Phương trình tiếp tuyến: $y = 4(x - 2) + 5 \\Leftrightarrow y = 4x - 3$."
    },
    {
      "id": "g11_c9_b31_q4",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b31",
      "question": "Một chất điểm chuyển động thẳng theo phương trình quãng đường $s(t) = t^2 + 3t$ ($s$ tính bằng mét, $t$ tính bằng giây). Vận tốc tức thời của chất điểm tại thời điểm $t = 4\\text{ s}$ bằng:",
      "options": [
        "$8\\text{ m/s}$",
        "$11\\text{ m/s}$",
        "$28\\text{ m/s}$",
        "$7\\text{ m/s}$"
      ],
      "correctIndex": 1,
      "explanation": "Ý nghĩa vật lí: Vận tốc tức thời $v(t) = s'(t) = 2t + 3 \\Rightarrow v(4) = 2 \\cdot 4 + 3 = 11\\text{ m/s}$."
    },
    {
      "id": "g11_c9_b31_q5",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b31",
      "question": "Nếu hàm số $y = f(x)$ có đạo hàm tại điểm $x_0$ thì khẳng định nào sau đây **luôn đúng**?",
      "options": [
        "Hàm số $f(x)$ liên tục tại điểm $x_0$",
        "Hàm số $f(x)$ gián đoạn tại $x_0$",
        "$f'(x_0) > 0$",
        "$f(x_0) = 0$"
      ],
      "correctIndex": 0,
      "explanation": "Định lí: Nếu hàm số $y = f(x)$ có đạo hàm tại $x_0$ thì nó chắc chắn **liên tục** tại $x_0$ (chiều ngược lại không đúng, ví dụ $y = |x|$ tại $x = 0$)."
    },
    {
      "id": "g11_c9_b32_q1",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b32",
      "question": "Đạo hàm của hàm số $y = x^4 - 3x^2 + 2x - 5$ là:",
      "options": [
        "$y' = 4x^3 - 3x + 2$",
        "$y' = 4x^3 - 6x + 2$",
        "$y' = 4x^3 - 6x - 5$",
        "$y' = x^3 - 6x + 2$"
      ],
      "correctIndex": 1,
      "explanation": "Áp dụng $(x^n)' = n x^{n-1}$ và đạo hàm hằng số bằng $0$: $y' = 4x^3 - 6x + 2$."
    },
    {
      "id": "g11_c9_b32_q2",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b32",
      "question": "Trong các công thức đạo hàm lượng giác dưới đây, công thức nào **đúng**?",
      "options": [
        "$(\\cos x)' = \\sin x$",
        "$(\\sin x)' = -\\cos x$",
        "$(\\cos x)' = -\\sin x$",
        "$(\\tan x)' = -\\dfrac{1}{\\cos^2 x}$"
      ],
      "correctIndex": 2,
      "explanation": "Công thức chuẩn: $(\\sin x)' = \\cos x$; $(\\cos x)' = -\\sin x$; $(\\tan x)' = \\dfrac{1}{\\cos^2 x}$; $(\\cot x)' = -\\dfrac{1}{\\sin^2 x}$."
    },
    {
      "id": "g11_c9_b32_q3",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b32",
      "question": "Với $0 < a \\neq 1$, đạo hàm của hàm số mũ $y = a^x$ trên $\\mathbb{R}$ là:",
      "options": [
        "$y' = x a^{x-1}$",
        "$y' = a^x$",
        "$y' = a^x \\ln a$",
        "$y' = \\dfrac{a^x}{\\ln a}$"
      ],
      "correctIndex": 2,
      "explanation": "Công thức đạo hàm hàm số mũ: $(a^x)' = a^x \\ln a$ (trường hợp riêng $(e^x)' = e^x$)."
    },
    {
      "id": "g11_c9_b32_q4",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b32",
      "question": "Với $0 < a \\neq 1$ và $x > 0$, đạo hàm của hàm số lôgarit $y = \\log_a x$ là:",
      "options": [
        "$y' = \\dfrac{1}{x}$",
        "$y' = \\dfrac{1}{x \\ln a}$",
        "$y' = \\dfrac{\\ln a}{x}$",
        "$y' = \\dfrac{1}{a \\ln x}$"
      ],
      "correctIndex": 1,
      "explanation": "Công thức đạo hàm hàm lôgarit: $(\\log_a x)' = \\dfrac{1}{x \\ln a}$ (trường hợp riêng $(\\ln x)' = \\dfrac{1}{x}$)."
    },
    {
      "id": "g11_c9_b32_q5",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b32",
      "question": "Đạo hàm của hàm số phân thức $y = \\dfrac{2x + 1}{x - 1}$ ($x \\neq 1$) là:",
      "options": [
        "$y' = \\dfrac{1}{(x - 1)^2}$",
        "$y' = \\dfrac{-3}{(x - 1)^2}$",
        "$y' = \\dfrac{3}{(x - 1)^2}$",
        "$y' = 2$"
      ],
      "correctIndex": 1,
      "explanation": "Quy tắc đạo hàm của thương $\\left(\\dfrac{ax + b}{cx + d}\\right)' = \\dfrac{ad - bc}{(cx + d)^2} = \\dfrac{2(-1) - 1\\cdot 1}{(x - 1)^2} = \\dfrac{-3}{(x - 1)^2}$."
    },
    {
      "id": "g11_c9_b32_q6",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b32",
      "question": "Đạo hàm của hàm số hợp $y = \\ln(x^2 + 1)$ trên $\\mathbb{R}$ là:",
      "options": [
        "$y' = \\dfrac{1}{x^2 + 1}$",
        "$y' = \\dfrac{2x}{x^2 + 1}$",
        "$y' = \\dfrac{x}{x^2 + 1}$",
        "$y' = 2x \\ln(x^2 + 1)$"
      ],
      "correctIndex": 1,
      "explanation": "Áp dụng $(\\ln u)' = \\dfrac{u'}{u} = \\dfrac{(x^2 + 1)'}{x^2 + 1} = \\dfrac{2x}{x^2 + 1}$."
    },
    {
      "id": "g11_c9_b33_q1",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b33",
      "question": "Đạo hàm cấp hai của hàm số $y = x^4 - 2x^2 + 5$ là:",
      "options": [
        "$y'' = 4x^3 - 4x$",
        "$y'' = 12x^2 - 4$",
        "$y'' = 12x^2 - 2$",
        "$y'' = 24x$"
      ],
      "correctIndex": 1,
      "explanation": "Ta có $y' = 4x^3 - 4x \\Rightarrow y'' = (y')' = 12x^2 - 4$."
    },
    {
      "id": "g11_c9_b33_q2",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b33",
      "question": "Cho hàm số $f(x) = \\sin 2x$. Giá trị của đạo hàm cấp hai $f''\\left(\\dfrac{\\pi}{4}\\right)$ bằng:",
      "options": [
        "$4$",
        "$-4$",
        "$2$",
        "$-2$"
      ],
      "correctIndex": 1,
      "explanation": "Ta có $f'(x) = 2\\cos 2x \\Rightarrow f''(x) = -4\\sin 2x$. Thay $x = \\dfrac{\\pi}{4}$: $f''\\left(\\dfrac{\\pi}{4}\\right) = -4\\sin\\dfrac{\\pi}{2} = -4$."
    },
    {
      "id": "g11_c9_b33_q3",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b33",
      "question": "Đạo hàm cấp hai của hàm số $y = e^{3x}$ là:",
      "options": [
        "$y'' = 3e^{3x}$",
        "$y'' = 6e^{3x}$",
        "$y'' = 9e^{3x}$",
        "$y'' = e^{3x}$"
      ],
      "correctIndex": 2,
      "explanation": "Ta có $y' = 3e^{3x} \\Rightarrow y'' = 3 \\cdot 3e^{3x} = 9e^{3x}$."
    },
    {
      "id": "g11_c9_b33_q4",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b33",
      "question": "Một vật chuyển động thẳng với phương trình $s(t) = t^3 - 3t^2 + 5t$ ($s$ tính bằng mét, $t$ tính bằng giây). **Gia tốc tức thời** $a(t)$ của vật tại thời điểm $t = 3\\text{ s}$ bằng:",
      "options": [
        "$14\\text{ m/s}^2$",
        "$12\\text{ m/s}^2$",
        "$18\\text{ m/s}^2$",
        "$6\\text{ m/s}^2$"
      ],
      "correctIndex": 1,
      "explanation": "Ý nghĩa cơ học của đạo hàm cấp hai: $v(t) = s'(t) = 3t^2 - 6t + 5 \\Rightarrow a(t) = s''(t) = 6t - 6$. Tại $t = 3$: $a(3) = 18 - 6 = 12\\text{ m/s}^2$."
    },
    {
      "id": "g11_c9_b33_q5",
      "grade": 11,
      "chapterId": "g11_c9",
      "lessonId": "g11_c9_b33",
      "question": "Hàm số $y = \\cos x$ thỏa mãn hệ thức nào sau đây với mọi $x \\in \\mathbb{R}$?",
      "options": [
        "$y'' - y = 0$",
        "$y'' + y = 0$",
        "$y'' + y' = 0$",
        "$y'' - 2y = 0$"
      ],
      "correctIndex": 1,
      "explanation": "Ta có $y' = -\\sin x \\Rightarrow y'' = -\\cos x$, do đó $y'' + y = -\\cos x + \\cos x = 0$."
    }
  ]
};
