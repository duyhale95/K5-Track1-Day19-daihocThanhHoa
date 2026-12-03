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
- **Option phụ trách:** Dựng trọn bộ micro-prototype HTML/CSS/JS cho cả 3 phương án **A, B, C** ([prototype/](prototype/)) và tài liệu điều phối [prototype-link.md](prototype-link.md) (luân phiên `?order=`, ghi chú ẩn `?facilitator=1`, bật GitHub Pages).
- **Đóng góp vào Human–AI Decision Table:** Hiện thực hóa 4 trụ cột Expectation / Agency / Evidence / Control & Recovery trên giao diện cho cả 3 phương án (nhãn `AI đoán`, trích dẫn `Dựa vào` / `Nguồn` / `Vì sao?` có highlight, cảnh báo thiếu địa chỉ, các đường `Sửa` / `Xoá` / `Hoàn tác` / `Huỷ nhắc` / `Tạm dừng AI`), đồng thời đóng góp dữ kiện ngày 17 từ `2A202603851-notes.md` (*"tối mai gửi mail thầy bản nháp"*).
- **Hỗ trợ đồng đội:** Thiết kế và hoàn thiện hệ thống UI di động dùng chung cho 3 option, chuẩn bị sẵn 3 link luân phiên (`ABC`, `BCA`, `CAB`) và thực hiện phỏng vấn – quay video phiên 1 với Tester `2A202603739`.

### Bùi Quang Hiếu (`2A202603639`)
- **Option phụ trách:** ………
- **Đóng góp vào Human–AI Decision Table:** ………
- **Hỗ trợ đồng đội:** ………

### Nguyễn Thiên Bảo (`2A202603861`)
- **Option phụ trách:** ………
- **Đóng góp vào Human–AI Decision Table:** ………
- **Hỗ trợ đồng đội:** ………

## 5. Dữ liệu kiểm thử & Bài học

*(Điền sau Chặng 5–6.)*

### 5.1. Tóm tắt từng phiên test
| Phiên | Người điều phối | Tester | Dữ kiện quan sát nổi bật | Phiếu ghi |
|---|---|---|---|---|
| 1 | Hà Lê Duy | `2A202603739` | Chọn **Option C** vì ít thao tác, giao AI từ mức Trung bình trở lên nhưng nhấn mạnh benchmark độ tin cậy phải cao để không bỏ lỡ việc quan trọng nhất; ở **A** bỏ qua gọi AI ở `n3` nên thiếu hạn/link, ở **B** thấy thủ công và bấm `Để mai duyệt tiếp`. ([Video phiên thử](https://drive.google.com/file/d/1HPnFT6YrlM6ZV0-Cb5lsDBEnn7clqHg_/view?usp=sharing)) | [prototype-feedback-2A202603851.md](prototype-feedback-2A202603851.md) |
| 2 | Bùi Quang Hiếu | ……… | ……… | [prototype-feedback-2A202603639.md](prototype-feedback-2A202603639.md) |
| 3 | Nguyễn Thiên Bảo | `2A202603815` | ……… | [prototype-feedback-2A202603861.md](prototype-feedback-2A202603861.md) |

### 5.2. Bảng tổng hợp 3 phiên
Xem [group-feedback-synthesis.md](group-feedback-synthesis.md).

### 5.3. Next Change
………

### 5.4. Still Unproven
………

## 6. AI Support Log

*(Điền sau.)* Xem [ai-support-log.md](ai-support-log.md).
