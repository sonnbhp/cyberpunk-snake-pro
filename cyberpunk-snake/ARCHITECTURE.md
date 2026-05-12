# Game Architecture - Cyberpunk Snake

Tài liệu này giải thích cấu trúc mã nguồn và logic hoạt động của trò chơi.

## 1. Thành phần Công nghệ
- **HTML5 Canvas API**: Được sử dụng để vẽ toàn bộ đồ họa game. Đây là lựa chọn tối ưu cho các game 2D chạy trên trình duyệt.
- **Vanilla JavaScript (ES6+)**: Xử lý logic mà không cần thư viện ngoài.
- **CSS3 Modern**: Sử dụng HSL, CSS Variables, và Backdrop-filter cho giao diện Cyberpunk.

## 2. Cấu trúc Logic (game.js)

### Vòng lặp Game (Game Loop)
Sử dụng `requestAnimationFrame` thay vì `setInterval` để có độ mượt cao nhất. Logic được điều khiển bởi hàm `main()` với cơ chế kiểm soát FPS (frames per second) dựa trên thời gian thực (`lastRenderTime`).

### Quản lý Trạng thái (State Management)
- `snake`: Một mảng các đối tượng tọa độ `{x, y}`. Đầu rắn là phần tử đầu tiên (`snake[0]`).
- `food`: Đối tượng tọa độ ngẫu nhiên.
- `dx, dy`: Vector vận tốc điều hướng.

### Quy trình Xử lý (Update & Draw)
1. **Update**:
   - Tính toán vị trí đầu mới.
   - Kiểm tra va chạm với tường và thân mình.
   - Kiểm tra xem có ăn được thức ăn không (nếu có, tăng điểm và không xóa đuôi; nếu không, xóa đuôi để tạo cảm giác di chuyển).
2. **Draw**:
   - Xóa Canvas.
   - Vẽ lưới nền (Grid).
   - Vẽ thức ăn với hiệu ứng phát sáng (shadowBlur).
   - Vẽ rắn với hiệu ứng gradient và glow.

## 3. Hệ thống Thiết kế
- **Hào quang (Neon Glow)**: Sử dụng `ctx.shadowBlur` và `ctx.shadowColor` trong Canvas kết hợp với `box-shadow` trong CSS.
- **Kính mờ (Glassmorphism)**: Áp dụng `backdrop-filter: blur(10px)` cho các màn hình overlay để tạo chiều sâu không gian.
