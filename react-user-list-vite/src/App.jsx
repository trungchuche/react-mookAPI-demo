import { use, useEffect, useState } from 'react';
import axios from 'axios';
import "./UserList.css";

export default function App() {
  const [users, setUsers] = useState([]);


  useEffect(() => {
    // Gọi API lấy danh sách người dùng khi component được mount
    axios
      .get("http://localhost:3001/users")
      .then((res) => {
        setUsers(res.data); // Lưu dữ liệu vào state
      })
      .catch((err) => {
        console.error("Lỗi khi gọi API:", err); // In lỗi nếu API thất bại
      });
  }, []);

  return (
    <div className='user-list-container'>
      <div className='user-list-car'>
        <h1 className='user-list-title'>
          <span className="title-icon">📋</span> {/* Icon tiêu đề */}
          Danh Sách Người Dùng
        </h1>

        <div className='user-list-content'>
          {users.length > 0 ? (
            <ul className='user-list'>
              {users.map((user) => (
                <li key={user.id} className='user-item'>
                  <div className='user-avatar'>
                    <span className='avatar-icon'>👤</span>
                  </div>
                  <div className='user-info'>
                    <h3 className='user-name'>{user.name}</h3>
                    <p className='user-birthday'>Sinh năm {user.birthday}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            // neu khong co nguoi dung hien thi thong bao
            <div className="loading">
              <div className="loading-spinner"></div> {/* Vòng tròn quay */}
              <p>Đang tải danh sách người dùng...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}