# Nhật ký: thực thi ba task đầu của plan theo TDD

Mức AI: AI-0 khi viết test cốt lõi, chạy cho đỏ, đọc diff và commit; AI-2 khi giao agent viết code cho xanh.

- Họ tên: Lê Phú Thịnh
- Lớp: HCM-KS24-CNTT1
- Antigravity IDE (bản, nếu xem được ở mục giới thiệu của IDE; không thấy thì ghi "không thấy"): không thấy
- Mô hình agent đang chọn trong ô nhập của agent: Gemini 3 Pro

- Plan dùng (bản mẫu của starter): có, docs/plans/search-and-filter.md
- Tệp plan: docs/plans/search-and-filter.md
- Plan có sẵn khối mã test do agent viết không (có hoặc không; có thì mình không chép): không
- `node ../check.mjs start todo-api` (dòng "Kết quả"): Kết quả: 13/13 mục đạt.

## 1. Ba vòng đỏ – xanh

Mỗi task một dòng. Cột "Dòng lỗi khi đỏ" chép dòng lỗi chính khi chạy test của mình trước khi có code (ví dụ `Cannot find module '../src/utils/text'`). Cột "Lượt gửi cho agent" là số lần gửi tin cho agent trong task đó (hội thoại mới cho mỗi task). Hai cột cuối chép kết quả các bạn tự chạy ở điểm dừng, không chép lời báo của agent.

| Task | Tệp test của mình | Số test mới | Dòng lỗi khi đỏ | Lượt gửi cho agent | Hộp hỏi xin quyền đã gặp (chọn gì) | `git diff --stat -- test/` sau khi agent làm | `npm run check` sau khi agent làm (tests, pass, fail) |
|---|---|---|---|---|---|---|---|
| 1 | test/text.test.js | 5 | Cannot find module '../src/utils/text' | 1 | không (không dùng Antigravity, viết tay) | không in gì | tests 11, pass 11, fail 0 |
| 2 | test/task-filter.test.js | 8 | Cannot find module '../src/utils/task-filter' | 1 | không (không dùng Antigravity, viết tay) | không in gì | tests 19, pass 19, fail 0 |
| 3 | test/filter-tasks.test.js | 10 | filterTasks is not a function | 1 | không (không dùng Antigravity, viết tay) | không in gì | tests 29, pass 29, fail 0 |

## 2. Test canh tiêu chí nào của spec

Mỗi test một dòng: tên test (chép đúng), task, số tiêu chí của spec mà kết quả mong đợi lấy từ đó.

| Tên test | Task | Tiêu chí của spec |
|---|---|---|
| foldText: bỏ khoảng trắng thừa và đưa về chữ thường (tiêu chí 2, 5) | 1 | 2, 5 |
| foldText: bỏ dấu tiếng Việt (tiêu chí 3) | 1 | 3 |
| foldText: chữ đ gõ thành d (tiêu chí 4) | 1 | 4 |
| foldText: ô tìm rỗng hoặc chỉ khoảng trắng ra chuỗi rỗng (tiêu chí 6) | 1 | 6 |
| foldText: không phải chuỗi ra chuỗi rỗng | 1 | Cách tìm và lọc đã chốt (ô tìm khớp khi tên việc chứa chuỗi gõ vào) |
| parseTaskFilter: không có tham số thì lọc rỗng, q là chuỗi rỗng (tiêu chí 6, 19) | 2 | 6, 19 |
| parseTaskFilter: đọc đủ năm tham số (tiêu chí 1, 8, 9, 11) | 2 | 1, 8, 9, 11 |
| parseTaskFilter: q rỗng hợp lệ, done=false đọc đúng (tiêu chí 6, 9) | 2 | 6, 9 |
| parseTaskFilter: assignee_id sai dạng hoặc rỗng là lỗi (tiêu chí 14, 17) | 2 | 14, 17 |
| parseTaskFilter: ngày không có thật là lỗi (tiêu chí 15) | 2 | 15 |
| parseTaskFilter: khoảng hạn ngược là lỗi, bằng nhau thì hợp lệ (tiêu chí 11, 16) | 2 | 11, 16 |
| parseTaskFilter: tham số lạ là lỗi, kể cả khi đi cùng tham số đúng (tiêu chí 18) | 2 | 18 |
| parseTaskFilter: done sai giá trị là lỗi (tiêu chí 19) | 2 | 19 |
| filterTasks: tìm theo một phần tên, không phân biệt hoa thường (tiêu chí 1, 2) | 3 | 1, 2 |
| filterTasks: tìm không phân biệt dấu, chữ đ gõ thành d (tiêu chí 3, 4) | 3 | 3, 4 |
| filterTasks: bỏ khoảng trắng thừa trong ô tìm (tiêu chí 5) | 3 | 5 |
| filterTasks: ô tìm rỗng trả đủ sáu việc theo thứ tự gốc (tiêu chí 6) | 3 | 6 |
| filterTasks: không có kết quả trả mảng rỗng (tiêu chí 7) | 3 | 7 |
| filterTasks: lọc theo người phụ trách (tiêu chí 8) | 3 | 8 |
| filterTasks: kết hợp người phụ trách và done, kết hợp thêm ô tìm (tiêu chí 9, 10) | 3 | 9, 10 |
| filterTasks: khoảng hạn tính cả hai đầu, bỏ việc chưa có hạn (tiêu chí 11) | 3 | 11 |
| filterTasks: chỉ một đầu khoảng hạn, bỏ việc chưa có hạn (tiêu chí 12) | 3 | 12 |
| filterTasks: thành viên không có trong nhóm trả mảng rỗng (tiêu chí 13) | 3 | 13 |

## 3. Điều thấy ở điểm dừng

- Agent có sửa, xóa hay thêm tệp trong `test/` không (xem bằng `git diff --staged --stat -- test/`)? Mình đã làm gì: không; lệnh `git diff --staged --stat -- test/` không in gì ở cả ba điểm dừng. Mình tự viết code từng task (không dùng Antigravity) nên không có gì phải trả lại.
- Hộp hỏi xin quyền nào hiện ra, mình chọn gì (không có hộp nào thì ghi "không"): không
- Danh sách tệp agent đổi (`git diff --stat`) có khớp mục Files của task không? Tệp nào ngoài danh sách: khớp: Task 1 chỉ thêm `src/utils/text.js`; Task 2 chỉ thêm `src/utils/task-filter.js`; Task 3 chỉ sửa `src/utils/task-filter.js`. Không có tệp ngoài danh sách.
- Agent có làm sang task sau, hay tự commit không: không; code mình tự viết, chỉ commit đúng hai commit Test k và Task k mỗi task.
- Chỗ plan không khớp khi chạy (ví dụ dòng `Expected` của plan cũ): không có; các lệnh kiểm và `Expected` của Task 1 đến 3 đều khớp, riêng số test `pass` trong plan ghi `pass 6` chỉ là số test có sẵn, thực tế sau Task 1 là 11, sau Task 2 là 19, sau Task 3 là 29.

## 4. Nâng cao: test trường hợp biên (bỏ trống nếu không làm)

| Tên test biên | Tiêu chí hoặc câu của spec | Bản sai cố ý bắt được (chép từ `node ../check.mjs advanced todo-api`) |
|---|---|---|
| ... | ... | ... |
