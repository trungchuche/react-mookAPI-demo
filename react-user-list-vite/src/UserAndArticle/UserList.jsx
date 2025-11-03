import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
export default function UserList() {
    const [user, setUser] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const getUsers = async () => {
        return await axios.get("http://localhost:3001/users");
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await getUsers();
                setUser(response.data);
                console.log("Users loaded:", response.data); // Debug log
            } catch (error) {
                setError("Error fetching users");
                console.error("Error fetching users:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) {
        return (
            <div style={{ padding: "20px", textAlign: "center" }}>
                <h2>Loading users...</h2>
            </div>
        );
    }
    if (error) {
        return (
            <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
                <h2>{error}</h2>
            </div>
        );
    }

    return (
        <div>
            <h1>User List</h1>
            <div>
                <Link to="/Create">
                    <button>Create New User</button>
                </Link>
            </div>
            <table>
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Actions</td>
                    </tr>
                </thead>
                <tbody>
                    {user.map((u) => (
                        <tr key={u.id}>
                            <td>{u.name}</td>
                            <td>
                                <Link to={`/edit/:userId`}>
                                    <button>Edit</button>
                                </Link>
                            </td>
                            <td>
                                <Link to={`/delete?userId=${u.id}`}>
                                    <button>Delete</button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}