# Prototype Feedback Note · Lab Ngày 19

- **Họ tên người phỏng vấn:** Bùi Quang Hiếu
- **Tester / Bối cảnh:** `2A202603370` · Case 5 — Gom việc từ ghi chú.
- **Ngày thử / Thứ tự quan sát được trong video:** 03/12/2026 · **B → A → C**, khác thứ tự B → C → A dự kiến.
- **Phạm vi bằng chứng:** (1) Video màn hình lượt đầu `2026-12-03 20-11-23.mp4` dài 2 phút 22 giây, dùng để ghi thao tác. (2) Transcript lượt thực hiện lại do Hiếu cung cấp, dùng để ghi lời tester. Hai nguồn có mốc thời gian riêng; không ghép lời nói ở lượt sau với thao tác cùng mốc của video lượt đầu.

## 1. Tiêu điểm quan sát hành vi (Fact-First)

| Tiêu điểm | Ghi chép chi tiết hành vi thực tế |
|---|---|
| **First Action** — Tester nhìn và bấm vào đâu đầu tiên? | Mở B trước (~00:03); cuộn danh sách ghi chú rồi mới vào Hộp duyệt (~00:15). Video không cho biết tester nhìn đâu đầu tiên. |
| **Hesitation** — Dừng ở đâu, bao lâu, có hiểu sai hoặc hỏi trợ giúp không? | Trong B, cuộn qua các thẻ nháp rồi quay lại thẻ gửi mail (~00:21–00:27). Không xác định được đây là do dự, hiểu sai hay chỉ đang rà lại; không có lời thoại để xác nhận có hỏi trợ giúp không. |
| **Evidence Checking** — Có xem nguồn, cảnh báo hoặc độ tin cậy không? | Trong A, sau khi gọi AI, form hiển thị phần “Dựa vào” với đoạn nguồn được tô nổi (~01:27 và ~01:33). Trong các khung hình đã kiểm tra ở B và C, thấy các mục “Nguồn” / “Vì sao?” ở trạng thái thu gọn; không xác nhận tester đã đọc hay không. |
| **Control & Recovery** — Đã thử sửa, huỷ, hoàn tác hoặc lấy lại quyền kiểm soát bằng cách nào? | B: duyệt việc tiệm in dù cảnh báo thiếu địa chỉ vẫn còn (~00:35–00:37). C: dùng “Huỷ tất cả nhắc AI vừa đặt”; các thẻ chuyển sang “Đã huỷ nhắc này” và hiện “Hoàn tác” (~02:13). Chưa xác nhận có dùng Hoàn tác hay sửa nội dung. |
| **Selected Option** — Tester chọn A, B hay C sau khi thử đủ ba? | **C — AI tự đặt nhắc, người giám sát** (Hiếu xác nhận bổ sung). Trong transcript lượt thử lại (01:55–02:07), tester nói phương án tự động tiện hơn vì giảm thao tác và vẫn muốn thấy thông tin quan trọng trước khi hệ thống xử lý. |
| **Trade-offs** — Vì sao chọn; chấp nhận đánh đổi gì và muốn giao AI đến đâu? | Tester ưu tiên tiết kiệm thời gian nhưng muốn thấy thông tin quan trọng trước khi hệ thống xử lý (01:55–02:07). Với mục thiếu thời gian, địa điểm hoặc chưa chắc chắn, tester không muốn AI tự quyết hoàn toàn (01:20–01:32) và muốn các mục đó được đánh dấu rõ để kiểm tra (02:16–02:22). |
| **Counter-evidence** — Dữ kiện nào đi ngược kỳ vọng ban đầu của nhóm? | Ghi chú điều phối dự kiến tester sửa để bổ sung địa chỉ tiệm in ở B; video cho thấy mục này được duyệt khi vẫn hiện cảnh báo “Chưa có địa chỉ tiệm in”. |

## 2. Ghi riêng theo phương án

