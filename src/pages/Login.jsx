import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";
import logo from "../assets/logo.svg";
import "../styles/auth.css";

export default function Login() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [err, setErr] = useState({});
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email.";
    if (form.password.length < 6) next.password = "Password too short.";
    setErr(next);
    if (Object.keys(next).length === 0) nav("/dashboard");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-side">
        <Link to="/" className="brand"><img src={logo} alt=""/> InternConnect</Link>
        <div className="auth-hero">
          <h2>Welcome back. Your next internship is one click away.</h2>
          <p>Sign in to access AI-matched roles, track applications, and stand out to top recruiters.</p>
        </div>
        <ul className="auth-feats">
          <li><Sparkles size={16}/> AI-powered match scoring</li>
          <li><BadgeCheck size={16}/> Verified companies only</li>
          <li><ShieldCheck size={16}/> Your data stays private</li>
        </ul>
      </div>

      <div className="auth-main">
        <motion.div className="auth-card"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1>Sign in</h1>
          <p className="sub">Welcome back! Please enter your details.</p>

          <form onSubmit={submit}>
            <div className="field">
              <label>Email</label>
              <div className="field-input">
                <Mail size={16} className="icon" />
                <input type="email" placeholder="you@example.com" value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})} />
              </div>
              {err.email && <div className="field-error">{err.email}</div>}
            </div>
            <div className="field">
              <label>Password</label>
              <div className="field-input">
                <Lock size={16} className="icon" />
                <input type={show ? "text" : "password"} placeholder="••••••••" value={form.password}
                  onChange={(e) => setForm({...form, password: e.target.value})} />
                <button type="button" className="toggle" onClick={() => setShow(!show)}>
                  {show ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
              {err.password && <div className="field-error">{err.password}</div>}
            </div>

            <div className="field-row">
              <label className="checkbox">
                <input type="checkbox" checked={form.remember}
                  onChange={(e) => setForm({...form, remember: e.target.checked})} />
                Remember me
              </label>
              <Link to="/forgot-password" className="link">Forgot password?</Link>
            </div>

            <button type="submit" className="btn btn-primary btn-block">Sign in</button>

            <div className="divider">OR</div>

            <button type="button" className="google-btn">
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.5 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.3 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c10.5 0 19.5-7.6 20-19.5 0-1.4-.2-2.7-.4-4z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 7.3 29.3 5 24 5 16.3 5 9.7 9 6.3 14.7z"/><path fill="#4CAF50" d="M24 43c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-1.9 1.4-4.4 2.4-7.2 2.4-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.5 38.9 16.2 43 24 43z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.2-.1-2.4-.4-3.5z"/></svg>
              Continue with Google
            </button>
          </form>

          <div className="auth-foot">Don't have an account? <Link to="/register" className="link">Sign up</Link></div>
        </motion.div>
      </div>
    </div>
  );
}
