# Prototype Feedback Note · Lab Ngày 19

- **Họ tên người phỏng vấn:** Nguyễn Thiên Bảo (`2A202603861`)
- **Tester / Bối cảnh:** `2A202603815` — học viên ngoài nhóm, chính là người đã phỏng vấn ở Ngày 17 (câu chuyện: ghi vội việc mentor nhờ lấy tài liệu, sáng hôm sau mentor nhắn mới nhớ, mất ~10 phút lục nhóm chat tìm địa chỉ tiệm in).
- **Ngày thử / Thứ tự đã thử:** 03/12/2026 · **C → A → B** (link `?order=CAB`)

## 1. Tiêu điểm quan sát hành vi (Fact-First)

| Tiêu điểm | Ghi chép chi tiết hành vi thực tế |
|---|---|
| **First Action** — Tester nhìn và bấm vào đâu đầu tiên? | **C:** đọc qua danh sách nhắc AI đã đặt một lượt rồi xác nhận. **A:** nhìn danh sách ghi chú rồi bấm **"＋ Thêm việc thủ công"**, tự gõ một việc của mình (*"daily standup"*) và lưu trong khoảng 15 giây; không bấm "＋ Biến thành việc" trên ghi chú nào trước. **B:** mở ghi chú rồi bấm **"Mở hộp duyệt"** ngay. |
| **Hesitation** — Dừng ở đâu, bao lâu, có hiểu sai hoặc hỏi trợ giúp không? | **A:** hỏi người điều phối *"cái AI ở đâu ấy nhờ"* (1 lần hỏi trợ giúp); khoảng 5 giây sau tự nhận ra AI nằm trong nút "＋ Biến thành việc", bấm vào thì *"à"* khi thấy "✨ AI gợi ý". **B:** đọc khoảng 10 giây mỗi việc; với mục **độ tin cậy Trung bình** thì bấm Duyệt → Huỷ duyệt → Duyệt lại. **C:** không quan sát thấy do dự. |
| **Evidence Checking** — Có xem nguồn, cảnh báo hoặc độ tin cậy không? | **C:** **không bấm "Vì sao?" lần nào**; đọc qua một lượt rồi xác nhận hết. **B:** **cầm điện thoại kiểm tra thời gian** để đối chiếu xem AI đặt hạn / giờ nhắc có đúng không; có để ý nhãn độ tin cậy Trung bình (thể hiện qua thao tác duyệt – huỷ – duyệt lại). Không quan sát được việc mở nút "Nguồn". **A:** không quan sát được việc đọc mục "Dựa vào". Cảnh báo **thiếu địa chỉ tiệm in**: tester có đọc nhưng không xử lý, nói *"tới đó tính, địa chỉ search tí là ra"*. |
| **Control & Recovery** — Đã thử sửa, huỷ, hoàn tác hoặc lấy lại quyền kiểm soát bằng cách nào? | **B:** **chỉnh lại việc đầu tiên** (Gửi mail bản nháp cho thầy — mục có giờ AI đoán từ "tối mai"); dùng **Huỷ duyệt** rồi duyệt lại; thêm một việc thủ công; cuối cùng bấm **"Để mai duyệt tiếp"**. **A:** dùng "Thêm việc thủ công"; sau đó dùng gợi ý AI rồi lưu. **C:** không sửa, không huỷ nhắc, không tạm dừng AI; mục cần xác nhận (workshop, ghi chú ghi "chưa chắc đi") chọn **"Đặt nhắc"**. |
| **Selected Option** — Tester chọn A, B hay C sau khi thử đủ ba? | **Option C** |
| **Trade-offs** — Vì sao chọn; chấp nhận đánh đổi gì và muốn giao AI đến đâu? | Chọn C vì *không phải làm thủ công gì*: tester nói đôi khi sợ quên, và nhiều lúc cũng lười tự làm. Chấp nhận đánh đổi **bị nhắc thừa / nhắc nhầm** để **không bỏ sót**: *"thà nhầm còn hơn bỏ sót"*, muốn AI nhắc thừa hơn nhắc thiếu. Muốn giao cho AI việc trích việc và đặt nhắc; phần mình giữ lại là đọc qua và xác nhận. Về A: *thủ công, không thích*. Về B: *mình phải chủ động, thấy bình thường*. |
| **Counter-evidence** — Dữ kiện nào đi ngược kỳ vọng ban đầu của nhóm? | (1) Ở Chặng 3 nhóm đánh giá C có *cost of failure cao nhất* và cần người dùng kiểm tra "Vì sao?"; tester lại **không mở minh chứng lần nào** ở C và chủ động chấp nhận nhắc thừa — trong khi cùng tester đó ở B lại kiểm tra rất kỹ (đối chiếu giờ trên điện thoại). (2) Tester **không coi thiếu địa chỉ là vấn đề** (*"search tí là ra"*), trái với câu chuyện của chính tester ở Ngày 17 (mất ~10 phút lục nhóm chat tìm địa chỉ tiệm in) — làm yếu vế "gom đủ thông tin" (Pain A) ở tester này. (3) Mục workshop "chưa chắc đi" (độ tin cậy Thấp) vẫn được chọn **Đặt nhắc**. |

## 2. Ghi riêng theo phương án *(theo thứ tự đã thử)*

