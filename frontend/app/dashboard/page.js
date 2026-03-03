"use client";

import { useAuth } from "../../lib/auth";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import API from "../../lib/api";

const statusColours = {
    not_started: "gray",
    in_progress: "blue",
    completed: "green",
    backlog: "yellow",
    escalaed: "red",
};

export default function Dashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();

    const [todos, setTodos] = useState([]);
    const [form, setForm] = useState({});

    useEffect(() => {
        if (!loading && !user) router.push("/login");
    }, [user, loading]);

    const fetchTodos = async () => {
        const res = await API.get("/todos");
        setTodos(res.data);
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const createTodo = async () => {
        await API.post("/todos", form);
        fetchTodos();
    };

    const updateStatus = async (id, status) => {
        await API.patch(`/todos/${id}`, { status });
        fetchTodos();
    };

    return (
        <div>
            <h1>Dashboard</h1>

            <input
                placeholder="Title"
                onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                }
                />

            <input
                placeholder="Description"
                onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                }
                />

            <input
                placeholder="date"
                onChange={(e) =>
                    setForm({ ...form, startDate: e.target.value })
                }
                />

            <input
                placeholder="date"
                onChange={(e) =>
                    setForm({ ...form, deadline: e.target.value })
                }
                />

            <select
                onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                }
                >
                <option value="not_started">Not Started</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="backlog">Backlog</option>
            </select>

            <button onClick={createTodo}>Create Todo</button>

            <hr />

            {todos.map((todo) => (
                <div key={todo._id}
                style={{
                    border: "1px solid",
                    margin: 10,
                    padding: 10,
                    backgroundColor: statusColours[todo.status],
                    color: "white",
                }}
                >
                    <h3>{todo.title}</h3>
                    <p>{todo.description}</p>
                    <p>Status: {todo.status}</p>
                    <p>Start Date: {todo.startDate?.slice(0, 10)}</p>
                    <p>Deadline: {todo.deadline?.slice(0, 10)}</p>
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
                </div>
            ))}
        </div>
    );
}