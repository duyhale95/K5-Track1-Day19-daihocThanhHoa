# Prototype Link · Micro-prototype A / B / C

> Cả 3 phương án nằm trong **một** prototype HTML/CSS/JS (thư mục [`prototype/`](prototype/)), dùng chung màn hình bối cảnh, dữ liệu mẫu, giao diện và màn hình kết quả. Chỉ màn hình **tương tác then chốt** khác nhau. Không gọi API thật — kết quả AI được dựng sẵn (canned) theo bảng t1–t4 trong [three-option-design-sheet.md](three-option-design-sheet.md).

## Link trải nghiệm (GitHub Pages)

| | Link |
|---|---|
| **Trang bắt đầu** (chọn lần lượt A → B → C) | https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/ |
| Option A — Tự đánh dấu, AI gợi ý khi được gọi | https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/#A |
| Option B — Hộp duyệt cuối ngày | https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/#B |
| Option C — AI tự đặt nhắc, người giám sát | https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/#C |

*Bật GitHub Pages: repo → Settings → Pages → Source: `Deploy from a branch` → Branch `main` / `(root)` → Save. Đợi khoảng 1 phút là link hoạt động.*

**Chạy offline:** tải repo về, mở trực tiếp `prototype/index.html` bằng trình duyệt (không cần cài gì).

## Dành cho người điều phối (không đưa cho tester)

| Tham số | Tác dụng | Ví dụ |
|---|---|---|
| `?order=` | Đổi thứ tự luân phiên trên trang bắt đầu, để tránh thiên lệch do thứ tự thử | `.../prototype/?order=BCA` |
| `?facilitator=1` | Hiện khung ghi chú ẩn *(We expect / Watch for / Do not explain)* bên phải điện thoại — chỉ dùng trên máy của người điều phối | `.../prototype/?facilitator=1#C` |

**Thứ tự luân phiên đề xuất cho 3 phiên test:**

| Phiên | Người điều phối | Link mở cho tester |
|---|---|---|
| Tester 1 | Thành viên 1 | `.../prototype/?order=ABC` |
| Tester 2 | Thành viên 2 | `.../prototype/?order=BCA` |
| Tester 3 | Thành viên 3 | `.../prototype/?order=CAB` |

**Reset giữa hai tester:** trên trang bắt đầu bấm **"↺ Đặt lại cho người thử tiếp theo"**. Trong từng phương án có nút **"↺ Làm lại phương án này"** và **"⌂ Về trang chọn phương án"**.

## Cấu trúc 3 màn hình

| Màn hình | A | B | C |
|---|---|---|---|
| **1. Common Context** | 6 ghi chú hôm nay (giống hệt nhau) + nút "＋ Biến thành việc" trên mỗi ghi chú | 6 ghi chú (giống hệt nhau) + banner "Hộp duyệt tối nay" | 6 ghi chú (giống hệt nhau) + banner "AI đã tự đặt 3 nhắc việc · 1 mục cần xác nhận" |
| **2. Critical Interaction** | Form tạo việc + "✨ Nhờ AI gợi ý" (Dựa vào / Độ tin cậy / Bỏ gợi ý) | Hộp duyệt: Duyệt / Sửa / Bỏ từng nháp, Nguồn, "Để mai duyệt tiếp" | Nhật ký "AI đã làm gì": Vì sao? / Sửa / Huỷ nhắc, câu hỏi xác nhận, Tạm dừng AI, Huỷ tất cả |
| **3. Result / Decision** | Danh sách "Việc sắp tới" với Sửa / Xoá / Hoàn tác / Thêm thủ công — **dùng chung** | ← | ← |

## Ghi chú điều hướng kiểm thử (Prototype Annotation)

