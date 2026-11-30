# Ôn Tập Cuối HK1 – Tin Học 12 (NH 2026–2027)

Trang web trắc nghiệm ôn tập từ **Bài 9 đến Bài 14** (gồm **63 câu trắc nghiệm** và **7 câu Đúng/Sai – 28 ý**, tổng **91 ý**), hỗ trợ bấm giờ, chấm điểm, lọc câu sai để học lại và **Bảng Xếp Hạng Top 1**.

- **Link học trực tiếp (GitHub Pages):** https://b1ntran.github.io/on-tap-tin-hk1-2026/

## Cách bật Bảng Xếp Hạng Online chung (Google Sheets – Miễn phí)

Mặc định web chạy ngay với Bảng Xếp Hạng lưu trên máy (Local) và nút **Copy thành tích**. Để cả lớp cùng đua Top 1 trên một BXH chung:

1. Tạo một **Google Sheet** mới → chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
2. Dán toàn bộ nội dung file [`google-apps-script.gs`](./google-apps-script.gs) vào trình soạn thảo rồi lưu lại.
3. Chọn **Triển khai (Deploy)** → **Triển khai mới (New deployment)** → chọn loại **Ứng dụng web (Web app)**, đặt quyền truy cập **Bất kỳ ai (Anyone)** → bấm **Triển khai** và copy **URL Ứng dụng web**.
4. Dán URL đó vào `LEADERBOARD_API_URL` trong file [`config.js`](./config.js) và push lên GitHub.
