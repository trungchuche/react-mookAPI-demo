# 📚 React User & Articles Management System

Ứng dụng quản lý Users và Articles sử dụng React, Axios, và JSON Server.

## 🚀 Features

- ✅ **User Management**: Xem, thêm, sửa, xóa users
- ✅ **Articles Management**: Quản lý bài viết của từng user
- ✅ **CRUD Operations**: Full Create, Read, Update, Delete
- ✅ **Relational Data**: Articles được gắn với Users qua userId
- ✅ **Modern UI**: Giao diện đẹp, responsive với table layout
- ✅ **Form Validation**: Validate input với alerts
- ✅ **Routing**: React Router DOM để điều hướng

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **HTTP Client**: Axios
- **Routing**: React Router DOM v6
- **Backend**: JSON Server (Mock API)
- **Styling**: Inline CSS (Modern & Clean)

## 📦 Installation

```bash
# Clone repository
git clone <your-repo-url>
cd react-axios/react-user-list-vite

# Install dependencies
npm install

# Install JSON Server globally (nếu chưa có)
npm install -g json-server
```

## 🎯 Usage

### 1. Start JSON Server (Terminal 1)
```bash
json-server --watch dbmoi.json --port 3001
```

API sẽ chạy tại: `http://localhost:3001`

### 2. Start React App (Terminal 2)
```bash
npm run dev
```

App sẽ chạy tại: `http://localhost:5173`

## 📁 Project Structure

```
react-user-list-vite/
├── src/
│   ├── UserAndArticle/          # Main application
│   │   ├── App.jsx              # Router component
│   │   ├── UserList.jsx         # List all users
│   │   ├── Create.jsx           # Create new user
│   │   └── EditUserArticles.jsx # Edit user & manage articles
│   └── main.jsx                 # Entry point
├── dbmoi.json                   # Database (JSON Server)
└── public/
    └── uploads/                 # Uploaded files
```

## 🎨 Features Detail

### User Management
- Xem danh sách tất cả users
- Thêm user mới (chỉ cần tên)
- Sửa tên user
- Xóa user (có confirm)

### Articles Management
- Xem tất cả articles của một user
- Thêm article mới cho user
- Sửa article (title, content, category)
- Xóa article (có confirm)
- Hiển thị dạng table với đầy đủ thông tin

### UI/UX
- Layout 2 cột: User form bên trái, Articles table bên phải
- Table responsive với alternating colors
- Form validation và error handling
- Loading states và success alerts

## 🔌 API Endpoints

```
GET    /users           - Lấy tất cả users
GET    /users/:id       - Lấy user theo ID
POST   /users           - Tạo user mới
PUT    /users/:id       - Cập nhật user
DELETE /users/:id       - Xóa user

GET    /articles        - Lấy tất cả articles
GET    /articles/:id    - Lấy article theo ID
POST   /articles        - Tạo article mới
PUT    /articles/:id    - Cập nhật article
DELETE /articles/:id    - Xóa article
```

## 📊 Database Schema

### Users
```json
{
  "id": "1",
  "name": "Tuan Anh"
}
```

### Articles
```json
{
  "id": "1",
  "title": "Học React cơ bản",
  "content": "Nội dung bài viết...",
  "category": "technology",
  "userId": "1"
}
```

## 🎓 Learning Points

Project này giúp bạn học:
- ✅ React Hooks (useState, useEffect)
- ✅ Axios để call API
- ✅ React Router DOM v6
- ✅ CRUD operations
- ✅ State management
- ✅ Component composition
- ✅ Async/Await patterns
- ✅ RESTful API concepts

## 📝 React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
