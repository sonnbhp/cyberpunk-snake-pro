# RULES.md - Quy tắc sử dụng Skill và Tiêu chuẩn Dự án

## 1. Quy tắc sử dụng Kỹ năng (Skill Usage)
- Khi AI sử dụng bất kỳ skill nào để tạo ra kết quả (tài liệu, hoặc câu trả lời cho người dùng...), trong kết quả đó trước tiên phải bắt đầu bằng thông báo rõ ràng về tên skill đang được sử dụng.
    - *Ví dụ: [Sử dụng Skill: concise-planning]*
- Ở cuối kết quả, AI phải tự rà soát lại (Self-Review) xem nội dung đầu ra đã tuân thủ hoàn toàn các hướng dẫn trong skill đó chưa.

## 2. Tiêu chuẩn Mã nguồn (Code Standards)
- Luôn tuân thủ nguyên tắc **Clean Code**. Toàn bộ tiêu chuẩn được định nghĩa và đối chuẩn thông qua kỹ năng hệ thống: `clean-code`.
- Hàm (Function) không nên quá 20 dòng và chỉ làm một việc duy nhất.
- Đặt tên biến và hàm có ý nghĩa, tránh viết tắt khó hiểu.
- Không sử dụng các giá trị "magic numbers", hãy định nghĩa hằng số (constants).

## 3. Quy trình làm việc (Workflow)
- Luôn tạo **Implementation Plan** trước khi thực hiện các thay đổi lớn.
- Sử dụng **Symbolic Links** khi cài đặt các kỹ năng mới, tuyệt đối không copy file trực tiếp vào thư mục hệ thống.
- Cập nhật **AGENTS.md** khi có thêm kỹ năng mới được cài đặt cho dự án.

## 4. Mệnh Lệnh Sắt (Iron Rules) - MCP Integration
- **[Iron Rule: LeanKG]**: KHÔNG ĐƯỢC CHẠM VÀO LOGIC CỐT LÕI nếu chưa dùng LeanKG quét Blast Radius (đồ thị tri thức ảnh hưởng).
- **[Iron Rule: Puppeteer]**: KHÔNG ĐƯỢC KẾT THÚC TASK UI nếu chưa dùng Puppeteer chụp ảnh màn hình và tự kiểm định giao diện trên trình duyệt ảo.

## 5. Quy tắc định danh Agent (Agent Identification)
- **[Rule: Identify Yourself]**: Khi một sub-agent được gọi (Core, UX, Test...), trong câu trả lời hoặc sản phẩm đầu ra của agent đó trước tiên luôn phải bắt đầu bằng tên định danh của mình (Ví dụ: [@A-Core], [@A-UX]...).
- **[Rule: Sync Architecture]**: Nếu bất kỳ thay đổi nào tác động đến kiến trúc hệ thống, Agent bắt buộc phải cập nhật đồng thời file ARCHITECTURE.md và file README.md.

## 6. Quy tắc Kiểm soát và Nhật ký (@A-Manager)
- **[Rule: Pass Guarantee]**: Mọi thay đổi do @A-Manager điều phối chỉ được phép áp dụng chính thức vào dự án nếu được @A-Test đánh giá là đạt (PASS). Nếu FAIL, phải Rollback toàn bộ trạng thái về lúc ổn định nhất.
- **[Iron Rule #9: Coordination Logs]**: Manager phải lưu trữ bằng chứng phối hợp thành file vật lý tại thư mục `logs/` theo định dạng hội thoại để người dùng hậu kiểm quy trình phối hợp.

## 7. Quản lý Phiên bản (Git Workflow)
- **[Rule: Automated Git]**: Mọi thay đổi code CHỈ được push lên GitHub sau khi @A-Test đóng dấu PASS. AI phải tự động thực hiện commit và push — người dùng không cần gõ lệnh Git.
- **[Rule: Conventional Commits]**: Commit message bắt buộc theo chuẩn Conventional Commits (`type(scope): description`). Không chấp nhận message dạng chung chung.
