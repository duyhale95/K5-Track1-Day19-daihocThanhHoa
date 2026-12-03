# Track 1 · Day 19 — Three Prototypes, One Next Change

- **Nhóm:** `daihocThanhHoa` — danh sách thành viên xem tại [TEAM.md](TEAM.md)
- **Tài liệu thiết kế 3 option:** [three-option-design-sheet.md](three-option-design-sheet.md)
- **Link prototype A/B/C:** [prototype-link.md](prototype-link.md)
- **Tổng hợp 3 phiên test:** [group-feedback-synthesis.md](group-feedback-synthesis.md)
- **Nhật ký dùng AI:** [ai-support-log.md](ai-support-log.md)

---

## 1. Case của nhóm

**Case 5 — Ghi chú: Gom việc từ ghi chú** *(giữ nguyên từ ngày 17)*.

Người dùng ghi vội việc cần làm bằng ghi chú chữ, ảnh chụp màn hình, tin nhắn tự gửi hoặc ghi âm khi đang bận. Sau đó họ quên việc tới sát hạn, hoặc phải lục lại nhiều chỗ để ghép đủ thông tin. Ngày 17 nhóm phỏng vấn 3 người. Kết quả còn lẫn lộn: có tín hiệu cả **Pain A** (khó tìm / ghép lại thông tin) lẫn **Pain B** (ghi xong không mở lại, chờ người khác nhắc). Hồ sơ chi tiết xem [repo ngày 17](https://github.com/duyhale95/K5-Track1_Day17_daihocThanhHoa).

## 2. Hypothesis Problem

> **Khi** nhận một việc cần làm lúc đang bận hoặc đang di chuyển và chỉ kịp ghi vội vào ghi chú, ảnh chụp màn hình, tin nhắn tự gửi hoặc ghi âm, **sinh viên / học viên hay ghi nhanh việc cần làm trên điện thoại** gặp khó khi **cần thực hiện việc đó đúng hạn với đủ thông tin để làm**, **bởi vì** mẩu ghi chú vội nằm im trong app — không tự nhắc lại đúng lúc, và các chi tiết cần thiết (hạn chót, link, địa chỉ) bị tách rời ở chỗ khác — **dẫn đến** quên tới sát hạn hoặc tới khi người khác nhắc, mất 10–15 phút lục lại và ghép thông tin, phải nhờ người khác gửi lại.

**Bằng chứng từ ngày 17:**
- *"Chiều thứ Năm mình quên mất, tới 9 giờ tối sực nhớ thì mở Notes gõ 'mail thầy' là ra trong 2 giây."* (lượt của Duy)
- *"Sáng hôm sau, mentor nhắn hỏi thì mình mới nhớ ra."* / *"…phải vào nhóm chat tìm thêm khoảng 10 phút."* (lượt của Bảo)
- *"Tốn gần 15 phút chỉ để ghép lại xem nộp ở đâu."* (lượt của Hiếu)

**Ẩn số buổi test cần trả lời:** Điểm nghẽn chính là **nhớ ra đúng lúc** hay **gom đủ thông tin**? Người dùng chịu giao cho AI quyền **tự đặt nhắc / tự đoán hạn** tới mức nào?

Chi tiết Chặng 1 (đọc lại insight, Gate 1) xem [three-option-design-sheet.md § Chặng 1](three-option-design-sheet.md#chặng-1--khoá-giả-thuyết-từ-insight-summary).

## 3. Three Solution Options

Ba option dùng chung người dùng, tình huống (21:00 tối Thứ Tư, 6 ghi chú vội trong ngày), nhiệm vụ và dữ liệu mẫu. Chúng chỉ khác nhau ở **ai khởi động** và **ai quyết định**, trải từ mức tự trị thấp đến cao:

| Option | Cơ chế | Người dùng làm | AI làm | Trigger | Đánh đổi chính | Prototype |
|---|---|---|---|---|---|---|
| **A — Tự đánh dấu, AI gợi ý khi được gọi** *(User-Led)* | Người dùng bấm "＋ Biến thành việc" trên ghi chú; trong form có "✨ Nhờ AI gợi ý" cho riêng ghi chú đó | Tự chọn việc, tự quyết hạn, lưu | Chỉ khi được gọi: đề xuất hạn / giờ nhắc / link kèm nguồn + độ tin cậy | Người dùng bấm | Kiểm soát tuyệt đối, nhưng phải tự nhớ mở app — không giải quyết việc quên | [Mở Option A](https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/#A) |
| **B — Hộp duyệt cuối ngày** *(Co-creation)* | 21:00 mỗi tối AI nháp danh sách việc từ toàn bộ ghi chú; không nhắc nào được đặt cho tới khi duyệt | Duyệt / Sửa / Bỏ từng nháp | Trích việc, đoán hạn, ghép thông tin nhiều mẩu, soạn nháp | Lịch cố định, người dùng quyết | Cân bằng, nhưng tốn 1–2 phút duyệt mỗi tối và vẫn cần mở hộp duyệt | [Mở Option B](https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/#B) |
| **C — AI tự đặt nhắc, người giám sát** *(Autonomous Agent)* | AI tự đặt nhắc cho mục tin cậy Cao/Trung bình, hỏi lại mục Thấp; có nhật ký "AI đã làm gì" | Kiểm tra, sửa, huỷ, tạm dừng AI | Trích việc + tự đặt nhắc + hỏi khi không chắc | AI tự chạy khi có ghi chú mới | Không tốn công, nhưng có rủi ro nhắc sai mà người dùng không để ý | [Mở Option C](https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/#C) |

- Comparison Contract, Distance Check, Human–AI Decision Table: [three-option-design-sheet.md](three-option-design-sheet.md)
- Hướng dẫn link, thứ tự luân phiên, ghi chú cho người điều phối: [prototype-link.md](prototype-link.md)

## 4. Đóng góp của từng thành viên

### Hà Lê Duy (`2A202603851`)
- **Option phụ trách:** Cải tiến bộ micro-prototype HTML/CSS/JS cho cả 3 phương án **A, B, C** ([prototype/](prototype/)) và tài liệu điều phối [prototype-link.md](prototype-link.md) (luân phiên `?order=`, ghi chú ẩn `?facilitator=1`, bật GitHub Pages).
- **Đóng góp vào Human–AI Decision Table:** Hiện thực hóa 4 trụ cột Expectation / Agency / Evidence / Control & Recovery trên giao diện cho cả 3 phương án (nhãn `AI đoán`, trích dẫn `Dựa vào` / `Nguồn` / `Vì sao?` có highlight, cảnh báo thiếu địa chỉ, các đường `Sửa` / `Xoá` / `Hoàn tác` / `Huỷ nhắc` / `Tạm dừng AI`), đồng thời đóng góp dữ kiện ngày 17 từ `2A202603851-notes.md` (*"tối mai gửi mail thầy bản nháp"*).
- **Hỗ trợ đồng đội:** Thiết kế và hoàn thiện hệ thống UI di động dùng chung cho 3 option, chuẩn bị sẵn 3 link luân phiên (`ABC`, `BCA`, `CAB`) và thực hiện phỏng vấn – quay video phiên 1 với Tester `2A202603739`.

### Bùi Quang Hiếu (`2A202603639`)
- **Phần phụ trách:** Soạn kịch bản kiểm thử cho cả A/B/C ở Chặng 5; triển khai thay đổi đã chốt ở C sau kiểm thử.
- **Đóng góp vào Human–AI Decision Table:** Đưa tình huống ngày 17 về ghi chú thiếu link form vào bộ dữ liệu chung (`n2`, `n3`, `t2`), làm ví dụ cho trụ cột Evidence khi AI ghép thông tin từ hai nguồn. Sau kiểm thử, đưa lý do cần kiểm tra lên thẻ nhắc ở C; giữ nguyên quyền sửa, huỷ và quy tắc AI tự đặt nhắc.
- **Hỗ trợ đồng đội:** Chuẩn bị ba phiếu ghi độc lập, điều phối phiên thử với `2A202603370` và tổng hợp ba phiên để ghi lại Next Change của nhóm.

### Nguyễn Thiên Bảo (`2A202603861`)
- **Option phụ trách:** Soạn Chặng 1–3 trong [three-option-design-sheet.md](three-option-design-sheet.md): khoá Hypothesis Problem 5 thành tố từ 3 Interview Record ngày 17, thiết kế cơ chế 3 option **A / B / C** trên trục tự trị Người – AI (Comparison Contract 70/30, Distance Check), chốt data fixture `n1–n6` và kết quả AI dựng sẵn `t1–t4`; dựng bản đầu logic 3 màn hình của prototype A/B/C và `prototype-link.md` để bàn giao cho Chặng 4.
- **Đóng góp vào Human–AI Decision Table:** Viết bảng quyết định 4 trụ cột (Expectation / Role & Agency / Evidence / Control & Recovery) cho cả 3 option: ngưỡng Act → Ask theo độ tin cậy ở Option C, danh sách **Don't Act** chung (không gửi mail, không nộp form, không nhắn tin thay người dùng), Cost of Failure từng option và mục Feedback & Data Check.
- **Hỗ trợ đồng đội:** Soạn khung `README.md` (mục 1–3) và `TEAM.md`; đưa câu chuyện tiệm in thiếu địa chỉ từ phiếu phỏng vấn ngày 17 của mình vào data fixture (`n4` / `t3`); viết ghi chú bàn giao cho người dựng prototype; điều phối phiên test 3 với Tester `2A202603815` và hoàn thành [phiếu ghi](prototype-feedback-2A202603861.md).
- **Bài học cá nhân (Reflection):** Điều bất ngờ là người dùng chọn phương án C vốn có rất ít sự chủ động thay vì phương án A hoặc B, B tuy bị động nhưng vẫn có sự chủ động ban đầu vốn được dự đoán là an toàn và người dùng sẽ thích hơn và không bị động bằng C, từ đó em có sự nhìn nhận về việc qua phiên thử với 2A202603815 đôi khi người dùng có thể muốn phó thác hơn việc tự làm, cũng như sợ bỏ lỡ, thà thừa còn hơn thiếu. Như thà đúng nhiều nhưng hay nhầm còn tốt hơn đúng nhiều nhưng hay bỏ sót.

## 5. Dữ liệu kiểm thử & Bài học

Nhóm đã ghi nhận ba phiên thử A/B/C. Thứ tự thực tế có thể khác lịch phân công; xem từng phiếu để biết thứ tự, hành vi và giới hạn dữ liệu.

### 5.1. Tóm tắt từng phiên test
| Phiên | Người điều phối | Tester | Dữ kiện quan sát nổi bật | Phiếu ghi |
|---|---|---|---|---|
| 1 | Hà Lê Duy | `2A202603739` | Chọn **Option C** vì ít thao tác, giao AI từ mức Trung bình trở lên nhưng nhấn mạnh benchmark độ tin cậy phải cao để không bỏ lỡ việc quan trọng nhất; ở **A** bỏ qua gọi AI ở `n3` nên thiếu hạn/link, ở **B** thấy thủ công và bấm `Để mai duyệt tiếp`. ([Video phiên thử](https://drive.google.com/file/d/1HPnFT6YrlM6ZV0-Cb5lsDBEnn7clqHg_/view?usp=sharing)) | [prototype-feedback-2A202603851.md](prototype-feedback-2A202603851.md) |
| 2 | Bùi Quang Hiếu | `2A202603370` | Video ghi thứ tự **B → A → C**: tester duyệt việc tiệm in khi còn thiếu địa chỉ ở B và dùng **Huỷ tất cả nhắc AI vừa đặt** ở C. Tester chọn **C** vì giảm thao tác, nhưng muốn đánh dấu rõ mục chưa chắc chắn để tự kiểm tra (phản hồi từ lượt thực hiện lại). | [prototype-feedback-2A202603639.md](prototype-feedback-2A202603639.md) |
| 3 | Nguyễn Thiên Bảo | `2A202603815` | Thứ tự **C → A → B**. Chọn **Option C** vì sợ quên và lười làm thủ công, chấp nhận bị nhắc thừa (*"thà nhầm còn hơn bỏ sót"*); ở **C** không mở `Vì sao?` lần nào và chọn `Đặt nhắc` cả mục workshop "chưa chắc đi", trong khi ở **B** cầm điện thoại đối chiếu giờ và duyệt – huỷ duyệt – duyệt lại mục độ tin cậy Trung bình rồi bấm `Để mai duyệt tiếp`; ở **A** không nhận ra AI nằm trong `Biến thành việc` (hỏi *"cái AI ở đâu ấy nhờ"*); coi thiếu địa chỉ tiệm in là *"search tí là ra"* *(ghi nhận theo lời kể lại của tester, không có bản ghi âm từng chữ)*. | [prototype-feedback-2A202603861.md](prototype-feedback-2A202603861.md) |

### 5.2. Bảng tổng hợp 3 phiên
Xem [group-feedback-synthesis.md](group-feedback-synthesis.md).

### 5.3. Next Change
Nhóm tiếp tục với **C — AI tự đặt nhắc, người giám sát**. Thay đổi duy nhất cho vòng sau: hiển thị **lý do cần kiểm tra** ngay dưới giờ nhắc trong danh sách “AI đã làm gì” khi hạn do AI suy ra hoặc thông tin còn thiếu. Ví dụ: “Cần kiểm tra hạn: AI suy ra từ ‘tối mai’”. Giữ nguyên quy tắc tự đặt nhắc và các nút sửa/huỷ. Hai tester không mở “Vì sao?” ở C, còn tester của Hiếu muốn mục chưa chắc chắn được đánh dấu rõ.

### 5.4. Still Unproven
Chưa biết cảnh báo mới có giúp người dùng phát hiện và sửa giờ nhắc sai trước khi quá muộn, hay họ có còn chấp nhận nhắc thừa sau nhiều ngày. Ba phiên trên prototype cũng chưa đủ để kết luận điểm nghẽn chính là nhớ đúng lúc hay gom đủ thông tin.

## 6. AI Support Log

**Hiếu** dùng trợ lý AI trong OpenCode để soạn kịch bản và phiếu thử, rà video, tổng hợp ba phiên và cập nhật giao diện C. Hiếu trực tiếp điều phối, cung cấp transcript lượt thử lại và xác nhận tester chọn C; nhóm thống nhất hướng C. Bản nộp tách lời dẫn demo khỏi dữ liệu phỏng vấn và không suy ra kết quả kiểm thử cho giao diện mới.

**Duy** dùng Antigravity để hỗ trợ dựng và tinh chỉnh giao diện micro-prototype A/B/C, gom khung câu hỏi trước phiên thử, bóc lại thao tác cùng lời nói từ video phiên 1 (`2A202603739`) và rà soát các mục còn thiếu trên repo. Duy trực tiếp kiểm tra toàn bộ luồng A/B/C trên GitHub Pages, điều phối buổi thử, đối chiếu kỹ mọi đầu ra của AI với thực tế (kiểm tra lại thứ tự phỏng vấn, bổ sung lo ngại của tester về việc bỏ sót việc quan trọng ở C) và tự duyệt từng thay đổi trên các tệp trước khi đưa lên repo.

**Bảo** dùng Claude Code để soạn nháp Chặng 1–3 (giả thuyết, 3 option, Decision Table, dữ liệu mẫu) và dựng bản đầu logic 3 màn hình cùng `prototype-link.md` để bàn giao cho Duy hoàn thiện giao diện trên GitHub Pages. Bảo tự chọn phạm vi từng chặng, cung cấp dữ liệu mẫu từ phiếu ngày 17, đối chiếu trích dẫn với Interview Record ngày 17, giữ Insight Summary ở mức "tạm thời", và tách rõ phần dựng lại hoàn chỉnh của prototype thuộc về Duy.
