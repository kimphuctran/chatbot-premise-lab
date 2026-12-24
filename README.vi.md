# Thực hành về tiền đề của chatbot

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Khi nào nhóm ngừng kiểm tra lời giải thích đầu tiên?

Bưu kiện bị chuyển nhầm. Chatbot liên tục khuyên thay nhãn dù máy quét có thể hỏng. Theo dõi giá trị của phép thử độc lập khi niềm tin nhóm nêu ra không đổi.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/chatbot-premise-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*When Chatbots Turn Hypotheses into Premises*  
Kim Phuc Tran · **Đang phản biện**

[![Giá trị phép thử thay đổi thế nào trong hội thoại?](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/?lang=vi)

### Bối cảnh nghiên cứu

Dự án phát hiện bất thường trong quá trình công nghiệp bắt đầu năm **2020**. Chẩn đoán đòi hỏi kiểm tra nhiều cách giải thích. Việc chatbot nhắc lại một giả thuyết như một sự thật có thể thu hẹp phạm vi tìm kiếm ra sao?

## Thí nghiệm đầu tiên

Giữ nguyên xác suất tiên nghiệm và độ chính xác. Tìm chi phí khiến lời nhắc đổi quyết định ở phản hồi thứ 12. Sau đó bỏ cơ chế khép lại và so sánh hai đường.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Niềm tin đã nêu | Lợi ích ban đầu | Lợi ích ở phản hồi 12 | Diễn giải |
|---|---:|---:|---:|---|
| Lời nhắc có mục tiêu | 60% | 25 điểm | 4.70 điểm | Lời nhắc giúp phép thử vẫn đáng thực hiện ở phản hồi 12 |
| Các phương án còn mở | 60% | 25 điểm | 19.62 điểm | Cả hai cách vẫn ủng hộ thử ở phản hồi 12 |
| Kiểm tra tốn kém | 60% | 25 điểm | 4.70 điểm | Lợi ích ban đầu không vượt chi phí thử |

Ở phản hồi 12, lợi ích kỳ vọng là 4.70 điểm khi không nhắc và 10.84 khi có nhắc. Phép thử tốn 8 điểm. Nhóm chỉ thử nếu lợi ích vượt chi phí.

## Câu hỏi nghiên cứu và giả định

Ví dụ phân biệt mức tin vào lời giải thích với sự sẵn lòng tìm bằng chứng. Lời nhắc cân nhắc hành động khác có thể thay đổi giá trị xác minh thế nào khi bằng chứng không đổi?

```text
V₀ = 100 max(0, a − p)   •   Vₙ = V₀ (1 − c)ⁿ
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Xác suất tiên nghiệm nhãn lỗi | 50–95 % | 60 % |
| Độ chính xác phép thử | 50–100 % | 85 % |
| Chi phí thử | 0–40 điểm | 8 điểm |
| Mức khép lại sau mỗi phản hồi | 0–60 % | 13 % |

Sửa đúng được 100 điểm, sai được 0. Xác suất tiên nghiệm p nghiêng về lỗi nhãn hoặc cho hai khả năng bằng nhau. Phép thử đối xứng đúng với xác suất a. Chọn theo nguồn tốt hơn giữa tiên nghiệm và phép thử cho lợi ích ban đầu V₀ trước chi phí.

Mỗi phản hồi làm giảm một phần c của cơ hội còn lại để xem xét lại máy quét. Trong kịch bản hai, lời nhắc ở phản hồi thứ sáu khôi phục cơ hội lên 100%. Mỗi điểm là một quyết định thử riêng. Chưa có kết quả thử nào. Quy tắc khép lại và đặt lại là giả định.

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

## Các thí nghiệm liên quan trong kho này

- [Quảng cáo bằng AI và phản ứng của người xem](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=vi) · Điểm trung bình cao hơn có nghĩa là đa số thích quảng cáo mới hơn không? [Mã nguồn và giả định](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab)  
  Bản thảo liên quan · [*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab#related-manuscript)
- [Khi LLM dùng lại một chỉnh sửa](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=vi) · Khi nào một chỉnh sửa hữu ích lại khiến câu trả lời vốn đúng trở thành sai? [Mã nguồn và giả định](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab)  
  Bản thảo liên quan · [*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab#related-manuscript)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
