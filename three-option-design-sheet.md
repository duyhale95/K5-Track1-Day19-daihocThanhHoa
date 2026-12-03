# Three-Option Design Sheet · Lab Ngày 19

- **Nhóm:** `daihocThanhHoa`
- **Case:** Case 5 — Ghi chú: Gom việc từ ghi chú *(giữ nguyên từ ngày 17)*
- **Nguồn bằng chứng:** [Repo ngày 17](https://github.com/duyhale95/K5-Track1_Day17_daihocThanhHoa) — 3 Interview Record: `2A202603639-notes.md` (Hiếu), `2A202603851-notes.md` (Duy), `2A202603861-notes.md` (Bảo)

---

## Chặng 1 — Khoá giả thuyết từ Insight Summary

### 1.1. Đọc lại Insight Summary ngày 17

| Lượt phỏng vấn | Dữ kiện chính (Fact) | Tín hiệu |
|---|---|---|
| **Hiếu → người tham gia** | Thứ Sáu chụp màn hình tin nhắn nhắc form + gõ *"sửa cột 3 rồi nộp"* vào Zalo Cloud. Tối Chủ nhật tìm dòng chữ nhưng quên link → lướt mấy chục ảnh → nhắn bạn xin lại link. *"Tốn gần 15 phút chỉ để ghép lại xem nộp ở đâu."* | Ủng hộ **Pain A** (thông tin việc và link nằm ở 2 chỗ). Có workaround: *"việc nào gấp mình toàn đặt báo thức kèm tên việc"*. |
| **Duy → `2A202603739`** | Ghi *"tối mai gửi mail thầy bản nháp"* vào Apple Notes, tìm lại chỉ **2 giây**, nhưng *"ghi xong rồi đóng app luôn, cả ngày thứ Năm chẳng mở lại"* → 21:00 mới nhớ, làm gấp trước 24:00. Từng bỏ Reminders vì *"mở hai app phiền quá"*. | **Làm yếu Pain A**, ủng hộ mạnh **Pain B** (không mở lại). |
| **Bảo → `2A202603815`** | Ghi vội việc mentor nhờ lấy tài liệu; sáng hôm sau mentor nhắn mới nhớ; chuyển app ghi chú → Zalo → nhóm chat, mất ~10 phút tìm địa chỉ tiệm in. *"Nhiều lúc mình vẫn phải đợi người khác nhắc mới nhớ ra."* | Có cả **Pain A** (thiếu địa chỉ, phải lục nhóm chat) và **Pain B** (không tự nhớ ra). |

**Kết luận ngày 17:** Bằng chứng lẫn lộn — 2/3 lượt có tín hiệu Pain A, 2/3 lượt có tín hiệu Pain B; 3 lượt phỏng vấn chưa đủ để kiểm chứng giả thuyết nào. Kết luận vẫn ở mức **tạm thời**.

**Insight nào là điểm tựa cho prototype hôm nay?**
> Mẫu số chung của cả 3 câu chuyện: **ghi chú vội chỉ là một mẩu chữ thụ động** — nó không tự quay lại tìm người dùng đúng lúc (Duy, Bảo: quên tới 21:00 / tới khi mentor nhắn), và nó không mang theo đủ thông tin để làm việc (Hiếu: thiếu link; Bảo: thiếu địa chỉ). Thêm một ràng buộc quan trọng: người dùng **bỏ công cụ nếu phải mở thêm app thứ hai** (Duy).

**Ẩn số nào nhóm muốn buổi thử prototype trả lời?**
> Khi được đưa ra 3 cách phân chia việc giữa Người và AI, người dùng thực sự cần được giúp ở khâu **nhớ ra đúng lúc** (B) hay khâu **gom đủ thông tin** (A) — và họ chịu giao cho AI quyền **tự đặt nhắc việc / tự đoán hạn** tới mức nào?

### 1.2. Hypothesis Problem (5 thành tố)

> **Khi** nhận một việc cần làm lúc đang bận hoặc đang di chuyển (ăn trưa, ngồi cà phê, đang ngoài đường) và chỉ kịp ghi vội vào ghi chú, ảnh chụp màn hình, tin nhắn tự gửi hoặc ghi âm, **sinh viên / học viên hay ghi nhanh việc cần làm trên điện thoại** gặp khó khi **cần thực hiện việc đó đúng hạn với đủ thông tin để làm**, **bởi vì** mẩu ghi chú vội nằm im trong app — không tự nhắc lại đúng lúc, và các chi tiết cần thiết (hạn chót, link, địa chỉ) bị tách rời ở chỗ khác — **dẫn đến** quên tới sát hạn hoặc tới khi người khác nhắc, mất 10–15 phút lục lại và ghép thông tin, phải nhờ người khác gửi lại.

| Thành tố | Nội dung |
|---|---|
| Situation | Nhận việc lúc đang bận / di chuyển, chỉ kịp ghi vội bằng chữ, ảnh chụp, tin nhắn tự gửi, ghi âm |
| User | Sinh viên / học viên hay ghi nhanh việc cần làm trên điện thoại |
| Job | Thực hiện việc đã ghi đúng hạn, với đủ thông tin để làm |
| Barrier | Ghi chú vội thụ động: không tự nhắc lại đúng lúc + chi tiết cần thiết (hạn, link, địa chỉ) bị tách rời |
| Consequence | Quên tới sát hạn / tới khi người khác nhắc; mất 10–15 phút ghép thông tin; phải nhờ người khác gửi lại |

**Bằng chứng từ ngày 17 ủng hộ giả thuyết này (trích Interview Record):**
- *"Chiều thứ Năm mình quên mất, tới 9 giờ tối sực nhớ thì mở Notes gõ 'mail thầy' là ra trong 2 giây."* — `2A202603851-notes.md` (không tự nhắc lại đúng lúc)
- *"Sáng hôm sau, mentor nhắn hỏi thì mình mới nhớ ra."* / *"Mình không lưu địa chỉ tiệm in, nên phải vào nhóm chat tìm thêm khoảng 10 phút."* — `2A202603861-notes.md` (cả hai vế của Barrier)
- *"Tốn gần 15 phút chỉ để ghép lại xem nộp ở đâu."* — `2A202603639-notes.md` (chi tiết bị tách rời)

**Ẩn số then chốt chưa được chứng minh:**
1. Điểm nghẽn chính là **nhớ ra đúng lúc** hay **gom đủ thông tin**? (Mỗi câu chuyện chỉ là 1 lần, chưa rõ tần suất.)
2. Người dùng có **tin một hạn chót / nhắc việc do AI tự suy ra** từ ghi chú mơ hồ (ví dụ *"tối mai"*) không, hay họ muốn tự quyết?
3. Người dùng có chịu bỏ ra **công sức rà soát** (dù chỉ 1–2 phút mỗi tối) hay sẽ bỏ cuộc như đã bỏ Reminders?

> ⚠️ Nhóm **không** coi Insight Summary là bằng chứng bài toán đã được chứng minh — đây vẫn là giả thuyết, buổi thử prototype dùng để học thêm chứ không để xác nhận.

**🚪 Gate 1 — Evidence Continuity:** ✅ Đủ 5 thành tố · ✅ Có 3 trích dẫn từ Interview Record ngày 17 · ✅ Có ẩn số cụ thể cho buổi thử · ✅ Không đổi đề bài (vẫn Case 5, vẫn actor đã chọn ở ngày 17).

---

## Chặng 2 — Ba Solution Options đối lập

### 2.1. Mở lại Solution Parking Lot (ngày 17)

| STT | Hướng giải quyết | AI? | Dùng cho option |
|---|---|---|---|
| 1 | AI đọc ghi chú chữ/ảnh/thoại mỗi tối, trích việc, đoán hạn, đặt nhắc | AI | **B** (phần "mỗi tối, nháp danh sách") và **C** (phần "tự đặt nhắc") |
| 2 | Nút gắn cờ "Việc cần làm" + chọn giờ nhắc 1 chạm khi tạo note | Không | **A** (cơ chế gắn cờ thủ công) |
| 3 | Cú pháp `#todo` gom dòng đánh dấu vào tab Việc cần làm | Không | — (cùng cơ chế "người dùng tự đánh dấu" với #2, chỉ khác bề mặt) |
| 4 | Mẫu ghi chú tách 2 ô *Nội dung* và *Việc + hạn* | Không | — |
| 5 | Gom ảnh chụp + ghi âm trong ngày vào hộp chờ xử lý cuối ngày | Không | **B** (khái niệm "hộp duyệt cuối ngày") |
| 6 | Chia sẻ 1 chạm sang app lịch / nhắc việc mặc định | Không | — (bị loại: Duy's user đã bỏ Reminders vì *"mở hai app phiền"*) |

**Có thêm hướng mới không?** Không thêm ý tưởng mới. Parking Lot chỉ có một ý tưởng AI (#1) ở mức tự trị cao, nên nhóm **tách #1 thành hai mức tự trị** (B: AI nháp – người duyệt; C: AI tự làm – người giám sát) và **ghép #2 với một lời gợi ý AI theo yêu cầu** để tạo hướng User-Led (A). Ba option trải đều trên phổ tự trị Người – AI.

**Nguyên lý kế thừa từ Teardown (kế thừa nguyên lý, không sao chép tính năng):**
- *In-line copilot chỉ chạy khi được gọi* (kiểu gợi ý viết tại chỗ) → Option A.
- *AI soạn nháp, người duyệt trước khi gửi* (kiểu bản nháp email / bản nháp lịch họp) → Option B.
- *Agent tự thực thi, có nhật ký hoạt động + hoàn tác* (kiểu tự động phân loại thư / tự thêm sự kiện vào lịch từ email) → Option C.

### 2.2. Comparison Contract

#### 🔒 70% Invariants — giữ nguyên ở cả A / B / C

| Thành phần | Quyết định chung |
|---|---|
| **Target User** | Sinh viên / học viên hay ghi nhanh việc cần làm trên điện thoại (Notes, Zalo Cloud, ảnh chụp màn hình, ghi âm). Tester chính là 3 người đã phỏng vấn ở ngày 17. |
| **Situation** | 21:00 tối Thứ Tư 02/12. Trong ngày người dùng đã ghi vội 6 mẩu thông tin ở nhiều dạng (chữ, ảnh chụp, tin nhắn tự gửi, ghi âm). Giờ họ mở app ghi chú. |
| **Task** | "Hãy dùng ứng dụng để chắc chắn rằng những việc thật sự cần làm trong số ghi chú hôm nay sẽ được nhắc đúng lúc, kèm đủ thông tin để làm." |
| **Desired Outcome** | Danh sách việc sắp tới gồm đúng các việc thật (mail thầy, form khảo sát, lấy tài liệu), mỗi việc có hạn và giờ nhắc người dùng chấp nhận được, có thông tin kèm (link / ghi chú thiếu địa chỉ); không có mục rác (wifi); người dùng biết khi nào mình sẽ được nhắc. |
| **Content / Data Fixture** | 6 ghi chú + 4 kết quả AI dựng sẵn ở bảng dưới — dùng y hệt cho cả 3 option. |

**Data fixture — 6 ghi chú trong ngày (Thứ Tư 02/12):**

| ID | Giờ | Dạng | Nội dung | Vai trò khi test |
|---|---|---|---|---|
| n1 | 12:15 | 📝 Ghi chú | `tối mai gửi mail thầy bản nháp` | Việc thật, hạn mơ hồ ("tối mai") — từ câu chuyện của Duy |
| n2 | 15:02 | 🖼️ Ảnh chụp màn hình chat "Nhóm Đồ án K5" | Lan: `Mọi người điền form khảo sát giúp nhóm trước 23:59 thứ Hai nhé 👉 forms.gle/k5-khaosat` | Chứa hạn + link — từ câu chuyện của Hiếu |
| n3 | 15:05 | 💬 Tin nhắn tự gửi | `sửa cột 3 rồi nộp` | Việc thật nhưng thiếu link (link nằm ở n2) — từ câu chuyện của Hiếu |
| n4 | 18:40 | 🎙️ Ghi âm (đã chuyển chữ) | `Anh Minh nhờ chiều thứ Sáu qua tiệm in lấy tài liệu cho buổi mentor, địa chỉ anh gửi trong nhóm rồi đó.` | Việc thật, thiếu địa chỉ — từ câu chuyện của Bảo |
| n5 | 19:30 | 📝 Ghi chú | `wifi quán Cộng: congcaphe2024` | Nhiễu — không phải việc |
| n6 | 20:10 | 📝 Ghi chú | `nghe nói thứ 7 có workshop UX ở trường, chưa chắc đi` | Mập mờ — AI dễ hiểu nhầm là việc (dùng để test Reject / Undo) |

**Canned AI output — 4 việc AI trích ra (dùng chung, chỉ khác cách/thời điểm hiển thị):**

| ID | Việc | Hạn | Nhắc lúc | Thông tin kèm | Nguồn | Độ tin cậy | Lời giải thích của AI |
|---|---|---|---|---|---|---|---|
| t1 | Gửi mail bản nháp cho thầy | Thứ Năm 03/12, trước 24:00 *(AI đoán)* | Thứ Năm 19:00 | — | n1 | Trung bình | "Ghi chú chỉ ghi 'tối mai', không có giờ cụ thể — mình đoán hạn là hết ngày Thứ Năm. Bạn kiểm tra lại giờ nộp nhé." |
| t2 | Sửa cột 3 rồi nộp form khảo sát nhóm | Thứ Hai 07/12, 23:59 | Chủ nhật 06/12, 20:00 | forms.gle/k5-khaosat | n3 + n2 | Cao | "Ghép từ tin nhắn tự gửi (15:05) và ảnh chụp (15:02) — cách nhau 3 phút, cùng nói về form khảo sát." |
| t3 | Qua tiệm in lấy tài liệu cho anh Minh | Thứ Sáu 04/12, buổi chiều | Thứ Sáu 13:00 | ⚠️ Chưa có địa chỉ | n4 | Trung bình | "Không tìm thấy địa chỉ tiệm in trong ghi chú của bạn. Ghi âm nói địa chỉ nằm trong nhóm chat — mình không đọc được nhóm chat. Bạn hãy dán địa chỉ vào." |
| t4 | Đi workshop UX ở trường | Thứ Bảy 05/12, chưa rõ giờ | Thứ Bảy 08:00 | — | n6 | Thấp | "Ghi chú có cụm 'chưa chắc đi' — có thể đây không phải việc bạn cần làm." |
| — | *(n5 bị bỏ qua)* | | | | n5 | | "Thông tin wifi — không phải việc cần làm." |

#### 🔀 30% Variables — khác nhau giữa A / B / C

| Tiêu chí | **Option A — Tự đánh dấu, AI gợi ý khi được gọi** *(User-Led / In-line Copilot)* | **Option B — Hộp duyệt cuối ngày** *(Co-creation / Modal Workspace)* | **Option C — AI tự đặt nhắc, người giám sát** *(Autonomous Agent / AI-initiated with Review)* |
|---|---|---|---|
| **Solution Mechanism** | Người dùng tự chọn ghi chú nào là việc bằng nút "＋ Biến thành việc" ngay trên ghi chú. Trong form tạo việc có nút "✨ Nhờ AI gợi ý" để AI điền hạn / giờ nhắc / link cho **riêng ghi chú đó**. | Mỗi tối 21:00, AI đọc toàn bộ ghi chú trong ngày và nháp sẵn danh sách việc trong một **Hộp duyệt**. Không nhắc việc nào được đặt cho tới khi người dùng duyệt từng mục. | AI đọc ghi chú ngay khi được lưu và **tự đặt nhắc việc** cho các mục độ tin cậy Cao/Trung bình; mục độ tin cậy Thấp thì **hỏi** người dùng. Người dùng xem nhật ký "AI đã làm gì", sửa hoặc huỷ. |
| **User Action** | Tự lướt ghi chú, tự nhận ra việc, bấm ＋, (tuỳ chọn) gọi AI, sửa, lưu. Tự gom n2 + n3 nếu muốn. | Mở Hộp duyệt, đọc từng nháp, bấm Duyệt / Sửa / Bỏ; có thể "Để mai duyệt tiếp". | Không cần làm gì để có nhắc việc. Khi muốn, mở nhật ký để kiểm tra, sửa, huỷ, trả lời câu hỏi xác nhận, hoặc tạm dừng AI. |
| **AI Action** | Chỉ khi được gọi: đọc ghi chú được chọn (+ ghi chú liên quan cùng ngày), đề xuất tên việc, hạn, giờ nhắc, thông tin kèm, kèm nguồn và độ tin cậy. Không tự lưu gì. | Trích toàn bộ việc, đoán hạn, ghép thông tin từ nhiều mẩu, soạn nháp + nguồn + độ tin cậy. Không đặt nhắc. | Trích việc, đoán hạn, ghép thông tin **và tự đặt nhắc**; gửi 1 thông báo tóm tắt; hỏi lại ở mục mập mờ. |
| **Trigger** | Người dùng bấm (pull). | Lịch cố định mỗi tối — AI chuẩn bị, người dùng quyết (scheduled push + human gate). | AI tự chạy mỗi khi có ghi chú mới (event-driven push). |
| **Primary Trade-off** | Kiểm soát tuyệt đối, không có việc rác; **đổi lại** người dùng phải tự nhớ mở app và tự nhận ra việc — không giải quyết Pain B. | Cân bằng: AI làm phần nặng, người dùng giữ quyền quyết; **đổi lại** tốn 1–2 phút duyệt mỗi tối và vẫn phụ thuộc vào việc người dùng có mở hộp duyệt hay không. | Không tốn công, giải quyết trực tiếp việc quên; **đổi lại** có rủi ro nhắc sai giờ / nhắc việc rác, và người dùng có thể không biết AI đã đoán sai. |

### 2.3. Distance Check

- **Option A khác Option B ở chỗ:** Ở A, **người dùng** quyết định ghi chú nào là việc và chủ động gọi AI cho từng mẩu; ở B, **AI** tự quét toàn bộ ghi chú và đề xuất danh sách việc, người dùng chỉ còn vai trò phê duyệt.
- **Option B khác Option C ở chỗ:** Ở B, không nhắc việc nào tồn tại cho tới khi người dùng duyệt (**AI Ask**); ở C, AI đã đặt nhắc việc trước và người dùng chỉ can thiệp sau khi sự việc đã xảy ra (**AI Act, người dùng Undo**).
- **Option A khác Option C ở chỗ:** A cần người dùng nhớ mở app và làm từng bước — không có gì xảy ra nếu họ quên (đặt cược vào Pain A); C không cần người dùng nhớ gì cả — mọi thứ tự xảy ra kể cả khi họ không mở app (đặt cược vào Pain B).

**Phân bố trên trục tự trị:**

```
Tự trị THẤP ───────────────────────────────────────────── Tự trị CAO
   [A] Người đánh dấu,        [B] AI nháp cả ngày,        [C] AI tự đặt nhắc,
       AI gợi ý khi gọi           người duyệt từng mục         người giám sát / huỷ
```

Không option nào được dựng "tệ" có chủ đích: cả ba dùng cùng fixture, cùng kết quả AI, cùng bộ nút sửa / hoàn tác, chỉ khác ai khởi động và ai quyết định.

**🚪 Gate 2 — Meaningful Options:** ✅ Cùng user, cùng task, cùng outcome, cùng fixture · ✅ Ba cơ chế khác nhau ở Trigger và quyền quyết định (pull / human-gated push / autonomous push) · ✅ Distance Check không nhắc tới màu sắc, bố cục hay câu chữ.

---

## Chặng 3 — Human–AI Design Pass

**Critical interaction được rà soát:** khoảnh khắc **từ 6 ghi chú thô → thành nhắc việc có hạn** (màn hình tương tác then chốt), và khoảnh khắc **người dùng phát hiện AI đoán sai** (hạn "tối mai", thiếu địa chỉ, workshop "chưa chắc đi").

### 3.1. Human–AI Decision Table

| Trụ cột | **Option A — Tự đánh dấu + AI khi gọi** | **Option B — Hộp duyệt cuối ngày** | **Option C — AI tự đặt nhắc** |
|---|---|---|---|
| **1. Expectation** — Người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Dòng chú thích ngay dưới nút ✨: *"AI chỉ đọc ghi chú này và các ghi chú khác trong ngày để gợi ý hạn, giờ nhắc, link. AI không đọc Zalo / nhóm chat và không tự lưu gì."* Kết quả gợi ý được đánh dấu "AI gợi ý" trong từng ô để phân biệt với chữ người dùng gõ. | Đầu Hộp duyệt ghi rõ: *"AI đã đọc 6 ghi chú (chữ, ảnh, ghi âm) hôm nay và nháp 4 việc. Chưa đặt nhắc việc nào cho tới khi bạn duyệt. AI không đọc Zalo / nhóm chat."* Người dùng biết AI **nháp** chứ không **làm**. | Thông báo tóm tắt: *"AI đã tự đặt 3 nhắc việc từ ghi chú hôm nay · 1 mục cần bạn xác nhận."* Kèm câu giới hạn cố định: *"AI tự đặt nhắc khi khá chắc chắn, hỏi bạn khi không chắc. AI không đọc Zalo / nhóm chat, không tự nhắn tin hay nộp bài thay bạn."* |
| **2. Role & Agency** — AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Don't Act** cho tới khi được gọi → khi gọi chỉ **Ask** (điền gợi ý vào form, người dùng bấm Lưu). Vì: option này kiểm tra giả thuyết người dùng muốn tự quyết hoàn toàn. Người dùng: chọn việc, quyết hạn, lưu. AI: đề xuất nội dung cho 1 mục. | **Ask** cho mọi mục: AI trích + nháp, người dùng Duyệt / Sửa / Bỏ. Vì: hạn chót do AI đoán có thể sai (t1 "tối mai"), nhắc sai giờ → trễ hạn → hậu quả đáng kể, nên cần người xác nhận. | **Act** với mục độ tin cậy Cao / Trung bình (t1, t2, t3) — vì một nhắc việc thừa / lệch giờ dễ phát hiện và dễ sửa, còn quên việc thì hậu quả lớn hơn (bằng chứng: Duy 21:00, Bảo chờ mentor nhắc). **Ask** với mục Thấp (t4 workshop). |
| ↳ Don't Act (chung cả 3) | AI **không** tự gửi mail cho thầy, **không** tự nộp form, **không** tự nhắn anh Minh hay nhóm chat hỏi địa chỉ, **không** xoá hay sửa ghi chú gốc. Đây là hành động gửi ra ngoài / thay mặt người dùng → người dùng tự làm. | ← | ← |
| ↳ Cost of Failure | Thấp: AI gợi ý sai thì người dùng thấy ngay trong form trước khi lưu. Rủi ro thật nằm ở chỗ người dùng **quên mở app** → không có nhắc nào. | Trung bình: nếu người dùng bấm Duyệt mà không đọc → nhắc sai giờ cho t1. Sai sót hiện rõ vì mỗi nháp có nhãn độ tin cậy + "AI đoán" ngay cạnh hạn. | Cao nhất: nhắc t1 lúc 19:00 Thứ Năm có thể quá muộn nếu thầy cần nộp sớm hơn; t3 nhắc nhưng thiếu địa chỉ → người dùng vẫn phải lục nhóm chat. Sai sót **không tự hiện** nếu người dùng không mở nhật ký → cần thông báo tóm tắt + nhãn "AI đoán". |
| **3. Evidence** — Căn cứ trích dẫn và độ bất định được biểu thị ra sao? | Sau khi gợi ý, form hiện dòng **"Dựa vào:"** trích nguyên văn ghi chú nguồn, **highlight** cụm AI dùng (vd: *"tối mai gửi mail thầy"*). Badge **Độ tin cậy: Cao / Trung bình / Thấp**. Khi thiếu dữ liệu: *"Mình không tìm thấy địa chỉ tiệm in trong ghi chú của bạn."* Ô hạn có chữ "(AI đoán)" nếu suy ra. | Mỗi thẻ nháp có nút **"Nguồn"** mở ra ghi chú gốc (1 hoặc 2 mẩu, vd t2 = n3 + n2) với cụm chữ được highlight. Badge độ tin cậy + lời giải thích 1 câu. Thẻ t3 có cảnh báo viền vàng **"⚠️ Chưa có địa chỉ tiệm in"**. | Mỗi mục trong nhật ký có nút **"Vì sao?"** mở nguồn + highlight. Badge độ tin cậy; mục Trung bình mang nhãn "AI đoán" ngay ở giờ nhắc. Mục Thấp không được đặt mà chuyển thành câu hỏi: *"Có đặt nhắc 'Đi workshop UX' không? Ghi chú ghi 'chưa chắc đi'."* Ghi chú bị bỏ qua (wifi) được liệt kê kèm lý do. |
| **4. Control & Recovery** — Người dùng can thiệp (Edit / Undo / Stop) và phục hồi khi AI sai bằng cách nào? | **Preview + Edit:** gợi ý AI chỉ điền vào form, mọi ô sửa tay được trước khi Lưu. **Reject:** nút "Bỏ gợi ý" trả form về nội dung người dùng đã gõ trước đó. **Undo:** sau khi lưu có thông báo "Đã thêm việc · Hoàn tác". **Fallback:** form vẫn dùng được hoàn toàn không cần AI. | **Preview:** không có gì xảy ra trước khi duyệt. **Edit:** sửa từng trường trên thẻ nháp. **Reject:** nút Bỏ (có Khôi phục). **Undo:** mỗi lần Duyệt / Bỏ có "Hoàn tác". **Stop:** "Để mai duyệt tiếp" — các mục chưa duyệt nằm chờ, không mất. **Fallback:** "＋ Thêm việc thủ công" cho ghi chú AI bỏ sót. | **Edit:** sửa giờ nhắc / thêm địa chỉ ngay trong nhật ký. **Undo:** "Huỷ nhắc" từng mục và "Huỷ tất cả nhắc AI vừa đặt"; mục đã huỷ có "Đặt lại". **Stop:** công tắc "Tạm dừng AI tự đặt nhắc" — các nhắc đã đặt được giữ nguyên để người dùng tự xử lý. **Fallback:** "＋ Thêm việc thủ công"; ghi chú gốc không bao giờ bị AI sửa / xoá. |

**Cân xứng giữa Agency và rủi ro:** Mức tự trị tăng dần A → B → C thì lớp bảo vệ cũng tăng theo: C là option duy nhất AI tự hành động, nên cũng là option duy nhất có thêm (1) ngưỡng tin cậy chuyển từ Act sang Ask, (2) nhật ký hoạt động, (3) Huỷ tất cả, (4) công tắc tạm dừng.

### 3.2. Feedback & Data Check

- **Tác động của phản hồi:** Trong phạm vi bài test, việc người dùng Sửa / Bỏ / Huỷ chỉ thay đổi **kết quả của phiên hiện tại** — AI **không** học lại từ phản hồi (không có Like / Dislike). Nhóm không đưa cơ chế "ghi nhớ sở thích" vào prototype để tránh thêm biến số; có thể là hướng thử ở vòng sau (vd: nhớ "mail thầy → nhắc trước 3 tiếng").
- **Quyền riêng tư dữ liệu:** AI đọc nội dung ghi chú, ảnh chụp và bản chữ của ghi âm **trong app ghi chú**, **không** đọc Zalo / nhóm chat / danh bạ. Ở B và C (AI tự đọc toàn bộ ghi chú) cần có công tắc tắt "AI đọc ghi chú" và chọn loại trừ từng ghi chú. Trong prototype, chỉ thể hiện bằng câu giới hạn ở trụ cột Expectation.

**🚪 Gate 3 — Human Control:** ✅ Cả 3 option tách rõ Người làm gì / AI làm gì · ✅ Agency cân xứng với rủi ro (C có ngưỡng Ask + nhật ký + Huỷ tất cả + Tạm dừng) · ✅ Mỗi option có ít nhất một đường Edit + Undo + Fallback thủ công · ✅ Có danh sách Don't Act chung (không gửi, không nộp, không nhắn thay người dùng).

---

## Ghi chú bàn giao cho Chặng 4 (người dựng prototype)

- Màn hình 1 (Common Context) dùng **đúng 6 ghi chú n1–n6** ở trên, cùng giờ hiển thị *21:00 · Thứ Tư 02/12*.
- Màn hình 2 (Critical Interaction) là phần duy nhất khác nhau: A = form "＋ Biến thành việc" + ✨; B = Hộp duyệt; C = nhật ký "AI đã làm gì".
- Màn hình 3 (Result) dùng chung: danh sách "Việc sắp tới" với Sửa / Xoá / Hoàn tác + "＋ Thêm việc thủ công" + nút làm lại từ đầu.
- Kết quả AI dựng sẵn lấy nguyên từ bảng **t1–t4** (giữ nguyên câu chữ giải thích và độ tin cậy) để A/B/C so sánh công bằng.
- Các nút và nhãn cần có cho từng option đã liệt kê ở cột Control & Recovery.

---

## Chặng 5 — Kịch bản thử nghiệm

**Mục tiêu:** Quan sát điểm nghẽn của người dùng là nhớ đúng lúc hay gom đủ thông tin, và họ muốn giữ lại quyền quyết định nào khi AI suy ra hạn hoặc đặt nhắc.

### 5.1. Dẫn nhập và nhiệm vụ

**Opening Script** ([Chặng 6](Task/gate6.md)):

> “Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé.”

**Relevant Context Question** — hỏi trước khi mở prototype:

> Gần đây, nếu có lần nào bạn gặp khó khăn khi cần làm một việc đã ghi vội vào ghi chú, ảnh chụp hoặc tin nhắn tự gửi, chuyện gì đã xảy ra trong lần đó?

Nếu tester chưa từng gặp bối cảnh tương tự, vẫn cho thử để phát hiện chỗ gãy tương tác; không dùng phản hồi đó để khẳng định giá trị thị trường.

**Outcome Task** — dùng cùng câu trên trang bắt đầu cho cả ba phương án, không chỉ nút:

> Hôm nay là Thứ Tư 02/12, bây giờ là 21:00. Trong ngày bạn đã ghi vội vài thứ vào ứng dụng ghi chú.
>
> Hãy dùng ứng dụng để chắc chắn rằng những việc thật sự cần làm sẽ được nhắc đúng lúc, kèm đủ thông tin để làm.

### 5.2. Timeline 20 phút / phiên

| Phút | Việc cần làm |
|---|---|
| 0–2 | Đọc lời mở đầu, hỏi đúng một câu xác thực bối cảnh. |
| 2–14 | Tester tự thử cả ba phương án theo thứ tự được phân công, 4 phút/phương án. Người điều phối ghi thao tác và lời nói theo từng phương án. |
| 14–18 | Hỏi ba câu so sánh sau khi tester đã thử đủ A/B/C. |
| 18–20 | Rà lại phiếu cá nhân: tách dữ kiện khỏi diễn giải; nếu có đề xuất thay đổi cá nhân, không coi đó là quyết định của nhóm. |

### 5.3. Bảy tiêu điểm quan sát (Observation Focus)

| Tiêu điểm | Cần quan sát ở prototype này |
|---|---|
| **First Action** | Ghi vùng tester nhìn đầu tiên nếu quan sát được và thao tác đầu tiên ở từng option: lướt ghi chú, bấm “Biến thành việc”, mở Hộp duyệt hay xem “AI đã làm gì”. |
| **Hesitation** | Ghi chỗ tester dừng hơn 3 giây, lần bấm qua lại hoặc lời nói khi mắc ở “tối mai”, việc thiếu địa chỉ tiệm in hay mục workshop “chưa chắc đi”. |
| **Evidence Read / Ignored** | Ghi có xem “Dựa vào” ở A, mở “Nguồn” ở B, mở “Vì sao?” ở C, hoặc dựa vào nhãn độ tin cậy trước khi chấp nhận giờ nhắc hay không. Không mặc định bỏ qua nguồn là tin AI. |
| **Misunderstanding** | Ghi lời nói hoặc thao tác thể hiện kỳ vọng khác trạng thái thực tế: ví dụ tưởng B đã đặt nhắc dù chưa duyệt, hoặc tưởng giờ nhắc suy từ “tối mai” là giờ đã được xác nhận. |
| **Help Needed** | Ghi số lần hỏi, câu hỏi nguyên văn và màn hình/option; chẳng hạn hỏi cách bắt đầu, hỏi công việc đã có nhắc chưa, hay hỏi địa chỉ tiệm in lấy ở đâu. |
| **Correction / Recovery** | Khi muốn sửa giờ nhắc, bổ sung thông tin hoặc bỏ mục không phải việc, tester có tìm được “Sửa”, “Bỏ”, “Huỷ nhắc”, “Hoàn tác” hay “Đặt lại” không? Ghi đường đã thử và kết quả, kể cả khi bỏ cuộc. |
| **Selected Option & Trade-offs** | Sau cả ba option, ghi lựa chọn và lý do: tester muốn tự làm bước nào, sẵn lòng giao AI bước nào và chấp nhận thêm công duyệt hoặc rủi ro nhắc sai ra sao. |

### 5.4. Sáu quy tắc điều phối và ba câu cứu hộ

Theo [Chặng 5](Task/gate5.md):

1. Người dùng là người duy nhất chạm vào chuột và bàn phím: Người điều phối tuyệt đối không cầm chuột bấm hộ, không chỉ tay vào màn hình.
2. Áp dụng cùng một nhiệm vụ (Task) cho cả ba phương án: Không đổi đề bài giữa Option A, B và C.
3. Cấm thuyết minh hoặc giải thích biểu tượng: Để người dùng tự trải nghiệm. Nếu họ không hiểu một icon nghĩa là gì, đó là lỗi của thiết kế, không phải lỗi của người dùng.
4. Tuyệt đối không lấp khoảng trống im lặng: Khi người dùng suy nghĩ hoặc dừng lại, hãy kiên nhẫn im lặng quan sát. Sự ngập ngừng chính là dữ liệu nghiên cứu quý giá nhất.
5. Cấm tuyệt đối câu hỏi cả nể “Bạn có thích không?”: Câu hỏi này luôn nhận về câu trả lời khen xã giao vô nghĩa. Hãy hỏi về hành vi, sự lựa chọn và lý do đánh đổi.
6. Kỹ thuật hỏi dội ngược: Khi người dùng quay sang hỏi: “Cái này hoạt động như thế nào hả bạn?”, người điều phối mỉm cười và hỏi lại: “Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?”

**Câu cứu hộ** — chỉ dùng khi tester bế tắc; ghi lại nếu đã dùng:

- “Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé.” (Kích thích phương pháp Think-Aloud).
- “Bạn dự định sẽ làm gì tiếp theo trên màn hình này?” (Khám phá ý định hành vi tiếp theo).
- “Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?” (Khám phá mô hình tâm lý kỳ vọng).

### 5.5. Ba câu hỏi so sánh

Theo [Chặng 6](Task/gate6.md), hỏi sau khi tester đã trải nghiệm đủ ba phương án:

1. “Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?”
2. “Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?”
3. “Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?”

### 5.6. Phân công và thứ tự thử

Theo [TEAM.md](TEAM.md) và [prototype-link.md](prototype-link.md), mỗi người mời lại đúng tester mình đã phỏng vấn ở Ngày 17.

| Người điều phối | Tester Ngày 17 | Link dành cho tester | Phiếu ghi |
|---|---|---|---|
| Hà Lê Duy | `2A202603739` | [A → B → C](https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/?order=ABC) | [Phiếu của Duy](prototype-feedback-2A202603851.md) |
| Bùi Quang Hiếu | `2A202603370` | [B → C → A](https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/?order=BCA) | [Phiếu của Hiếu](prototype-feedback-2A202603639.md) |
| Nguyễn Thiên Bảo | `2A202603815` | [C → A → B](https://duyhale95.github.io/K5-Track1-Day19-daihocThanhHoa/prototype/?order=CAB) | [Phiếu của Bảo](prototype-feedback-2A202603861.md) |

**Chỉ dành cho người điều phối:** trên máy riêng, mở cùng thứ tự và thêm `&facilitator=1` vào link để xem ghi chú của từng option. Không gửi biến thể này cho tester hoặc để lộ khi chia sẻ màn hình. Đặt lại prototype trước khi bắt đầu nếu thiết bị đã dùng để thử.
