"use client";

import { useAuth } from "../../lib/auth";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import API from "../../lib/api";

const statusColours = {
    not_started: "status-not_started",
    in_progress: "status-in_progress",
    completed: "status-completed",
    backlog: "status-backlog",
    escalated: "status-escalated",
};

export default function Dashboard() {
    const { user, loading, logout } = useAuth();
    const router = useRouter();

    const [todos, setTodos] = useState([]);
    const [form, setForm] = useState({});

    useEffect(() => {
        if (!loading && !user) router.push("/");
    }, [user, loading]);

    const fetchTodos = async () => {
        const res = await API.get("/todos");
        setTodos(res.data);
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const createTodo = async () => {
        if (!form.title) return;

        if (form.deadline && form.startDate && form.deadline < form.startDate) {
            alert("Deadline cannot be before start date");
            return;
        }
        await API.post("/todos", form);
        setForm({
            title: "",
            description: "",
            startDate: "",
            deadline: "",
            status: "not_started",
        });

        fetchTodos();
    };

    const updateStatus = async (id, status) => {
        await API.put(`/todos/${id}`, { status });
        fetchTodos();
    };

    const deleteTodo = async (id) => {
        await API.delete(`/todos/${id}`);
        fetchTodos();
    };

    const handleLogout = async () => {
        await logout();
        router.push("/");
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Dashboard</h1>
            <button
                style={{width:"120px"}}
                onClick={handleLogout}
                >
                Logout
            </button>
            </div>
            <div className="task-form">
                <h2>Create Task</h2>
                <input
                placeholder="Title"
                onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                }
                />

            <textarea
                placeholder="Description"
                onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                }
                />

            <input
                type="date"
                placeholder="Task starting Date"
                onChange={(e) =>
                    setForm({ ...form, startDate: e.target.value })
                }
                />

            <input
                type="date"
                placeholder="Target Date"
                onChange={(e) =>
                    setForm({ ...form, deadline: e.target.value })
                }
                />

            <select
                value={form.status}
                onChange={(e) =>
                    updateStatus({ ...form, status: e.target.value })
                }
                >
                <option value="not_started">Not Started</option>
                <option value="in_progress">In Progress</option>
            </select>

            <button onClick={createTodo}>Create Todo</button>
            </div>
            
            <div>
                {todos.map((todo) => (
                <div key={todo._id}
                className={`task-card status-${todo.status}`}
                >
                    <h3>{todo.title}</h3>
                    <p>{todo.description}</p>
                    <div className="badges">
                        <span className="badge">{todo.status}</span>
                    </div>
                    <p>Start Date: {todo.startDate? new Date(todo.startDate).toLocaleDateString():"-"}</p>
                    <p>Deadline: {todo.deadline? new Date(todo.deadline).toLocaleDateString():"-"}</p>
                    <select
                        value={todo.status}
                        onChange={(e) =>
                            updateStatus(todo._id, e.target.value)
                        }
                        >
                        <option value="not_started">Not Started</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="backlog">Backlog</option>
                    </select>

                    <button
                        className="delete-btn"
                        onClick={()=>deleteTodo(todo._id)}
                    >
                        Delete
                    </button>
                </div>
            ))}
            </div>
        </div>
    );
}