# Group Feedback Synthesis · Lab Ngày 19

- **Nhóm:** `daihocThanhHoa` · **Case 5 — Gom việc từ ghi chú**
- **Ngày thử:** 03/12/2026.
- **Nguồn:** [Phiên Duy](prototype-feedback-2A202603851.md), [phiên Hiếu](prototype-feedback-2A202603639.md), [phiên Bảo](prototype-feedback-2A202603861.md). Ở phiên Hiếu, thao tác lấy từ video lượt đầu; lời nói lấy từ transcript lượt thực hiện lại. Không ghép hai nguồn theo timestamp.

## 1. Đối chiếu ba phiên

| Nội dung | Duy — `2A202603739` (A → B → C) | Hiếu — `2A202603370` (B → A → C trong video) | Bảo — `2A202603815` (C → A → B) | Pattern hoặc Điểm đối lập |
|---|---|---|---|---|
| **First Action** | Ở A, bấm “Biến thành việc” trên ghi chú đầu tiên. | Ở B, cuộn ghi chú rồi mở Hộp duyệt. | Ở C, đọc qua danh sách nhắc đã đặt; khi sang A, chọn thêm việc thủ công trước. | Điểm bắt đầu ở A không giống nhau: Duy đi từ ghi chú, Hiếu chọn ảnh chụp form, Bảo tạo việc thủ công trước và sau đó mới tìm thấy AI. |
| **Major Breakdown** | Ở A, lưu việc form mà không gọi AI, bỏ sót link và giờ nhắc. Ở B, nhận xét phải thao tác nhiều và để lại hai nháp chưa duyệt. | Ở B, duyệt việc tiệm in dù vẫn thiếu địa chỉ. Video không cho biết tester có đọc cảnh báo hay không. | Ở A, hỏi AI ở đâu rồi tự tìm ra. Ở B, đối chiếu giờ trên điện thoại và sửa mục gửi mail có giờ AI đoán. | A có thể làm người dùng bỏ qua gợi ý hoặc bỏ sót dữ kiện. Ở B, việc đặt được nhắc không đồng nghĩa với việc đã đủ thông tin để làm. |
| **Control Taken** | Thử Sửa, Xoá rồi Hoàn tác ở A; để mai duyệt tiếp ở B; đặt nhắc workshop ở C. | Dùng “Huỷ tất cả nhắc AI vừa đặt” ở C; giao diện hiện Hoàn tác, chưa xác nhận có bấm. | Sửa mục đầu ở B, huỷ duyệt rồi duyệt lại; ở C không sửa hoặc huỷ các nhắc đã đặt, chọn đặt nhắc workshop. | Đường lấy lại quyền kiểm soát có ích trong các tình huống khác nhau: Hiếu dùng huỷ hàng loạt ở C, Bảo kiểm tra và chỉnh trước khi duyệt ở B. Không suy ra lý do chỉ từ cú bấm. |
| **Selected Option** | **C**, nói rõ ở 03:41. | **C**, do Hiếu xác nhận bổ sung; transcript nói tự động giảm thao tác. | **C**, theo phiếu Bảo. | C được chọn ở cả ba phiên, dù C được thử đầu ở Bảo và cuối ở Duy, Hiếu. Chưa loại trừ ảnh hưởng của thứ tự. |
| **Key Trade-off** | Muốn AI tự đặt nhắc từ mức Trung bình trở lên; tự duyệt mức Thấp. Lo AI bỏ sót việc quan trọng. | Muốn giảm thao tác nhưng cần thấy thông tin quan trọng, nhận biết và kiểm tra mục thiếu dữ kiện hoặc chưa chắc chắn. | Muốn AI trích việc và đặt nhắc; giữ quyền đọc qua và xác nhận. Chấp nhận nhắc thừa hơn bỏ sót. | Cả ba muốn giảm công thao tác, nhưng khác nhau về mức chấp nhận sai và những mục cần kiểm tra. Không có căn cứ chọn một ngưỡng tin cậy chung. |

## 2. Quy luật hành vi và đối chiếu Chặng 1

