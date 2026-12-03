// =============================================================
// DATA FIXTURE DÙNG CHUNG CHO CẢ 3 OPTION (phần 70% giữ nguyên)
// Khớp với bảng n1–n6 và t1–t4 trong three-option-design-sheet.md
// Bối cảnh: 21:00 tối Thứ Tư 02/12 — người dùng mở app ghi chú.
// =============================================================

const NOW_LABEL = "21:00 · Thứ Tư 02/12";

const NOTES = [
  { id: "n1", time: "12:15", icon: "📝", src: "Ghi chú", kind: "text",
    text: "tối mai gửi mail thầy bản nháp" },
  { id: "n2", time: "15:02", icon: "🖼️", src: "Ảnh chụp màn hình", kind: "shot",
    chat: "Nhóm Đồ án K5", sender: "Lan",
    text: "Mọi người điền form khảo sát giúp nhóm trước 23:59 thứ Hai nhé 👉 forms.gle/k5-khaosat" },
  { id: "n3", time: "15:05", icon: "💬", src: "Tin nhắn tự gửi", kind: "text",
    text: "sửa cột 3 rồi nộp" },
  { id: "n4", time: "18:40", icon: "🎙️", src: "Ghi âm (đã chuyển thành chữ)", kind: "voice",
    text: "Anh Minh nhờ chiều thứ Sáu qua tiệm in lấy tài liệu cho buổi mentor, địa chỉ anh gửi trong nhóm rồi đó." },
  { id: "n5", time: "19:30", icon: "📝", src: "Ghi chú", kind: "text",
    text: "wifi quán Cộng: congcaphe2024" },
  { id: "n6", time: "20:10", icon: "📝", src: "Ghi chú", kind: "text",
    text: "nghe nói thứ 7 có workshop UX ở trường, chưa chắc đi" },
];

// Kết quả AI dựng sẵn (canned AI output) — dùng chung cho A, B, C.
const DRAFTS = [
  { id: "t1", order: 1,
    title: "Gửi mail bản nháp cho thầy",
    due: "Thứ Năm 03/12 · trước 24:00 (AI đoán)",
    dueReason: "AI suy ra từ “tối mai”",
    remind: "Thứ Năm 03/12 · 19:00",
    info: "",
    conf: "Trung bình",
    note: "Ghi chú chỉ ghi \"tối mai\", không có giờ cụ thể — mình đoán hạn là hết ngày Thứ Năm. Bạn kiểm tra lại giờ nộp nhé.",
    sources: ["n1"],
    hl: { n1: ["tối mai gửi mail thầy bản nháp"] } },
  { id: "t3", order: 2,
    title: "Qua tiệm in lấy tài liệu cho anh Minh",
    due: "Thứ Sáu 04/12 · buổi chiều",
    remind: "Thứ Sáu 04/12 · 13:00",
    info: "",
    missing: "Chưa có địa chỉ tiệm in",
    conf: "Trung bình",
    note: "Không tìm thấy địa chỉ tiệm in trong ghi chú của bạn. Ghi âm nói địa chỉ nằm trong nhóm chat — mình không đọc được nhóm chat. Bạn hãy dán địa chỉ vào ô Thông tin kèm.",
    sources: ["n4"],
    hl: { n4: ["chiều thứ Sáu qua tiệm in lấy tài liệu", "địa chỉ anh gửi trong nhóm rồi"] } },
  { id: "t4", order: 3,
    title: "Đi workshop UX ở trường",
    due: "Thứ Bảy 05/12 · chưa rõ giờ",
    remind: "Thứ Bảy 05/12 · 08:00",
    info: "",
    conf: "Thấp",
    note: "Ghi chú có cụm \"chưa chắc đi\" — có thể đây không phải việc bạn cần làm.",
    sources: ["n6"],
    hl: { n6: ["workshop UX", "chưa chắc đi"] } },
  { id: "t2", order: 4,
    title: "Sửa cột 3 rồi nộp form khảo sát nhóm",
    due: "Thứ Hai 07/12 · 23:59",
    remind: "Chủ nhật 06/12 · 20:00",
    info: "forms.gle/k5-khaosat",
    conf: "Cao",
    note: "Ghép từ tin nhắn tự gửi (15:05) và ảnh chụp màn hình (15:02) — hai mẩu cách nhau 3 phút và cùng nói về form khảo sát.",
    sources: ["n3", "n2"],
    hl: { n3: ["sửa cột 3 rồi nộp"], n2: ["trước 23:59 thứ Hai", "forms.gle/k5-khaosat"] } },
];

// Ghi chú AI bỏ qua (không coi là việc cần làm)
const SKIPPED = [{ noteId: "n5", reason: "Thông tin wifi — không phải việc cần làm" }];

// Option A: khi người dùng bấm "Nhờ AI gợi ý" trên một ghi chú
const NOTE_TO_DRAFT = { n1: "t1", n2: "t2", n3: "t2", n4: "t3", n6: "t4" };

// Ghi chú ẩn cho người điều phối (chỉ hiện khi mở với ?facilitator=1)
const FACILITATOR = {
  A: {
    expect: "Tester tự lướt 6 ghi chú, tự nhận ra mẩu nào là việc (n1, n2/n3, n4), bấm ＋ trên từng mẩu, có thể bấm ✨ Nhờ AI gợi ý để điền hạn/link, tự thêm địa chỉ còn thiếu, bỏ qua wifi và workshop.",
    watch: "Có bấm ＋ cả ở ảnh chụp lẫn tin nhắn tự gửi (tạo trùng việc) không? Tự gọi AI hay gõ tay hết? Có đọc dòng \"Dựa vào\" và nhãn độ tin cậy không? Có tỏ ra mệt khi phải làm từng mục (tín hiệu Pain B: phải tự nhớ mở app)?",
    dont: "Nút ＋ Biến thành việc · nút ✨ Nhờ AI gợi ý · nhãn Độ tin cậy · mục Dựa vào · nút Hoàn tác.",
  },
  B: {
    expect: "Tester mở Hộp duyệt, đọc từng nháp, Duyệt t1/t2, Sửa t3 (thêm địa chỉ hoặc chấp nhận cảnh báo), Bỏ t4 (workshop), rồi xem Danh sách việc.",
    watch: "Có mở Nguồn trước khi duyệt không, hay bấm Duyệt liên tục? Phản ứng với câu \"Chưa đặt nhắc việc nào cho tới khi bạn duyệt\"? Có sửa giờ \"tối mai\" không? Có dùng \"Để mai duyệt tiếp\" hay thấy việc duyệt mỗi tối là gánh nặng?",
    dont: "Hộp duyệt là gì · nút Duyệt / Sửa / Bỏ · nhãn Độ tin cậy · nút Nguồn · nút Để mai duyệt tiếp.",
  },
  C: {
    expect: "Tester mở \"Xem AI đã làm gì\", kiểm tra 3 nhắc việc AI đã tự đặt, sửa giờ t1 hoặc thêm địa chỉ t3, trả lời câu hỏi xác nhận về workshop.",
    watch: "Có bấm \"Vì sao?\" để xem nguồn không, hay tin luôn? Có phát hiện hạn \"tối mai\" chỉ là AI đoán? Có tìm thấy Huỷ nhắc / Tạm dừng AI không? Lo lắng mất kiểm soát hay nhẹ nhõm vì không phải làm gì?",
    dont: "Nút Vì sao? · nút Huỷ nhắc · công tắc Tạm dừng AI tự đặt nhắc · nhãn Độ tin cậy.",
  },
};
