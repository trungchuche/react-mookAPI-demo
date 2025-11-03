import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserList from "./UserList";
import Create from "./Create";
import EditUserArticles from "./EditUserArticles";

export default function App() {
    return (
        <BrowserRouter>
            <div style={{
                minHeight: "100vh",
                backgroundColor: "#f0f2f5",
                fontFamily: "Arial, sans-serif",
                padding: "20px"
            }}>
                <Routes>
                    <Route path="/" element={<UserList />} />
                    <Route path="/users" element={<UserList />} />  {/* Cần có route này */}
                    <Route path="/Create" element={<Create />} />
                    <Route path="/edit/:userId" element={<EditUserArticles />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}