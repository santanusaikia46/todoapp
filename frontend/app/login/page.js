"use client";
import { useState } from "react";
import API from "../../lib/api";
import { useRouter } from "next/navigation";

export default function Login() {
    const [form, setForm] = useState({});
    const router = useRouter();

    const submit = async () => {
        await API.post("/auth/login", form);
        router.push("/");
    };
    
    return (
        <div>
            <h1>Login</h1>
            <input placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})}/>
            <input placeholder="Password" type="password" onChange={(e)=>setForm({...form, password:e.target.value})}/>
            <button onClick={submit}>Login</button>
        </div>
    );
}