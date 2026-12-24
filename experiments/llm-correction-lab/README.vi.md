# Khi LLM dùng lại một chỉnh sửa

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Khi nào một chỉnh sửa hữu ích lại khiến câu trả lời vốn đúng trở thành sai?

Một trợ lý đọc báo cáo tài chính giả định. Gợi ý biểu thị tăng trưởng theo phần trăm có thể làm sai câu trả lời cho câu hỏi về mức thay đổi tính bằng điểm. Hãy thử xem trợ lý nên dùng lại gợi ý đã lưu bao lâu một lần cho các câu hỏi tương tự.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/llm-correction-lab/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*  
Kim Phuc Tran · **Đang phản biện**

[![Số câu trả lời đúng khi tăng số gợi ý được dùng](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=vi)

### Bối cảnh nghiên cứu

Dự án phát hiện bất thường trực tuyến trong quá trình công nghiệp bắt đầu năm **2020**. Ở đây, nghiên cứu theo dõi cả lỗi mà mô hình ngôn ngữ sửa được khi tái sử dụng phản hồi lẫn lỗi mới trên những câu trước đó trả lời đúng.

## Thí nghiệm đầu tiên

So sánh hai trường hợp giới hạn ràng buộc và chuyển giao thất bại. Giữ nguyên các quy tắc hiệu chỉnh. Quy tắc đã chọn chịu được bao nhiêu nhóm thay đổi trước khi vượt một trong hai giới hạn?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Gợi ý được dùng | Số câu sửa đúng | Lỗi mới | Diễn giải |
|---|---:|---:|---:|---|
| Giới hạn không ràng buộc | 60 | 14 | 6 | Các giới hạn không làm thay đổi quy tắc đã chọn |
| Giới hạn ràng buộc | 50 | 14 | 3 | Các giới hạn giảm mức tái sử dụng và vẫn được tuân thủ trên báo cáo mới |
| Chuyển giao thất bại | 50 | 9 | 10 | Quy tắc đã chọn vượt một giới hạn trên báo cáo mới |

Không có giới hạn, quy tắc cho phép dùng 60 gợi ý. Khi có giới hạn, con số này là 60. Trên báo cáo mới có 68 câu trả lời đúng. Lỗi mới ảnh hưởng đến 6% tổng số câu và 10% số câu về đơn vị.

## Câu hỏi nghiên cứu và giả định

Tái sử dụng chỉnh sửa khi trả lời câu hỏi tài chính. Bài tập lấy cảm hứng từ HCLM so sánh hai quy tắc có cùng mức thưởng và phạt. Chỉ một quy tắc phải tuân thủ thêm các giới hạn thực nghiệm về lỗi mới phát sinh.

```text
Score = fixes − penalty × new errors   •   Correct = 60 + fixes − new errors
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Mức phạt mỗi lỗi mới | 1–5 × | 1.5 × |
| Giới hạn lỗi tổng thể | 0–25 % | 10 % |
| Giới hạn lỗi đơn vị | 0–50 % | 20 % |
| Nhóm câu hỏi bị thay đổi | 0–10 trên 10 | 1 trên 10 |

Mỗi bộ dữ liệu mô phỏng gồm mười nhóm, mỗi nhóm mười câu, xếp theo độ tương đồng với gợi ý. Ban đầu mỗi nhóm có sáu câu đúng, trong đó có hai trên bốn câu về đơn vị. Chọn số nhóm đầu nhận gợi ý sao cho điểm hiệu chỉnh cao nhất. Nếu bằng điểm, ưu tiên ít gợi ý hơn. Quy tắc có giới hạn còn khống chế số lỗi mới trên 100 câu và trên 40 câu về đơn vị.

Giữ nguyên quy tắc đã chọn khi áp dụng cho báo cáo mới. Trong từng nhóm thay đổi, bắt đầu từ nhóm tương đồng nhất, gợi ý cũ không sửa đúng được câu nào về đơn vị và làm sai cả hai câu về đơn vị vốn đúng. Các kết quả khác giữ nguyên. Đây là số liệu ghép cặp giả định. Giới hạn khi hiệu chỉnh không bảo đảm kết quả trên báo cáo mới.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
