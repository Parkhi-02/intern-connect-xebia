import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import logo from "../assets/logo.svg";
import "../styles/auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="auth-wrap">
      <div className="auth-side">
        <Link to="/" className="brand"><img src={logo} alt=""/> InternConnect</Link>
        <div className="auth-hero">
          <h2>Forgot your password? No worries — we'll get you back in.</h2>
          <p>Enter your email and we'll send a one-time code to reset your password.</p>
        </div>
        <div/>
      </div>

      <div className="auth-main">
        <motion.div className="auth-card"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/login" className="link" style={{display:"inline-flex",alignItems:"center",gap:6,fontSize:13,marginBottom:14}}>
            <ArrowLeft size={14}/> Back to login
          </Link>
          <h1>Reset password</h1>
          <p className="sub">We'll send a verification code to your email.</p>

          {sent ? (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{padding:18,background:"rgba(16,185,129,.1)",borderRadius:12,color:"var(--success)",fontSize:14,fontWeight:600}}>
              ✓ Code sent to {email}. Check your inbox.
            </motion.div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="field">
                <label>Email</label>
                <div className="field-input">
                  <Mail size={16} className="icon"/>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required/>
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block">Send OTP</button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
