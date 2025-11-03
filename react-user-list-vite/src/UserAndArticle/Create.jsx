import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Create() {
    const navigate = useNavigate();
    // Khởi tạo state với giá trị mặc định thay vì undefined
    const [user, setUser] = useState({ name: "" });

    // call api để create theo input
    const createUser = async (user) => {
        return await axios.post("http://localhost:3001/users", user);
    };

    // hàm xử lý thay đổi input
    const handleUserChange = (e) => {
        setUser({
            ...user,
            name: e.target.value
        });
    };

    // hàm xử lý submit form
    const handleSubmit = (e) => {
        e.preventDefault();

        // validate
        if (!user.name || !user.name.trim()) {
            alert("Name is required");
            return;
        }

        createUser(user)
            .then((res) => {
                alert("User created successfully!");
                setUser({ name: "" }); // reset form
                // Chuyển về UserList sau khi tạo thành công
                navigate("/users");
            })
            .catch((err) => {
                console.error("Error creating user:", err);
                alert("Failed to create user.");
            });
    };

    return (
        <div>
            <h1>Create User</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Name:
                    <input
                        type="text"
                        value={user.name}
                        onChange={handleUserChange}
                    />
                </label>
                <button type="submit">Create</button>
            </form>
        </div>
    );
}