| Option | Thao tác đầu | Do dự / hiểu sai / hỏi trợ giúp | Kiểm tra nguồn | Sửa / hủy / hoàn tác và kết quả |
|---|---|---|---|---|
| A (~01:09–01:56) | Cuộn danh sách rồi mở “Biến thành việc” từ ảnh chụp liên quan đến form khảo sát (~01:21). | Cuộn qua danh sách trước khi mở form; không rõ lý do. | Gọi AI ở mục form, sau đó ở mục gửi mail; cả hai lần thấy phần “Dựa vào”. | Lưu hai việc; màn hình “Việc sắp tới” có cả mục gửi mail và mục form (~01:51). Không xác nhận có dùng Hoàn tác. |
| B (~00:03–01:09) | Cuộn ghi chú rồi mở Hộp duyệt (~00:15). | Cuộn qua các nháp rồi quay về thẻ gửi mail (~00:21–00:27). | Thẻ tiệm in có cảnh báo thiếu địa chỉ; chưa xác nhận đã mở “Nguồn” hoặc đọc cảnh báo. | Duyệt mục tiệm in khi địa chỉ vẫn thiếu (~00:35–00:37). Sau đó danh sách việc hiển thị 3 mục đã duyệt (~01:00). |
| C (~01:56–02:20) | Tại màn hình ghi chú, mở “Xem AI đã làm gì” (~02:03). | Cuộn trong nhật ký qua các mục AI tự đặt; không có dữ liệu xác nhận hiểu sai hay hỏi trợ giúp. | Thẻ form hiện nhãn “Độ tin cậy: Cao”; “Vì sao?” thu gọn ở ~02:06. | Huỷ tất cả nhắc AI vừa đặt; nhật ký đổi sang trạng thái đã huỷ và hiện “Hoàn tác” (~02:13). |

**Câu nói nguyên văn — transcript lượt thực hiện lại:**

| Mốc transcript | Lời tester |
|---|---|
| 01:08–01:20 | “Mình muốn biết hệ thống lấy thông tin từ ghi chú nào. Nếu có đường dẫn hoặc nội dung gốc thì sẽ dễ kiểm tra hơn.” |
| 01:20–01:32 | “Với những việc đã rõ thì có thể xử lý nhanh. Còn những việc thiếu thời gian, địa điểm hoặc chưa chắc chắn thì không nên tự động quyết định hoàn toàn.” |
| 01:44–01:55 | “Mình muốn có cách sửa lại nếu AI hiểu chưa đúng. Nếu lỡ xóa hoặc xác nhận nhầm thì cũng cần có cách khôi phục.” |
| 01:55–02:07 | “Nhìn chung, phương án tự động sẽ tiện hơn vì giảm số thao tác. Nhưng mình vẫn cần nhìn thấy những thông tin quan trọng trước khi để hệ thống xử lý.” |
| 02:16–02:22 | “Mình ưu tiên cách tiết kiệm thời gian, nhưng những mục chưa chắc chắn thì cần được đánh dấu rõ để mình kiểm tra lại.” |

**Lưu ý điều phối:** Ở lượt thực hiện lại, người điều phối đã nhắc xem gợi ý/cảnh báo (00:55–01:08) và xem các thao tác sửa, duyệt hoặc bỏ qua (01:32–01:44). Phản hồi sau các lời nhắc cho biết tester muốn gì, nhưng không chứng minh họ tự tìm được các tính năng đó.

## 3. Bốn tầng ghi nhận sau phiên thử

1. **Observed** — B: duyệt mục tiệm in khi còn thiếu địa chỉ. A: gọi AI khi tạo việc từ ảnh chụp và ghi chú gửi mail, sau đó lưu hai việc. C: huỷ hàng loạt nhắc do AI đặt.
2. **Interpreted** — Việc duyệt mục tiệm in cho thấy nút Duyệt vẫn dùng được khi thiếu thông tin; chưa rõ tester bỏ sót cảnh báo hay chấp nhận bổ sung sau. Thao tác huỷ hàng loạt cho thấy đường lấy lại quyền kiểm soát đã được dùng, nhưng không cho biết vì sao tester dùng nó.
3. **Decided — Next Change** — Nhóm giữ C và đưa lý do cần kiểm tra lên ngay dưới giờ nhắc đối với mục có hạn do AI suy ra hoặc thiếu thông tin. Xem [tổng hợp ba phiên](group-feedback-synthesis.md#3-next-change).
4. **Still Unproven** — Dù tester chọn C, chưa rõ nhu cầu chính là được nhắc đúng lúc hay gom đủ thông tin. Tester muốn đánh dấu và kiểm tra mục chưa chắc chắn, nhưng chưa cho biết cụ thể mục nào họ sẵn sàng để AI tự đặt nhắc mà không cần duyệt.
