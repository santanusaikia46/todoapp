// "use client";
// import { useEffect, useState } from "react";
// import API from "../lib/api";

// export default function Home() {
//   const [todos, setTodos] = useState<Array<{ id: string; _id: string; title: string; completed: boolean }>>([]);
//   const [title, setTitle] = useState("");

//   const fetchTodos = async () => {
//     const {data} = await API.get("/todos");
//     setTodos(data);
//   };

//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   const addTodo = async () => {
//     await API.post("/todos", { title });
//     setTitle("");
//     fetchTodos();
//   };

//   const toggle = async (id) => {
//     await API.put(`/todos/${id}`);
//     fetchTodos();
//   };

//   const remove = async (id) => {
//     await API.delete(`/todos/${id}`);
//     fetchTodos();
//   };

//   return (
//     <div>
//       <h1>Todo List</h1>
//       <input value={title} onChange={(e)=>setTitle(e.target.value)} />
//       <button onClick={addTodo}>Add</button>

//       {todos.map(todo=>(
//         <div key={todo.id}>
//           <span onClick={()=>toggle(todo._id)}>
//             {todo.completed ? "✔️" : "❌"}{todo.title}
//           </span>
//           <button onClick={()=>remove(todo._id)}>Delete</button>
//         </div>

//       ))}
//     </div>
//   );
// }


"use client";

import Link from "next/link";
import { useAuth } from "../lib/auth";
import Dashboard from "./dashboard/page";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import loadConfig from "next/dist/server/config";

export default function Home() {
  const {user, loading} = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push("/dashboard");
  }, [user]);

  if (loading) return <div>Loading...</div>;

  if (!user) 
    return (
      <div>
        <h1>Todo App</h1>

        <Link href="/login"><button>Login</button></Link>
        <Link href="/register"><button>Register</button></Link>

      </div>
    );
    
  return <Dashboard />;
  
}
