# AI Support Log · Lab Ngày 19

- **Nhóm:** `daihocThanhHoa`
- **Case:** Case 5 — Ghi chú: Gom việc từ ghi chú

Mỗi thành viên ghi công cụ thực sự đã dùng, phần AI hỗ trợ, phần mình tự làm hoặc kiểm tra, và điểm đã sửa trong đầu ra AI. Thêm dòng nếu dùng AI cho nhiều việc. Nếu không dùng AI, ghi rõ “Không sử dụng AI trong Lab Ngày 19”.

## Hà Lê Duy (`2A202603851`)

| Công cụ | AI hỗ trợ việc gì và hữu ích ở đâu? | Phần tự làm / kiểm tra | Điểm đã sửa hoặc không dùng từ đầu ra AI | Tệp liên quan |
|---|---|---|---|---|
| Antigravity | Hỗ trợ dựng và tinh chỉnh giao diện bộ micro-prototype HTML/CSS/JS cho cả 3 phương án A/B/C, thêm cơ chế luân phiên (`?order=`), chế độ điều phối (`?facilitator=1`) và tài liệu hướng dẫn. | Tự kiểm tra kỹ toàn bộ luồng tương tác A/B/C, đối chiếu 70% invariants (6 ghi chú mẫu và 4 kết quả AI), rà các nút phục hồi (`Sửa`, `Xoá`, `Hoàn tác`, `Huỷ nhắc`, `Tạm dừng AI`) và chạy thử trực tiếp trên GitHub Pages. | Không tách giao diện riêng làm lệch độ trau chuốt giữa 3 phương án; giữ chung một khung di động, không thêm tính năng ngoài phạm vi bài test và kiểm duyệt từng thay đổi trước khi đưa lên. | [prototype](prototype/), [prototype-link.md](prototype-link.md) |
| Antigravity | Gom khung câu hỏi dẫn dắt và các tiêu điểm quan sát từ kịch bản nhóm để chuẩn bị trước phiên thử. | Tự đọc duyệt lại toàn bộ câu hỏi, đối chiếu đúng phân công Phiên 1 và thứ tự `A → B → C`; trực tiếp điều phối, quay màn hình OBS và ghi âm phiên test với `2A202603739`. | Không đọc rập khuôn toàn bộ câu gợi ý; tự điều chỉnh cách hỏi theo phản ứng thực tế của tester. | [TEAM.md](TEAM.md), [prototype-link.md](prototype-link.md) |
| Antigravity | Xem và nghe lại file video (`04:51`) để bóc mốc thời gian, thao tác bấm và câu nói nguyên văn của tester vào mẫu phiếu; hỗ trợ rà lại quy trình phỏng vấn. | Rà soát và đối chiếu kỹ từng dòng trong phiếu với diễn biến thật của video, kiểm tra lại xem mình đã phỏng vấn đúng thứ tự phân công và quy chuẩn chưa; tự bổ sung ý tester nêu thêm ngoài video (sợ lỡ việc quan trọng nhất trong ngày, benchmark độ tin cậy của C phải cao) và gắn link video. | Không chốt sớm phần `Decided — Next Change` từ gợi ý của một phiên; giữ chờ nhóm họp xong mới cập nhật theo bản tổng hợp. | [Phiếu của Duy](prototype-feedback-2A202603851.md) |
| Antigravity | Rà lại các đầu việc cá nhân còn sót trên repo, nháp phần đóng góp cá nhân và nhật ký dùng AI. | Rà soát, kiểm tra kỹ mọi nội dung liên quan trên `README.md`, `TEAM.md`, `prototype-link.md` và `ai-support-log.md`; giữ quyền duyệt từng chỉnh sửa trước khi cho commit lên repo. | Chỉnh lại câu chữ cho đúng thực tế công việc, loại bỏ chi tiết thừa và không để AI tự ý chốt nhận định hay commit khi chưa qua bước kiểm tra của mình. | [README.md](README.md), [TEAM.md](TEAM.md), [prototype-link.md](prototype-link.md) |

## Bùi Quang Hiếu (`2A202603639`)

