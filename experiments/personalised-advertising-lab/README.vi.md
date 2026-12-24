# Quảng cáo bằng AI và phản ứng của người xem

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Điểm trung bình cao hơn có nghĩa là đa số thích quảng cáo mới hơn không?

Một nhóm thử nghiệm quảng cáo đại trà và quảng cáo cá nhân hóa bằng AI cho cùng một chiếc túi du lịch. Hai nhóm người xem tương đồng xem hai quảng cáo theo thứ tự ngược nhau. Hãy so sánh ấn tượng ban đầu với điểm đánh giá sau khi xem cả hai.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/personalised-advertising-lab/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*  
Kim Phuc Tran · **Đang phản biện**

[![Thiết kế thử nghiệm ảnh hưởng đến chênh lệch điểm ra sao](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=vi)

### Bối cảnh nghiên cứu

Chương trình AI và khoa học dữ liệu trong thời trang bắt đầu năm **2019**. Chiến dịch có hấp dẫn số đông hay điểm trung bình tăng nhờ một nhóm nhỏ phản hồi rất tích cực?

## Thí nghiệm đầu tiên

Trong kịch bản đảo thứ tự, giảm tỷ lệ xem quảng cáo đại trà trước từ 80% xuống 20%. Chênh lệch nào đổi dấu? Sau đó bỏ điểm cộng cho quảng cáo thứ hai.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Chênh lệch trung bình ghép cặp | Thích quảng cáo cá nhân hóa hơn | Hiệu ứng thứ tự | Diễn giải |
|---|---:|---:|---:|---|
| Thiểu số rất ưa thích | +0.400 | 40% | 0.50 điểm | Quảng cáo cá nhân hóa có điểm trung bình cao hơn nhưng không được đa số ưa thích |
| Sức hút rộng rãi | +0.500 | 75% | 0.50 điểm | Đa số thích quảng cáo cá nhân hóa hơn |
| Đảo thứ tự | +0.400 | 40% | 2.00 điểm | Chênh lệch gộp và chênh lệch ở lần xem đầu trái dấu |

Chênh lệch trung bình là +0.650 khi quảng cáo đại trà chiếu trước và +0.150 khi đảo thứ tự. Nếu chỉ xét ấn tượng đầu tiên, chênh lệch là +0.400. Sau khi áp dụng trọng số, 60% thích quảng cáo đại trà hơn và 0% cho điểm bằng nhau.

## Câu hỏi nghiên cứu và giả định

Đánh giá quảng cáo cá nhân hóa bằng AI. Bài tập phân biệt độ lớn thay đổi điểm, tỷ lệ người thích một thông điệp hơn và mức độ nhạy của kết quả so sánh với thứ tự trình chiếu.

```text
First exposure Δ = r × gain − (0.8 − r)   •   Paired mean = Δ + (2g − 1) × bonus
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Người xem đón nhận tích cực | 0–80 % | 30 % |
| Điểm tăng ở nhóm đón nhận tích cực | 0.5–4 điểm | 3 điểm |
| Điểm cộng cho quảng cáo thứ hai | 0–1.5 điểm | 0.25 điểm |
| Quảng cáo đại trà chiếu trước | 0–100 % | 50 % |

Hai nhóm mô phỏng có cùng cơ cấu. Khi xem lần đầu, mọi người cho quảng cáo đại trà 4 trên 10 điểm. Với quảng cáo cá nhân hóa, tỷ lệ r tăng số điểm đã đặt, 20% giữ nguyên và số còn lại giảm một điểm. Quảng cáo nào chiếu thứ hai cũng được cộng số điểm như nhau.

Tỷ lệ g là trọng số của nhóm xem quảng cáo đại trà trước. Chỉ tính là ưa thích hơn khi điểm trong cùng cặp cao hơn hẳn. Các trường hợp bằng điểm vẫn nằm trong mẫu số. So sánh lần xem đầu dùng hai nhóm riêng biệt ngay cả ở hai mức biên. Chỉ dựa vào điểm đánh giá thì chưa thể kết luận về mua hàng hay doanh thu.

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