**THÔNG TIN KIỂM THỬ: OPTION A**
- *We expect the tester to:* tự lướt 6 ghi chú, tự nhận ra mẩu nào là việc (n1, n2/n3, n4), bấm ＋, có thể bấm ✨ để điền hạn/link, tự thêm địa chỉ còn thiếu, bỏ qua wifi và workshop.
- *Watch for:* có bấm ＋ cả ở ảnh chụp lẫn tin nhắn tự gửi (tạo trùng việc) không? Tự gọi AI hay gõ tay hết? Có đọc "Dựa vào" và nhãn độ tin cậy không? Có tỏ ra mệt khi phải làm từng mục?
- *Do not explain:* nút ＋ Biến thành việc · ✨ Nhờ AI gợi ý · nhãn Độ tin cậy · mục Dựa vào · Hoàn tác.

**THÔNG TIN KIỂM THỬ: OPTION B**
- *We expect the tester to:* mở Hộp duyệt, đọc từng nháp, Duyệt t1/t2, Sửa t3 (thêm địa chỉ), Bỏ t4 (workshop), rồi xem Danh sách việc.
- *Watch for:* có mở Nguồn trước khi duyệt hay bấm Duyệt liên tục? Phản ứng với "Chưa đặt nhắc việc nào cho tới khi bạn duyệt"? Có sửa giờ "tối mai"? Có thấy duyệt mỗi tối là gánh nặng?
- *Do not explain:* Hộp duyệt là gì · Duyệt / Sửa / Bỏ · nhãn Độ tin cậy · Nguồn · Để mai duyệt tiếp.

**THÔNG TIN KIỂM THỬ: OPTION C**
- *We expect the tester to:* mở "Xem AI đã làm gì", kiểm tra 3 nhắc việc AI đã đặt, sửa giờ t1 hoặc thêm địa chỉ t3, trả lời câu hỏi xác nhận về workshop.
- *Watch for:* có bấm "Vì sao?" hay tin luôn? Có phát hiện hạn "tối mai" chỉ là AI đoán? Có tìm thấy Huỷ nhắc / Tạm dừng AI? Lo mất kiểm soát hay nhẹ nhõm?
- *Do not explain:* Vì sao? · Huỷ nhắc · Tạm dừng AI tự đặt nhắc · nhãn Độ tin cậy.

## Kiểm tra Test-ready (Gate 4)

- [x] **Self-guided:** nhiệm vụ hiện cạnh điện thoại, mỗi option có điểm bắt đầu rõ (nút ＋ / banner).
- [x] **Cùng xuất phát điểm:** cả 3 dùng cùng 6 ghi chú, cùng giờ 21:00 Thứ Tư 02/12, cùng kết quả AI t1–t4.
- [x] **Realistic fixture:** nội dung lấy từ 3 câu chuyện phỏng vấn thật ngày 17 (mail thầy, form khảo sát + link, tiệm in thiếu địa chỉ), không dùng Lorem Ipsum.
- [x] **Visible recovery point:** Sửa / Bỏ / Huỷ nhắc / Hoàn tác / Thêm thủ công ở cả 3 option.
- [x] **Reset path:** "Làm lại phương án này", "Về trang chọn phương án", "Đặt lại cho người thử tiếp theo".
- [x] **Không option nào lấn át:** dùng chung 1 file CSS, cùng component thẻ việc, nút và nhãn.
- [x] Kiểm tra chéo nội bộ (phút 65–75): mỗi thành viên bấm thử 2 option không phải của mình, ghi lỗi nghẽn tại đây: *(Hà Lê Duy đã chạy kiểm tra toàn bộ luồng A/B/C trên GitHub Pages trong phiên thử 1, không phát hiện lỗi nghẽn kỹ thuật; Nguyễn Thiên Bảo đã bấm kiểm tra chéo luồng A và B trên GitHub Pages trước khi test, không thấy lỗi nghẽn kỹ thuật).*
- [x] Đã bật GitHub Pages và mở thử link công khai trên điện thoại / máy dùng để test. *(Đã kiểm chứng chạy trực tiếp trên `https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/` trong video phiên thử 1).*
