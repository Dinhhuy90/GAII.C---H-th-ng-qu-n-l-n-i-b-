# GAII.C – Hệ thống quản lý dự án nội bộ

**Trạng thái: beta triển khai, chưa nghiệm thu chính thức.**

- Web Giám đốc: `index.html`
- Web/App nhân viên: `nhan-vien.html`
- Backend: Supabase Auth + PostgreSQL, RLS theo người dùng và công trình.
- Giám đốc cấp công trình, giao việc và xem báo cáo, duyệt đơn nghỉ.
- Nhân viên xem việc được giao, cập nhật công việc, báo cáo ảnh, yêu cầu hồ sơ, nhập xuất vật tư, ghi chú hẹn giờ.

## Bật web trực tuyến

GitHub repository → Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.

Sau khi Pages xác nhận, mở trang chủ của site. Có thể cài Web App trên điện thoại qua Chrome → Thêm vào màn hình chính.

## Phân quyền / tài khoản

Trước khi có tính năng server tạo tài khoản an toàn, tạo nhân viên trong Supabase Dashboard → Authentication → Users. Sau đó vào Web Giám đốc → Nhân viên và phân quyền để gán công trình. Không chia sẻ mật khẩu, service-role key hoặc dữ liệu khách hàng lên GitHub.

Đăng nhập dựa trên email/mật khẩu. Phân quyền truy cập dữ liệu được kiểm soát tại Supabase RLS chứ không chỉ ẩn nút ở giao diện.

## Cần nghiệm thu trước khi dùng thật

Test đăng nhập và quyền nhân viên, báo cáo nhiều ảnh, nhập xuất, duyệt nghỉ, thông báo, bảo mật, backup. Chuông nhắc chỉ chạy khi trang còn mở. Đây là PWA, chưa phải APK Android.

© GAII.C.