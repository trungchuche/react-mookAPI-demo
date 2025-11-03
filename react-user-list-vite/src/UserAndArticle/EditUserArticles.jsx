import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function EditUserArticles() {
    const navigate = useNavigate();
    const { userId } = useParams();

    // States - Simplified to only name for user
    const [user, setUser] = useState({ name: "" });
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(false);

    // State for article form
    const [articleForm, setArticleForm] = useState({
        title: "",
        content: "",
        category: ""
    });
    const [editingArticle, setEditingArticle] = useState(null);
    const [showArticleForm, setShowArticleForm] = useState(false);

    // Load user và articles khi component mount
    useEffect(() => {
        if (userId) {
            fetchUserData();
            fetchUserArticles();
        }
    }, [userId]);

    // Fetch user data
    const fetchUserData = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`http://localhost:3001/users/${userId}`);
            setUser(response.data);
        } catch (error) {
            console.error("Error fetching user:", error);
            alert("Không thể tải thông tin user!");
        } finally {
            setLoading(false);
        }
    };

    // Fetch articles của user
    const fetchUserArticles = async () => {
        try {
            const response = await axios.get("http://localhost:3001/articles");
            // Lọc articles của user hiện tại
            const userArticles = response.data.filter(article =>
                article.userId === userId || article.userId === parseInt(userId)
            );
            setArticles(userArticles);
        } catch (error) {
            console.error("Error fetching articles:", error);
        }
    };

    // Xử lý thay đổi user form
    const handleUserChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    // Xử lý thay đổi article form
    const handleArticleChange = (e) => {
        setArticleForm({
            ...articleForm,
            [e.target.name]: e.target.value
        });
    };

    // Update user - Simplified to only name
    const handleUserSubmit = async (e) => {
        e.preventDefault();

        if (!user.name.trim()) {
            alert("Tên user không được để trống!");
            return;
        }

        setLoading(true);
        try {
            await axios.put(`http://localhost:3001/users/${userId}`, {
                name: user.name.trim()
            });
            alert("Cập nhật user thành công!");
        } catch (error) {
            console.error("Error updating user:", error);
            alert("Có lỗi khi cập nhật user!");
        } finally {
            setLoading(false);
        }
    };

    // Thêm hoặc update article
    const handleArticleSubmit = async (e) => {
        e.preventDefault();

        if (!articleForm.title.trim()) {
            alert("Tiêu đề không được để trống!");
            return;
        }

        try {
            const articleData = {
                title: articleForm.title.trim(),
                content: articleForm.content.trim(),
                category: articleForm.category.trim(),
                userId: userId
            };

            if (editingArticle) {
                // Update existing article
                await axios.put(`http://localhost:3001/articles/${editingArticle.id}`, articleData);
                alert("Cập nhật bài viết thành công!");
            } else {
                // Create new article
                await axios.post("http://localhost:3001/articles", articleData);
                alert("Thêm bài viết thành công!");
            }

            // Reset form và reload articles
            resetArticleForm();
            fetchUserArticles();
        } catch (error) {
            console.error("Error saving article:", error);
            alert("Có lỗi khi lưu bài viết!");
        }
    };

    // Xóa article
    const handleDeleteArticle = async (articleId, articleTitle) => {
        if (window.confirm(`Bạn có chắc muốn xóa bài viết "${articleTitle}"?`)) {
            try {
                await axios.delete(`http://localhost:3001/articles/${articleId}`);
                setArticles(articles.filter(article => article.id !== articleId));
                alert("Xóa bài viết thành công!");
            } catch (error) {
                console.error("Error deleting article:", error);
                alert("Có lỗi khi xóa bài viết!");
            }
        }
    };

    // Edit article - load data vào form
    const handleEditArticle = (article) => {
        setArticleForm({
            title: article.title,
            content: article.content || "",
            category: article.category || ""
        });
        setEditingArticle(article);
        setShowArticleForm(true);
        setActiveTab("articles");
    };

    // Reset article form
    const resetArticleForm = () => {
        setArticleForm({
            title: "",
            content: "",
            category: ""
        });
        setEditingArticle(null);
        setShowArticleForm(false);
    };

    // Show new article form
    const handleNewArticle = () => {
        resetArticleForm();
        setShowArticleForm(true);
        setActiveTab("articles");
    };

    if (loading && !user.name) {
        return (
            <div style={{ padding: "20px", textAlign: "center" }}>
                <h2>⏳ Đang tải dữ liệu...</h2>
            </div>
        );
    }

    return (
        <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
            {/* Header */}
            <div style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "8px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                marginBottom: "20px",
                textAlign: "center"
            }}>
                <h1 style={{ margin: "0 0 10px 0", color: "#333" }}>✏️ Chỉnh sửa User & Articles</h1>
                <h2 style={{ margin: "0 0 15px 0", color: "#007bff" }}>👤 {user.name}</h2>
                <button
                    onClick={() => navigate("/users")}
                    style={{
                        padding: "10px 20px",
                        backgroundColor: "#6c757d",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}
                >
                    ← Quay lại Users
                </button>
            </div>

            {/* Combined Layout - User form on left, Articles on right */}
            <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                {/* User Form - Left Side */}
                <div style={{
                    flex: "0 0 300px",
                    backgroundColor: "white",
                    padding: "20px",
                    borderRadius: "8px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                }}>
                    <h3 style={{ margin: "0 0 20px 0", color: "#333" }}>👤 Chỉnh sửa User</h3>
                    <form onSubmit={handleUserSubmit}>
                        <div style={{ marginBottom: "15px" }}>
                            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                                Tên: *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={user.name}
                                onChange={handleUserChange}
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "1px solid #ddd",
                                    borderRadius: "4px",
                                    fontSize: "14px"
                                }}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: "100%",
                                padding: "12px",
                                backgroundColor: loading ? "#6c757d" : "#28a745",
                                color: "white",
                                border: "none",
                                borderRadius: "5px",
                                cursor: loading ? "not-allowed" : "pointer",
                                fontWeight: "bold",
                                fontSize: "14px"
                            }}
                        >
                            {loading ? "⏳ Đang cập nhật..." : "💾 Cập nhật User"}
                        </button>
                    </form>
                </div>

                {/* Articles Section - Right Side */}
                <div style={{ flex: "1" }}>
                    {/* Articles Header */}
                    <div style={{
                        backgroundColor: "white",
                        padding: "20px",
                        borderRadius: "8px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                        marginBottom: "20px"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <h3 style={{ margin: 0, color: "#333" }}>📰 Articles ({articles.length})</h3>
                            <button
                                onClick={handleNewArticle}
                                style={{
                                    padding: "10px 20px",
                                    backgroundColor: "#28a745",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "5px",
                                    cursor: "pointer",
                                    fontWeight: "bold"
                                }}
                            >
                                ➕ Thêm Article
                            </button>
                        </div>
                    </div>

                    {/* Article Form */}
                    {showArticleForm && (
                        <div style={{
                            backgroundColor: "white",
                            padding: "20px",
                            borderRadius: "8px",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                            marginBottom: "20px"
                        }}>
                            <h4 style={{ margin: "0 0 15px 0", color: "#333" }}>
                                {editingArticle ? "✏️ Chỉnh sửa Article" : "➕ Thêm Article mới"}
                            </h4>
                            <form onSubmit={handleArticleSubmit}>
                                <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
                                    <div style={{ flex: "2" }}>
                                        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                                            Tiêu đề: *
                                        </label>
                                        <input
                                            type="text"
                                            name="title"
                                            value={articleForm.title}
                                            onChange={handleArticleChange}
                                            style={{
                                                width: "100%",
                                                padding: "10px",
                                                border: "1px solid #ddd",
                                                borderRadius: "4px"
                                            }}
                                            required
                                        />
                                    </div>

                                    <div style={{ flex: "1" }}>
                                        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                                            Danh mục:
                                        </label>
                                        <select
                                            name="category"
                                            value={articleForm.category}
                                            onChange={handleArticleChange}
                                            style={{
                                                width: "100%",
                                                padding: "10px",
                                                border: "1px solid #ddd",
                                                borderRadius: "4px"
                                            }}
                                        >
                                            <option value="">-- Chọn --</option>
                                            <option value="technology">Công nghệ</option>
                                            <option value="business">Kinh doanh</option>
                                            <option value="lifestyle">Phong cách sống</option>
                                            <option value="education">Giáo dục</option>
                                        </select>
                                    </div>
                                </div>

                                <div style={{ marginBottom: "15px" }}>
                                    <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                                        Nội dung:
                                    </label>
                                    <textarea
                                        name="content"
                                        value={articleForm.content}
                                        onChange={handleArticleChange}
                                        rows={4}
                                        style={{
                                            width: "100%",
                                            padding: "10px",
                                            border: "1px solid #ddd",
                                            borderRadius: "4px",
                                            resize: "vertical"
                                        }}
                                    />
                                </div>

                                <div style={{ display: "flex", gap: "10px" }}>
                                    <button
                                        type="submit"
                                        style={{
                                            padding: "10px 20px",
                                            backgroundColor: editingArticle ? "#007bff" : "#28a745",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "5px",
                                            cursor: "pointer",
                                            fontWeight: "bold"
                                        }}
                                    >
                                        {editingArticle ? "💾 Cập nhật" : "✅ Thêm mới"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={resetArticleForm}
                                        style={{
                                            padding: "10px 20px",
                                            backgroundColor: "#6c757d",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "5px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        ❌ Hủy
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Articles Table */}
                    <div style={{
                        backgroundColor: "white",
                        borderRadius: "8px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                        overflow: "hidden"
                    }}>
                        {articles.length === 0 ? (
                            <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>
                                📝 User này chưa có bài viết nào
                            </div>
                        ) : (
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                    <tr style={{ backgroundColor: "#007bff", color: "white" }}>
                                        <th style={{ padding: "12px", textAlign: "left", fontSize: "14px" }}>ID</th>
                                        <th style={{ padding: "12px", textAlign: "left", fontSize: "14px" }}>Tiêu đề</th>
                                        <th style={{ padding: "12px", textAlign: "center", fontSize: "14px" }}>Danh mục</th>
                                        <th style={{ padding: "12px", textAlign: "left", fontSize: "14px" }}>Nội dung</th>
                                        <th style={{ padding: "12px", textAlign: "center", fontSize: "14px" }}>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {articles.map((article, index) => (
                                        <tr
                                            key={article.id}
                                            style={{
                                                backgroundColor: index % 2 === 0 ? "#f8f9fa" : "#ffffff",
                                                borderBottom: "1px solid #dee2e6"
                                            }}
                                        >
                                            <td style={{ padding: "12px", fontSize: "14px", color: "#666" }}>
                                                #{article.id}
                                            </td>
                                            <td style={{ padding: "12px", fontSize: "14px" }}>
                                                <strong>{article.title}</strong>
                                            </td>
                                            <td style={{ padding: "12px", textAlign: "center" }}>
                                                {article.category && (
                                                    <span style={{
                                                        padding: "4px 8px",
                                                        backgroundColor: "#e3f2fd",
                                                        color: "#1976d2",
                                                        borderRadius: "12px",
                                                        fontSize: "12px",
                                                        fontWeight: "bold"
                                                    }}>
                                                        {article.category}
                                                    </span>
                                                )}
                                            </td>
                                            <td style={{
                                                padding: "12px",
                                                fontSize: "14px",
                                                color: "#666",
                                                maxWidth: "200px"
                                            }}>
                                                {article.content ? (
                                                    article.content.length > 80
                                                        ? `${article.content.substring(0, 80)}...`
                                                        : article.content
                                                ) : "-"}
                                            </td>
                                            <td style={{ padding: "12px", textAlign: "center" }}>
                                                <button
                                                    onClick={() => handleEditArticle(article)}
                                                    style={{
                                                        padding: "6px 10px",
                                                        backgroundColor: "#007bff",
                                                        color: "white",
                                                        border: "none",
                                                        borderRadius: "4px",
                                                        cursor: "pointer",
                                                        marginRight: "5px",
                                                        fontSize: "12px"
                                                    }}
                                                >
                                                    ✏️
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteArticle(article.id, article.title)}
                                                    style={{
                                                        padding: "6px 10px",
                                                        backgroundColor: "#dc3545",
                                                        color: "white",
                                                        border: "none",
                                                        borderRadius: "4px",
                                                        cursor: "pointer",
                                                        fontSize: "12px"
                                                    }}
                                                >
                                                    🗑️
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}