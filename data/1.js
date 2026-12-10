const quizConfig = {
  shuffleQuestions: true, // trộn câu
  shuffleOptions: true, // trộn đáp án
  shuffleBlocks: false, // trộn đoạn đọc
};
//Cấu trúc trắc nghiệm mẫu:
window.questions = [
  // ===== PHẦN I: TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN =====

  {
    type: "mcq",
    q: "Đâu là cơ sở pháp lý để các nước Đông Nam Á xây dựng Cộng đồng ASEAN?",
    options: [
      "A. Hiến chương ASEAN.",
      "B. Tuyên bố Băng - cốc.",
      "C. Hiến chương Liên hợp quốc.",
      "D. hiệp ước Ba-li 1976.",
    ],
    answer: 0,
  },
  // ===== PHẦN II: CÂU TRẮC NGHIỆM ĐÚNG SAI =====
  {
    type: "truefalse",
    q: "Cho đoạn tư liệu sau:<br><i>“Cộng đồng ASEAN sẽ được thành lập gồm ba trụ cột là hợp tác chính trị và an ninh, hợp tác kinh tế và hợp tác văn hóa – xã hội, được gắn kết chặt chẽ và cùng tăng cường cho mục đích bảo đảm hòa bình, ổn định lâu dài và cùng thịnh vượng trong khu vực”.</i> (Trích: Tuyên bố Ba-li II, năm 2003)",
    options: [
      "a. Chính trị và an ninh là một trong ba trụ cột của Cộng đồng ASEAN.",
      "b. Cộng đồng ASEAN được chính thức thành lập năm 2007.",
      "c. Cộng đồng ASEAN được thành lập 10 năm sau khi ASEAN chính thức thông qua Hiến chương.",
      "d. Một trong những mục đích của việc thành lập Cộng đồng ASEAN là hướng đến một khu vực Đông Nam Á cùng phát triển thịnh vượng.",
    ],
    answer: [0, 3],
  },
];
