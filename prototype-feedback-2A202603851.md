# Prototype Feedback Note · Lab Ngày 19

- **Họ tên người phỏng vấn:** Hà Lê Duy (`2A202603851`)
- **Tester / Bối cảnh:** `2A202603739` — test trên laptop qua trình duyệt (video quay màn hình OBS + ghi âm, tổng thời lượng `04:51`)
- **Ngày thử / Thứ tự đã thử:** 03/12/2026 (~10:09–10:14) · Thứ tự `A → B → C` (`order=ABC`)
- **Video ghi hình phiên thử:** [Google Drive (04:51)](https://drive.google.com/file/d/1HPnFT6YrlM6ZV0-Cb5lsDBEnn7clqHg_/view?usp=sharing)

## 1. Tiêu điểm quan sát hành vi (Fact-First)

| Tiêu điểm | Ghi chép chi tiết hành vi thực tế |
|---|---|
| **First Action** — Tester nhìn và bấm vào đâu đầu tiên? | Vào trang chủ đọc kỹ phần *Nhiệm vụ* rồi bấm **Phương án A** (`00:45`). Ở từng phương án đều nhìn đúng điểm bắt đầu: bấm **＋ Biến thành việc** ở ghi chú đầu tiên `12:15` (A, `00:50`), bấm **Mở hộp duyệt** (B, `02:09`), bấm **Xem AI đã làm gì** (C, `03:04`). |
| **Hesitation** — Dừng ở đâu, bao lâu, có hiểu sai hoặc hỏi trợ giúp không? | - **A (`01:05–01:09`):** Khi mở form cho `sửa cột 3 rồi nộp` (`15:05`), tester không bấm `✨ Nhờ AI gợi ý`, nói *"này chắc giống cái trên"* rồi bấm `Lưu việc` luôn (bỏ sót ảnh chụp `15:02` chứa link form, lưu việc không có hạn/giờ nhắc).<br>- **C (`03:06–03:08`):** Hỏi xác nhận 1 lần: *"Ủa này tự nhắc này đúng không?"* (người điều phối xác nhận *"Đúng rồi, cái này nó sẽ tự nhắc"*).<br>- **B (`02:13–02:38`):** Chần chừ ở 2 mục cuối (`Đi workshop UX ở trường` và `Sửa cột 3 rồi nộp`), không bấm Duyệt/Bỏ mà nhận xét thao tác thủ công nhiều, rồi bấm `Để mai duyệt tiếp`. |
| **Evidence Checking** — Có xem nguồn, cảnh báo hoặc độ tin cậy không? | - Ở **A**, khi gọi AI ở `n1` (`00:54`) và `n4` (`01:15`), có liếc qua khung gợi ý (`Độ tin cậy: Trung bình`), nhưng **không** sửa hạn `"trước 24:00 (AI đoán)"` ở `n1` và **không** dán địa chỉ tiệm in ở `n4` dù có cảnh báo vàng.<br>- Ở **B**, **không** mở nút `Nguồn`, không đọc kỹ cảnh báo thiếu địa chỉ ở `t3` mà bấm `Duyệt` thẳng (`02:25`).<br>- Ở **C**, **không** mở `Vì sao?`, chấp nhận luôn các mục AI đã tự đặt nhắc; chỉ phân biệt rõ mức độ tin cậy khi giải thích ở phần phỏng vấn cuối (`04:26`). |
| **Control & Recovery** — Đã thử sửa, huỷ, hoàn tác hoặc lấy lại quyền kiểm soát bằng cách nào? | - Ở **A** (màn `Việc sắp tới`, `01:49–02:00`): chủ động bấm thử `Sửa` (xem form rồi `Đóng`, không chỉnh nội dung), bấm `Xoá` hết các thẻ để kiểm tra rồi bấm `Hoàn tác` ở toast để khôi phục.<br>- Ở **B** (`02:38`): dùng nút `Để mai duyệt tiếp` khi chưa muốn duyệt hết.<br>- Ở **C**: bấm `Đặt nhắc` cho mục xác nhận `Đi workshop UX ở trường` (`03:13`); **không** thử `Sửa`, `Huỷ nhắc`, `Tạm dừng AI tự đặt nhắc` hay `Huỷ tất cả nhắc AI vừa đặt`. |
| **Selected Option** — Tester chọn A, B hay C sau khi thử đủ ba? | **Option C** (`03:41`: *"Nếu là anh, anh sẽ chọn C"*). |
| **Trade-offs** — Vì sao chọn; chấp nhận đánh đổi gì và muốn giao AI đến đâu? | - **Lý do chọn C:** AI tự làm hộ hầu hết mọi việc, ít thao tác bấm hơn hẳn A và B (`"AI nó làm hộ mình hết rồi"`, `"dễ bấm hơn"`, `"A cảm giác hơi rườm rà"`, `"B hơi thủ công"`).<br>- **Ranh giới giao cho AI (`04:26–04:46`):** Muốn giao AI tự đặt nhắc với các việc có độ tin cậy **từ Trung bình trở lên** (*"nhiều khi mình đâu có rảnh đâu nên từ trung bình trở lên mình cho tự động"*); chỉ muốn tự kiểm tra / duyệt thủ công với các mục độ tin cậy **Thấp** (*"cái nào thấp quá thì anh sẽ duyệt thủ công, mình tự kiểm tra lại"*).<br>- **Điều kiện tin cậy (bổ sung từ ghi nhận của người điều phối):** Tester lo ngại nếu trong một ngày có những việc **quan trọng nhất lại bị bỏ lỡ** thì rất tệ, nên **độ tin cậy (benchmark) của Option C phải cao** thì người dùng mới yên tâm giao phó. |
| **Counter-evidence** — Dữ kiện nào đi ngược kỳ vọng ban đầu của nhóm? | 1. **Option A gây bỏ sót thông tin thật:** Tester bỏ qua `✨ Nhờ AI gợi ý` ở `n3` (`15:05`) và bỏ qua `n2` (`15:02`), tạo ra task không có hạn, không giờ nhắc, không link form.<br>2. **Cảnh báo vàng chưa đủ khiến người dùng hành động:** Ở cả A và B, tester đều thấy cảnh báo `"Chưa có địa chỉ tiệm in"` nhưng vẫn `Lưu việc` / `Duyệt` luôn mà không bổ sung.<br>3. **Option B bị đánh giá là quá thủ công:** Trái kỳ vọng "cân bằng", tester chê A và B đều phải thao tác nhiều (`"A và B không thích luôn"`), bỏ dở hộp duyệt bằng `Để mai duyệt tiếp`.<br>4. **Không mở minh chứng & không từ chối mục nhiễu ở C:** Tester không bấm `Nguồn` (B) hay `Vì sao?` (C), và bấm `Đặt nhắc` luôn cho `Đi workshop UX ở trường` dù độ tin cậy `Thấp` (`"chưa chắc đi"`). |

## 2. Ghi riêng theo phương án

| Option | Thao tác đầu | Do dự / hiểu sai / hỏi trợ giúp | Kiểm tra nguồn | Sửa / hủy / hoàn tác và kết quả |
|---|---|---|---|---|
| **A** | `00:50`: Bấm `＋ Biến thành việc` trên `n1` (`12:15`), rồi bấm `✨ Nhờ AI gợi ý` (`00:54`). | `01:05–01:09`: Ở `n3` (`sửa cột 3 rồi nộp`), không bấm `✨ Nhờ AI gợi ý`, nghĩ *"chắc giống cái trên"*, bỏ qua `n2` (`15:02`). | Chỉ xem qua khung AI ở `n1` và `n4`, không bấm thêm link/chi tiết; không sửa hạn AI đoán hay bổ sung địa chỉ thiếu. | `01:49–02:00`: Thử `Sửa` → `Đóng`; thử `Xoá` các việc rồi bấm `Hoàn tác` trên toast → khôi phục lại được. |
| **B** | `02:09`: Bấm ngay `Mở hộp duyệt` trên banner `Hộp duyệt tối nay`. | `02:13–02:38`: Nhận xét *"thủ công thấy hơi ấy nha"*, *"con người thao tác hơi nhiều"*, dừng lại không duyệt 2 mục cuối (`t4`, `t2`). | Không bấm `Nguồn` ở bất kỳ thẻ nào; bấm `Duyệt` ngay ở `t1` (`02:12`) và `t3` (`02:25`) dù `t3` báo thiếu địa chỉ. | `02:38`: Bấm `Để mai duyệt tiếp` (còn 2 mục chưa duyệt); xem nhanh `Danh sách việc (2)` rồi thoát. |
| **C** | `03:04`: Bấm `Xem AI đã làm gì` trên banner tóm tắt. | `03:06`: Hỏi xác nhận *"Ủa này tự nhắc này đúng không?"*; không hỏi thêm gì khác. | Không bấm `Vì sao?` ở các mục đã tự đặt nhắc; không kiểm tra lại hạn `"trước 24:00 (AI đoán)"` ở `t1`. | `03:13`: Bấm `Đặt nhắc` cho mục xác nhận `Thấp` (`workshop UX`); không thử `Sửa`, `Huỷ nhắc`, `Tạm dừng AI` hay `Huỷ tất cả`. |

**Câu nói nguyên văn** (kèm option, màn hình hoặc thời điểm):

> *(Option A — `01:07`, form `Biến thành việc` của `n3: sửa cột 3 rồi nộp`)*: "Này chắc giống cái trên [rồi bấm Lưu việc không gọi AI]."
>
> *(Option A — `01:35`, màn `Ghi Nhanh`)*: "Biến thành việc thấy cũng được."
>
> *(Option B — `02:13–02:37`, màn `Hộp duyệt tối nay`)*: "Cái này... thủ công thấy hơi ấy nha... Cảm giác con người thao tác hơi nhiều... A và B không thích luôn. Không, A thì anh thấy ý là cũng được thôi chứ thích thì chưa hẳn. Còn cái B nó hơi thủ công á, anh thích nó tự động một chút kiểu nhìn phát ví dụ nhấn vào nó tự duyệt luôn chứ anh không phải nhấn từng cái."
>
> *(Option C — `03:06`, màn `AI đã làm gì hôm nay`)*: "Ủa này tự nhắc này đúng không?"
>
> *(Option C — `03:14–03:28`, sau khi bấm `Đặt nhắc`)*: "Dễ hơn 2 phương án trước. Ừ, cảm giác dễ hơn á... Thấy dễ bấm hơn, tại cơ bản nó cũng duyệt hộ luôn rồi... chỉ có mấy cái ví dụ như thấp thì mình phải tự duyệt, thì ok đúng, tại vì có nhiều cái mình phải coi."
>
> *(Phỏng vấn cuối — `03:41–04:01`)*: "Nếu là anh, anh sẽ chọn C tại vì kiểu C AI nó làm hộ mình hết rồi. Ví dụ như có những cái độ tin cậy hơi thấp quá thì mình phải tự làm. Còn cái A thì cảm giác nó hơi rườm rà mặc dù nó cũng tự động nhưng mà nó hơi nhiều..."
>
> *(Phỏng vấn cuối — `04:26–04:46`)*: "Ví dụ mấy cái công việc mà mức độ từ trung bình trở lên á... nhiều khi mình đâu có rảnh đâu nên là từ trung bình trở lên mình cho tự động [AI tự xử lý], còn cái nào mà thấp quá thì anh sẽ duyệt thủ công, tại vì đâu phải công việc nào mình cũng để cho AI nó duyệt đâu nên là mấy cái nào nó thấp quá mình tự duyệt, mình tự kiểm tra lại."
>
> *(Ghi nhận bổ sung ngoài video từ người điều phối)*: Ý chính tester nêu thêm — nếu một ngày có những việc quan trọng nhất mà lại bị bỏ lỡ thì rất là tệ, nên về độ tin cậy (benchmark) của C phải cao thì người dùng mới yên tâm.

## 3. Bốn tầng ghi nhận sau phiên thử

1. **Observed** — Hành động hoặc lời nói thực tế, không suy đoán:
   - Tester thử đủ 3 phương án theo thứ tự `A → B → C` trong ~4 phút 51 giây.
   - Ở **A**: gọi AI cho `n1` (`12:15`) và `n4` (`18:40`), nhưng **không** gọi AI cho `n3` (`15:05`) và bỏ qua `n2` (`15:02`); thử `Sửa` (rồi đóng), `Xoá` và `Hoàn tác` thành công.
   - Ở **B**: bấm `Duyệt` liên tiếp cho `t1` và `t3` mà không mở `Nguồn` hay sửa địa chỉ còn thiếu; dừng lại ở `t4`, `t2` và bấm `Để mai duyệt tiếp`; chê A rườm rà và B thủ công.
   - Ở **C**: không mở `Vì sao?`, không sửa/huỷ nhắc, bấm `Đặt nhắc` cho cả mục `Thấp` (`workshop UX`), chọn **Option C** và muốn giao AI tự động với mức tin cậy **Trung bình trở lên**, chỉ tự kiểm tra mức **Thấp**; đồng thời nêu rõ nỗi lo nếu việc quan trọng nhất trong ngày bị bỏ lỡ thì rất tệ, đòi hỏi độ tin cậy benchmark của C phải cao.
2. **Interpreted** — Giải thích có thể có, dựa trên dữ kiện ở trên:
   - Tester ưu tiên **tiết kiệm công sức thao tác** hơn là tự mình kiểm soát từng bước (khớp với dữ kiện ngày 17 là tester này từng bỏ Reminders vì *"phiền quá"*).
   - Tester **tin mặc định** vào các mục AI đã trích sẵn (không mở `Nguồn`/`Vì sao?`, bỏ qua cảnh báo thiếu địa chỉ ở `t3` và hạn đoán ở `t1`), nhưng bản thân vẫn ý thức rủi ro cốt lõi là **sợ bỏ sót việc quan trọng nhất**. Vì thế nếu Option C tự đặt nhắc mà chất lượng nhận diện/benchmark chưa đủ cao (hoặc bỏ sót/đoán sai ở mức Trung bình), sự cố sẽ khó bị phát hiện kịp thời.
   - Trong lúc thử B (`02:18`), câu hỏi của người điều phối (*"chưa tự động anh thấy rất phiền đúng không?"*) có phần dẫn dắt cảm xúc, nhưng nhận xét tự nhiên trước đó của tester ở `02:13` (*"thủ công thấy hơi ấy nha"*) cũng đã phản ánh sự ngần ngại với việc phải bấm duyệt từng mục.
3. **Decided — Next Change** — Quyết định cho vòng sau *(chỉ điền chính thức sau khi nhóm tổng hợp cả 3 phiên)*:
   - *(Chưa chốt — chờ đối chiếu thêm với phiên của Hiếu và Bảo; tín hiệu gợi ý từ phiên 1: nếu đi theo hướng gần Option C, cần cân nhắc chỉ tự đặt nhắc với độ tin cậy **Cao** đầy đủ thông tin, còn mục **Trung bình** nhưng thiếu dữ liệu như `t3` hoặc đoán hạn như `t1` cần cơ chế làm nổi bật/nhắc bổ sung thay vì chỉ một badge vàng dễ bị lướt qua.)*
4. **Still Unproven** — Điều chưa đủ dữ kiện để khẳng định sau phiên này:
   - Chưa kiểm chứng được phản ứng thực tế của tester khi **AI thực sự bỏ sót một việc quan trọng hoặc đặt nhắc sai giờ** (vì trong buổi thử tester chưa nhận ra hạn `AI đoán` ở `t1` và bỏ qua cảnh báo thiếu địa chỉ ở `t3`).
   - Chưa có phần hỏi bối cảnh thực tế gần đây ở đầu video (video bắt đầu thẳng từ phần đọc nhiệm vụ).
   - Cần đối chiếu thêm kết quả của Tester 2 (`order=BCA`) và Tester 3 (`order=CAB`) để loại trừ thiên lệch thứ tự khi C luôn được thử cuối cùng.
