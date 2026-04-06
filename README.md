# Project-Management-System
LinkUp — Hệ thống Quản lý Dự án & Giao tiếp Realtime
LinkUp là nền tảng quản lý công việc tinh gọn, tập trung vào hiệu năng xử lý Backend và trải nghiệm người dùng thời gian thực. Dự án được xây dựng nhằm giải quyết bài toán phối hợp nhóm hiệu quả với các kỹ thuật lập trình tiên tiến.

Tech Stack
    Frontend: ReactJS (Vite), Tailwind CSS, Lucide Icons, Axios.

    Backend: Node.js, ExpressJS, TypeScript.

    Database: MongoDB + Mongoose (ACID Transactions).

    Realtime: Socket.io (WebSockets).

    File Processing: Multer + Sharp.js (Image Optimization).

Tính năng chính (Key Features)
    1. Authentication & RBAC (Phân quyền)
        Xác thực người dùng qua JWT (Access Token).

        Phân quyền RBAC 2 cấp độ: Admin (Quản lý toàn sàn) và Member (Quản lý Task cá nhân).

    2. Core Management (CRUD & Transaction)
        Quản lý Dự án (Project) và Công việc (Task) với đầy đủ các trạng thái.

        ACID Transaction: Đảm bảo tính toàn vẹn dữ liệu tuyệt đối. Khi một Task được thay đổi, hệ thống sẽ tự động ghi lại lịch sử vào AuditLog. Nếu một bước thất bại, toàn bộ quá trình sẽ được Rollback.

    3. Realtime Interaction
        Project Chat: Hệ thống chat thời gian thực trong từng dự án sử dụng Socket.io.

        Instant Notifications: Thông báo đẩy tức thì khi người dùng được giao Task hoặc có thảo luận mới.

    4. Upload++ (Xử lý tệp nâng cao)
        Tự động nén và thay đổi kích thước hình ảnh bằng Sharp.js trước khi lưu trữ để tối ưu dung lượng.

        Quản lý Metadata tệp tin chặt chẽ qua Model File riêng biệt.

Database Schema (8 Models)
    Hệ thống được tổ chức với 8 Model dữ liệu để đảm bảo tính mở rộng và chuyên nghiệp:

    User: Lưu trữ thông tin định danh và quyền hạn.

    Project: Không gian làm việc chung của nhóm.

    Task: Đơn vị quản lý công việc cốt lõi.

    Comment: Thảo luận chi tiết cho từng đầu việc.

    Message: Lịch sử trò chuyện thời gian thực.

    AuditLog: Dấu vết thay đổi dữ liệu.

    Notification: Quản lý thông báo người dùng.

    File: Quản lý tệp tin đã qua xử lý tối ưu.

Cấu trúc dự án (Project Structure)
Plaintext
projecthub-mvp/
├── backend/
│   ├── src/
│   │   ├── controllers/   # Điều hướng và xử lý Request
│   │   ├── models/        # Định nghĩa 8 Schema Mongoose
│   │   ├── middlewares/   # Auth, RBAC, Upload Handler
│   │   ├── services/      # Logic nghiệp vụ & Transactions
│   │   └── socket/        # Cấu hình sự kiện Socket.io
├── frontend/
│   ├── src/
│   │   ├── components/    # UI Components (Tailwind)
│   │   ├── pages/         # Dashboard, Project, Chat
│   │   └── hooks/         # Custom hooks cho Socket & Auth

Cài đặt & Khởi chạy
    1. Yêu cầu
        Node.js v20+

        MongoDB chạy chế độ Replica Set (Để sử dụng tính năng Transaction).

2. Triển khai
    Bash
    # Clone dự án
    git clone https://github.com/NerdKandev/Project-Management-System.git

    # Cài đặt Backend
    cd backend && npm install
    cp .env.example .env # Cấu hình JWT_SECRET và MONGODB_URI
    npm run dev

    # Cài đặt Frontend
    cd ../frontend && npm install
    npm run dev
    Điểm sáng kỹ thuật
        Tối ưu dữ liệu: Sử dụng Sharp.js giúp giảm dung lượng ảnh upload lên đến 70% mà vẫn giữ được độ nét.

        An toàn dữ liệu: Áp dụng Mongoose Session để xử lý Transaction phức tạp giữa Task và AuditLog.

        Trải nghiệm mượt mà: Tích hợp Socket.io giúp giảm tải việc Reload trang, tăng hiệu suất làm việc nhóm.

Phát triển bởi [Trung Hậu] - 2026