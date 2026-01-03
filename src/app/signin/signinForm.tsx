"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignInForm() {
  const [email, setEmail] = useState("demo@theloserpool.com");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        const res = await signIn("credentials", { email, password, redirect: true, callbackUrl: "/standings" });
        if ((res as any)?.error) setError("Invalid credentials");
      }}
    >
      <div style={{display:"grid", gap:10, maxWidth:420}}>
        <label>
          <div className="muted" style={{marginBottom:6}}>Email</div>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email"
            style={{width:"100%", padding:10, borderRadius:12, border:"1px solid #1f232a", background:"#0b0c10", color:"#e8eaed"}} />
        </label>
        <label>
          <div className="muted" style={{marginBottom:6}}>Password</div>
          <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password"
            style={{width:"100%", padding:10, borderRadius:12, border:"1px solid #1f232a", background:"#0b0c10", color:"#e8eaed"}} />
        </label>
        <button type="submit"
          style={{padding:10, borderRadius:12, border:"1px solid #1f232a", background:"#121318", color:"#e8eaed", cursor:"pointer"}}>
          Sign in
        </button>
        {error && <div style={{color:"#ff6b6b"}}>{error}</div>}
      </div>
    </form>
  );
}
