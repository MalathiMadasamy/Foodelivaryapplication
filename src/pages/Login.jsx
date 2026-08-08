import { useState } from "react";

export default function Login({ onLogin, setPage }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [isRegister, setIsRegister] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    onLogin({ name: form.name || "Food Lover", email: form.email || "user@example.com" });
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-brand"><span className="brand-mark">Q</span><h2>QuickBite</h2></div>
        <span className="eyebrow">{isRegister ? "JOIN US" : "WELCOME BACK"}</span>
        <h1>{isRegister ? "Create your account" : "Login to continue"}</h1>
        <p>{isRegister ? "Create an account and start ordering." : "Your favourite meals are waiting."}</p>
        <form onSubmit={submit}>
          {isRegister && <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />}
          <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
          <input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
          <button className="primary-btn full">{isRegister ? "Create Account" : "Login"}</button>
        </form>
        <button className="switch-auth" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? "Already have an account? Login" : "New to QuickBite? Create account"}
        </button>
        <button className="back-link" onClick={() => setPage("home")}>← Back to home</button>
      </div>
    </main>
  );
}