/**
 * ============================================================================
 * KHO MEME PHẢN HỒI ĐÚNG / SAI (memes.js)
 * ============================================================================
 *
 * HƯỚNG DẪN THÊM ẢNH / GIF MEME MỚI:
 * 1. Thả file ảnh (.jpg, .png, .webp, .gif) vào thư mục:
 *    - Trả lời ĐÚNG: assets/memes/correct/
 *    - Trả lời SAI:  assets/memes/wrong/
 * 2. Thêm 1 mục mới vào danh sách `correct` hoặc `wrong` bên dưới:
 *    {
 *      image: "assets/memes/correct/ten_anh_cua_ban.gif",  // Hoặc dán thẳng link URL ảnh online https://...
 *      caption: "Câu nói hài hước đi kèm meme!",
 *      fallbackEmoji: "😎",        // (Tùy chọn) Emoji dự phòng nếu ảnh chưa tồn tại
 *      fallbackTitle: "CHUẨN ĐÉT!" // (Tùy chọn) Tiêu đề in trên ảnh SVG dự phòng
 *    }
 *
 * CƠ CHẾ DỰ PHÒNG THÔNG MINH (FALLBACK):
 * Nếu bạn chưa kịp bỏ file ảnh vào thư mục `assets/memes/...`, trang web sẽ
 * TỰ ĐỘNG vẽ một tấm thẻ Meme SVG vui nhộn thay thế — hoàn toàn không bị lỗi
 * vỡ ảnh! Ngay khi bạn thả ảnh đúng tên file vào thư mục, ảnh thật sẽ tự hiện.
 * ============================================================================
 */

window.MEMES_DATA = {
  // Danh sách meme khi học sinh trả lời ĐÚNG
  correct: [
    {
      image: "assets/memes/correct/meme1.jpg", // Có thể thay bằng URL ảnh/GIF online bất kỳ
      caption: "Đỉnh nóc kịch trần! Công thức này không làm khó được bạn.",
      fallbackEmoji: "🧠✨",
      fallbackTitle: "10 ĐIỂM KHÔNG CÓ NHƯNG!",
      fallbackBg: ["#D1FAE5", "#A7F3D0"],
      fallbackAccent: "#059669"
    },
    {
      image: "assets/memes/correct/meme2.jpg",
      caption: "Trí nhớ siêu phàm! Đề thi gặp bạn chắc phải xin tha.",
      fallbackEmoji: "🚀🔥",
      fallbackTitle: "OUT TRÌNH CÔNG THỨC!",
      fallbackBg: ["#CCFBF1", "#99F6E4"],
      fallbackAccent: "#0D9488"
    },
    {
      image: "assets/memes/correct/meme3.jpg",
      caption: "Nhanh như chớp, chuẩn như máy tính Casio!",
      fallbackEmoji: "⚡😎",
      fallbackTitle: "MÁY TÍNH CHẠY BẰNG CƠM",
      fallbackBg: ["#ECFCCB", "#D9F99D"],
      fallbackAccent: "#4D7C0F"
    },
    {
      image: "assets/memes/correct/meme4.jpg",
      caption: "Chuẩn cơm mẹ nấu! Giữ vững phong độ này nhé!",
      fallbackEmoji: "🏆🎉",
      fallbackTitle: "CHIẾN THẦN TOÁN HỌC",
      fallbackBg: ["#DCFCE7", "#BBF7D0"],
      fallbackAccent: "#15803D"
    },
    {
      image: "assets/memes/correct/meme5.jpg",
      caption: "Học một biết mười là đây chứ đâu nữa!",
      fallbackEmoji: "🌟👏",
      fallbackTitle: "XUẤT SẮC LUÔN!",
      fallbackBg: ["#E0F2FE", "#BAE6FD"],
      fallbackAccent: "#0284C7"
    },
    {
      image: "assets/memes/correct/meme6.jpg",
      caption: "Câu này dễ ợt, qua câu tiếp theo cho nóng máy nào!",
      fallbackEmoji: "💪😄",
      fallbackTitle: "EZ GAME!",
      fallbackBg: ["#FEF9C3", "#FEF08A"],
      fallbackAccent: "#CA8A04"
    }
  ],

  // Danh sách meme khi học sinh trả lời SAI
  wrong: [
    {
      image: "assets/memes/wrong/meme1.jpg", // Có thể thay bằng URL ảnh/GIF online bất kỳ
      caption: "Ủa alo? Lật vở xem lại công thức này gấp nha!",
      fallbackEmoji: "🤨📖",
      fallbackTitle: "Ủa ALO? NHẦM XÍU RỒI!",
      fallbackBg: ["#FFE4E6", "#FECDD3"],
      fallbackAccent: "#E11D48"
    },
    {
      image: "assets/memes/wrong/meme2.jpg",
      caption: "Suýt đúng rồi... chỉ thiếu một chút chính xác thôi!",
      fallbackEmoji: "😅💦",
      fallbackTitle: "HƠI LỆCH NHỊP MỘT CHÚT",
      fallbackBg: ["#FFEDD5", "#FED7AA"],
      fallbackAccent: "#EA580C"
    },
    {
      image: "assets/memes/wrong/meme3.jpg",
      caption: "Bình tĩnh nào! Sai ở đây để vào phòng thi KHÔNG bao giờ sai nữa.",
      fallbackEmoji: "🧐✍️",
      fallbackTitle: "NOTE NGAY VÀO NÃO!",
      fallbackBg: ["#FCE7F3", "#FBCFE8"],
      fallbackAccent: "#DB2777"
    },
    {
      image: "assets/memes/wrong/meme4.jpg",
      caption: "Ơ kìa, công thức này vừa học hôm qua mà quên rồi sao?",
      fallbackEmoji: "🙈📝",
      fallbackTitle: "TÍN HIỆU VŨ TRỤ: ÔN LẠI!",
      fallbackBg: ["#FEF3C7", "#FDE68A"],
      fallbackAccent: "#D97706"
    },
    {
      image: "assets/memes/wrong/meme5.jpg",
      caption: "Không sao hết, đọc kỹ khung Ghi nhớ bên dưới rồi phục thù ở câu sau!",
      fallbackEmoji: "🫠💡",
      fallbackTitle: "LẦN SAU CHẮC CHẮN ĐÚNG!",
      fallbackBg: ["#FEE2E2", "#FECACA"],
      fallbackAccent: "#DC2626"
    },
    {
      image: "assets/memes/wrong/meme6.jpg",
      caption: "Cú lừa ngoạn mục! Nhìn kỹ dấu cộng/trừ và số mũ nha bạn ơi.",
      fallbackEmoji: "👀🔍",
      fallbackTitle: "CẨN THẬN BẪY CÔNG THỨC!",
      fallbackBg: ["#F3E8FF", "#E9D5FF"],
      fallbackAccent: "#9333EA"
    }
  ]
};