| Option | Thao tác đầu | Do dự / hiểu sai / hỏi trợ giúp | Kiểm tra nguồn | Sửa / hủy / hoàn tác và kết quả |
|---|---|---|---|---|
| **C** *(thử 1)* | Đọc qua danh sách nhắc AI đã đặt một lượt | Không quan sát thấy | Không bấm "Vì sao?" lần nào | Không sửa / huỷ; xác nhận hết; mục workshop chọn "Đặt nhắc" |
| **A** *(thử 2)* | Bấm "＋ Thêm việc thủ công", gõ *"daily standup"*, lưu (~15 giây) | Không biết "Biến thành việc" có AI; hỏi *"cái AI ở đâu ấy nhờ"*; ~5 giây sau tự tìm ra, *"à"* khi thấy "AI gợi ý" | Không quan sát được | Dùng gợi ý AI rồi lưu; không quan sát thấy dùng Hoàn tác |
| **B** *(thử 3)* | Bấm "Mở hộp duyệt" ngay | Đọc ~10 giây/việc; mục độ tin cậy Trung bình: Duyệt → Huỷ duyệt → Duyệt lại | Kiểm tra giờ trên điện thoại để xem AI đúng không; không quan sát được việc mở "Nguồn" | Chỉnh lại việc đầu tiên; duyệt hết; thêm việc thủ công; bấm "Để mai duyệt tiếp" |

**Câu nói của tester** *(ghi lại theo lời tester ngay trong / sau phiên, không phải bản ghi âm từng chữ)*:

> A — khi tìm AI: *"Cái AI ở đâu ấy nhờ?"*
>
> Về thiếu địa chỉ tiệm in: *"Tới đó tính, địa chỉ search tí là ra."*
>
> Khi chọn C: thích C nhất vì *không cần phải thủ công làm gì*, *đôi khi sợ quên làm*, *nhiều lúc cũng lười làm*.
>
> Về đánh đổi: *"Thà nhầm còn hơn bỏ sót"* — muốn AI nhắc thừa, nhắc nhầm còn hơn nhắc thiếu.
>
> Nhận xét chung: A *thủ công, không thích*; B *mình phải chủ động, thấy bình thường*; C *tự động hết nên thích*.

## 3. Bốn tầng ghi nhận sau phiên thử

1. **Observed** — Ở C tester đọc một lượt rồi xác nhận hết, không mở "Vì sao?", chọn "Đặt nhắc" cho mục workshop. Ở A tester bỏ qua "＋ Biến thành việc", vào "Thêm việc thủ công" trước, rồi hỏi *"cái AI ở đâu ấy nhờ"*, ~5 giây sau mới tìm ra. Ở B tester mở hộp duyệt ngay, đọc ~10 giây/việc, chỉnh việc đầu tiên, kiểm tra giờ trên điện thoại, duyệt – huỷ duyệt – duyệt lại ở mục độ tin cậy Trung bình, rồi bấm "Để mai duyệt tiếp". Tester chọn C, lý do: sợ quên, lười làm thủ công, *"thà nhầm còn hơn bỏ sót"*. Tester đọc cảnh báo thiếu địa chỉ nhưng nói *"search tí là ra"*.
2. **Interpreted** — Với tester này, điểm nghẽn chính nghiêng về **nhớ ra đúng lúc** (Pain B) hơn là **gom đủ thông tin** (Pain A): họ chấp nhận nhắc thừa để không quên và không coi thiếu địa chỉ là rào cản. Mức kiểm tra phụ thuộc vào việc **ai chịu trách nhiệm cuối**: ở B, khi phải tự bấm Duyệt, tester đối chiếu giờ rất kỹ; ở C, khi AI đã làm sẵn, tester không mở minh chứng — có thể là tin AI, cũng có thể là coi nhắc thừa vô hại. Ở A, nhãn **"Biến thành việc" không cho thấy có AI bên trong** (vấn đề Expectation). Nhãn độ tin cậy "Trung bình" gây do dự nhưng không chỉ rõ người dùng cần kiểm tra gì. Lưu ý: tester thử C đầu tiên, có thể đã quen với cách AI tự làm trước khi gặp A và B.
3. **Đề xuất Next Change (cá nhân, từ phiên này)** — Giữ cơ chế C (AI tự đặt nhắc), nhưng đưa phần **AI đoán** ra ngay dòng tóm tắt của từng nhắc (vd: *"Nhắc 19:00 Thứ Năm — giờ do AI đoán từ 'tối mai'"*), thay vì để sau nút "Vì sao?". Lý do: tester đọc danh sách một lượt nhưng không mở "Vì sao?" lần nào, nên cảnh báo phải nằm ở chỗ họ đã đọc. *(Quyết định chung của nhóm xem tại `group-feedback-synthesis.md`.)*
4. **Still Unproven** — (a) Tester có còn chọn C sau khi gặp một lần **AI nhắc sai thật** (vd: nhắc mail thầy quá muộn) không — trong phiên này không có lỗi nào gây hậu quả. (b) Chấp nhận "nhắc thừa" có còn đúng khi dùng nhiều ngày, nhiều thông báo không. (c) Lựa chọn C có bị ảnh hưởng bởi thứ tự thử (C đầu tiên) không. (d) Đây là một tester — chưa thể khái quát.
