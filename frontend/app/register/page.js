"use client";
import { useState } from "react";
import API from "../../lib/api";
import { useRouter } from "next/navigation";

export default function Register() {
    const [form, setForm] = useState({});
    const router = useRouter();

    const submit = async () => {
        await API.post("/auth/register", form);
        router.push("/");
    };

    return (
        <div>
            <h1>Register</h1>
            <input placeholder="Name" onChange={(e)=>setForm({...form, name:e.target.value})}/>
            <input placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})}/>
            <input placeholder="Password" type="password" onChange={(e)=>setForm({...form, password:e.target.value})}/>
            <button onClick={submit}>Register</button>
        </div>

    );
}