**Công cụ đã dùng:** Trợ lý AI trong OpenCode.

| Chặng | AI hỗ trợ việc gì và hữu ích ở đâu? | Phần Hiếu / nhóm tự làm, kiểm tra hoặc xác nhận | Điểm đã làm rõ hoặc không dùng từ đầu ra AI | Tệp liên quan |
|---|---|---|---|---|
| Chuẩn bị thử nghiệm | Đối chiếu đề bài với prototype, soạn kịch bản điều phối 20 phút và tạo ba mẫu Feedback Note trống. | Hiếu xác nhận phạm vi công việc, trực tiếp điều phối phiên thử của mình. | Chỉnh câu hỏi bối cảnh để không mặc định tester từng gặp vấn đề; để ô Next Change chờ cả nhóm thống nhất. | [Kịch bản thử nghiệm](three-option-design-sheet.md#chặng-5--kịch-bản-thử-nghiệm) |
| Ghi nhận và phân tích phiên của Hiếu | Rà thao tác trên video, ghi mốc xấp xỉ và bổ sung trích dẫn từ transcript của lượt thử lại. | Hiếu thực hiện phiên thử, quay màn hình, thực hiện lại với tester, cung cấp transcript và xác nhận tester chọn C. | Không ghép timestamp của hai lượt. AI ban đầu để lựa chọn ở trạng thái chưa xác nhận; Hiếu xác nhận C nên phiếu được cập nhật. Lời dẫn demo soạn riêng, không dùng làm lời tester hay bằng chứng nghiên cứu. | [Phiếu của Hiếu](prototype-feedback-2A202603639.md) |
| Tổng hợp và cập nhật phương án C | Đối chiếu ba phiếu, soạn bản tổng hợp, cập nhật prototype để hiển thị lý do cần kiểm tra ngay dưới giờ nhắc, rồi cập nhật các mục báo cáo có căn cứ. | Nhóm thống nhất tiếp tục với C; Hiếu yêu cầu triển khai thay đổi đã đề xuất. | Tách việc chọn C khỏi Next Change cụ thể. Giữ nguyên quy tắc tự đặt nhắc; không kết luận rằng cảnh báo mới đã có hiệu quả khi chưa thử lại với người dùng. | [Tổng hợp ba phiên](group-feedback-synthesis.md), [prototype](prototype/), [README](README.md) |

## Nguyễn Thiên Bảo (`2A202603861`)

**Công cụ đã dùng:** Claude Code (trợ lý AI trong IDE).

| Chặng | AI hỗ trợ việc gì và hữu ích ở đâu? | Phần Bảo tự làm / kiểm tra | Điểm đã sửa hoặc không dùng từ đầu ra AI | Tệp liên quan |
|---|---|---|---|---|
| Chặng 1–3 | Đọc lại repo ngày 17 và đề bài, soạn nháp giả thuyết 5 thành tố, 3 option A/B/C, Comparison Contract, Decision Table và data fixture `n1–n6` / `t1–t4`. | Bảo chọn phạm vi từng chặng, cung cấp câu chuyện tiệm in từ phiếu ngày 17 của mình làm dữ liệu mẫu, rà lại trước khi đưa lên repo. | Trích dẫn trong giả thuyết được đối chiếu lại với Interview Record ngày 17; Insight Summary được giữ ở mức "tạm thời", không ghi là đã chứng minh. | [Design sheet](three-option-design-sheet.md) |
| Chặng 4 | Dựng bản đầu logic 3 màn hình HTML/JS và `prototype-link.md` (gói bàn giao ban đầu) để minh hoạ luồng A/B/C. | Bảo rà lại luồng và gửi bản đầu cho Duy cải tiến giao diện, hoàn thiện bản chính thức và đưa lên GitHub Pages; tự bấm kiểm tra chéo lại luồng A và B trên link GitHub Pages. | Không dùng bản thô ban đầu làm giao diện cuối cùng; phân tách rõ phần dựng lại và thiết kế UI hoàn chỉnh là của Duy. | [prototype/](prototype/), [prototype-link.md](prototype-link.md) |
