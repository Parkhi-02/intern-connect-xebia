import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, MapPin, Eye, EyeOff } from "lucide-react";
import logo from "../assets/logo.svg";
import "../styles/auth.css";

const rules = [
  { t: "8+ characters", fn: (p) => p.length >= 8 },
  { t: "Uppercase", fn: (p) => /[A-Z]/.test(p) },
  { t: "Lowercase", fn: (p) => /[a-z]/.test(p) },
  { t: "Number", fn: (p) => /\d/.test(p) },
  { t: "Special char", fn: (p) => /[^A-Za-z0-9]/.test(p) },
];

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", location: "", terms: false });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState({});
  const nav = useNavigate();

  const score = useMemo(() => rules.reduce((n, r) => n + (r.fn(form.password) ? 1 : 0), 0), [form.password]);
  const strength = ["Very Weak","Weak","Fair","Good","Strong","Excellent"][score];
  const colors = ["#EF4444","#EF4444","#F59E0B","#F59E0B","#10B981","#10B981"];

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email.";
    if (score < 5) next.password = "Password must meet all rules.";
    if (form.password !== form.confirm) next.confirm = "Passwords do not match.";
    if (!form.location.trim()) next.location = "Location required.";
    if (!form.terms) next.terms = "You must accept terms.";
    setErr(next);
    if (Object.keys(next).length === 0) nav("/dashboard");
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  return (
    <div className="auth-wrap">
      <div className="auth-side">
        <Link to="/" className="brand"><img src={logo} alt=""/> InternConnect</Link>
        <div className="auth-hero">
          <h2>Create your account and meet your next opportunity.</h2>
          <p>Join 50,000+ students already matched with top internships.</p>
        </div>
        <div />
      </div>

      <div className="auth-main">
        <motion.div className="auth-card"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1>Create account</h1>
          <p className="sub">It only takes a minute.</p>

          <form onSubmit={submit}>
            <div className="field">
              <label>Full Name</label>
              <div className="field-input">
                <User size={16} className="icon"/>
                <input value={form.name} onChange={set("name")} placeholder="Jane Doe"/>
              </div>
              {err.name && <div className="field-error">{err.name}</div>}
            </div>
            <div className="field">
              <label>Email</label>
              <div className="field-input">
                <Mail size={16} className="icon"/>
                <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com"/>
              </div>
              {err.email && <div className="field-error">{err.email}</div>}
            </div>
            <div className="field">
              <label>Password</label>
              <div className="field-input">
                <Lock size={16} className="icon"/>
                <input type={show ? "text" : "password"} value={form.password} onChange={set("password")} placeholder="••••••••"/>
                <button type="button" className="toggle" onClick={() => setShow(!show)}>
                  {show ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
              {form.password && (
                <div className="strength">
                  <div className="strength-bar"><span style={{width: `${(score/5)*100}%`, background: colors[score]}}/></div>
                  <div className="strength-label" style={{color: colors[score]}}>
                    {strength} · {rules.filter(r => !r.fn(form.password)).map(r => r.t).join(", ") || "All requirements met"}
                  </div>
                </div>
              )}
              {err.password && <div className="field-error">{err.password}</div>}
            </div>
            <div className="field">
              <label>Confirm Password</label>
              <div className="field-input">
                <Lock size={16} className="icon"/>
                <input type={show ? "text" : "password"} value={form.confirm} onChange={set("confirm")} placeholder="••••••••"/>
              </div>
              {err.confirm && <div className="field-error">{err.confirm}</div>}
            </div>
            <div className="field">
              <label>Location</label>
              <div className="field-input">
                <MapPin size={16} className="icon"/>
                <input value={form.location} onChange={set("location")} placeholder="Bangalore, India"/>
              </div>
              {err.location && <div className="field-error">{err.location}</div>}
            </div>

            <div className="field-row" style={{marginTop:14}}>
              <label className="checkbox">
                <input type="checkbox" checked={form.terms} onChange={set("terms")}/>
                I agree to the <Link to="/terms" className="link">Terms</Link>
              </label>
            </div>
            {err.terms && <div className="field-error" style={{marginTop:-12,marginBottom:10}}>{err.terms}</div>}

            <button type="submit" className="btn btn-primary btn-block">Create account</button>

            <div className="divider">OR</div>
            <button type="button" className="google-btn">Continue with Google</button>
          </form>

          <div className="auth-foot">Already have an account? <Link to="/login" className="link">Sign in</Link></div>
        </motion.div>
      </div>
    </div>
  );
}
