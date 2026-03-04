"use client";
import { useState } from "react";
import API from "../../lib/api";
import { useRouter } from "next/navigation";
import { useAuth } from "../../lib/auth";

export default function Login() {
    const [form, setForm] = useState({});
    const router = useRouter();
    const {setUser} = useAuth();

    const submit = async () => {
        await API.post("/auth/login", form);
        setUser(true);
        router.push("/dashboard");
    };
    
    return (
        <div className="auth-card">
            <h2>Login</h2>
            <input placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})}/>
            <input placeholder="Password" type="password" onChange={(e)=>setForm({...form, password:e.target.value})}/>
            <button onClick={submit}>Login</button>
        </div>
    );
}