- **Giảm bước duyệt có giá trị, nhưng đưa minh chứng vào giao diện chưa đảm bảo người dùng sẽ kiểm tra.** Duy bỏ dở Hộp duyệt và không mở “Vì sao?” ở C. Bảo kiểm tra giờ bằng điện thoại khi tự duyệt ở B, nhưng ở C đọc qua danh sách mà không mở “Vì sao?”. Hiếu nói muốn thấy nguồn và dấu hiệu chưa chắc chắn trong lượt thử lại; một số câu trả lời đến sau lời nhắc của điều phối viên, nên không chứng minh tester tự tìm được những thông tin đó. Một cách giải thích cần kiểm tra: khi AI đã đặt nhắc, người dùng có thể rà danh sách nhanh hơn và ít mở chi tiết hơn.
- **Nhớ đúng lúc hay gom đủ thông tin?** Phiên Bảo nghiêng rõ về **nhớ đúng lúc**: tester chấp nhận nhắc thừa để không quên, dù ở Ngày 17 từng mất khoảng 10 phút tìm địa chỉ. Phiên Duy cho thấy muốn ít thao tác và sợ bỏ sót, nhưng ở A chính việc không gọi gợi ý đã làm thiếu link và giờ nhắc. Ở phiên Hiếu, tester nói muốn xem nguồn và đánh dấu mục thiếu dữ kiện; video lượt đầu vẫn cho thấy một việc thiếu địa chỉ được duyệt. Nhắc đúng lúc và có đủ thông tin để làm là hai nhu cầu khác nhau; ba phiên chưa đủ để kết luận nhu cầu nào quan trọng hơn cho cả nhóm người dùng.
- **Giao cho AI đến đâu?** Người thử sẵn lòng để AI làm phần chuẩn bị hoặc đặt nhắc để giảm thao tác, nhưng khác nhau về điều kiện. Duy nêu ngưỡng Trung bình/Thấp; Bảo chấp nhận rủi ro nhắc thừa; Hiếu muốn nhìn thấy mục chưa chắc chắn để kiểm tra. Việc Duy và Bảo vẫn đặt nhắc cho workshop độ tin cậy Thấp cũng cho thấy cần phân biệt **AI tự đặt** với **người dùng chủ động xác nhận đặt nhắc**.

## 3. Next Change

**Hướng nhóm đã thống nhất:** tiếp tục với **Option C — AI tự đặt nhắc, người giám sát**.

**Một Next Change đã chốt để thử ở vòng sau:** Trong danh sách **“AI đã làm gì”** của C, đưa **lý do cần kiểm tra** lên ngay dòng tóm tắt của nhắc có thông tin AI suy đoán hoặc còn thiếu, thay vì chỉ trông chờ người dùng mở chi tiết hoặc đọc nhãn độ tin cậy. Ví dụ: ngay dưới giờ nhắc 19:00, hiện “Cần kiểm tra hạn: AI suy ra từ ‘tối mai’”. Ở mục lấy tài liệu, hiện “Cần bổ sung: Chưa có địa chỉ tiệm in”. Vòng này giữ nguyên quy tắc tự đặt nhắc và các nút sửa/huỷ, để kiểm tra riêng tác động của vị trí cảnh báo.

**Dữ kiện dẫn tới đề xuất:** Duy và Bảo không mở “Vì sao?” khi thử C; Bảo lại chủ động kiểm tra giờ và sửa mục gửi mail khi duyệt ở B; Hiếu nói muốn các mục chưa chắc chắn được đánh dấu rõ. Đặt lý do ngay trên dòng người dùng đang rà giúp kiểm tra liệu họ có nhận ra *chi tiết nào* cần xem lại mà không phải mở từng thẻ.

## 4. Still Unproven

- Chưa biết người dùng có nhận ra và sửa được giờ nhắc AI đoán sai trong C **trước khi quá muộn**, hay cảnh báo ngay dòng tóm tắt có thay đổi hành vi đó không.
- Chưa biết người dùng còn chấp nhận nhắc thừa sau nhiều ngày sử dụng, hoặc phản ứng thế nào nếu AI bỏ sót việc quan trọng. Các phiên đo tương tác trên prototype, không đo hiệu quả nhắc việc ngoài đời.
- Chưa tách được ảnh hưởng của thứ tự thử và lời nhắc của người điều phối. Kết quả dùng để chọn hướng thử vòng sau, không phải kết luận thống kê hay bằng chứng sẵn sàng thương mại hóa.
