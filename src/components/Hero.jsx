import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

const card = (delay) => ({
  initial: { opacity: 0, y: 20, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay, duration: 0.5, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="hero-eyebrow">
            <Sparkles size={14} /> AI-Powered Resume Matching
          </span>
          <h1>
            Find Internships That <span className="grad">Match Your Skills</span>
          </h1>
          <p>Upload your resume and discover opportunities tailored to your profile. Stop scrolling endless listings — let the right roles find you.</p>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary">
              Get Started <ArrowRight size={16} />
            </Link>
            <Link to="/internships" className="btn btn-outline">Browse Internships</Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><strong>12K+</strong><span>Internships</span></div>
            <div className="hero-stat"><strong>3.2K+</strong><span>Companies</span></div>
            <div className="hero-stat"><strong>95%</strong><span>Match Rate</span></div>
          </div>
        </motion.div>

        <div className="hero-art" aria-hidden>
          <motion.div className="hero-card c1" {...card(0.15)}>
            <div className="row">
              <div className="logo">G</div>
              <div>
                <div className="title">Frontend Intern</div>
                <div className="sub">Google · Remote</div>
              </div>
            </div>
            <div className="match"><span style={{width:"92%"}} /></div>
            <div style={{marginTop:8,fontSize:12,color:"#10B981",fontWeight:700}}>92% Match</div>
          </motion.div>
          <motion.div className="hero-card c2" {...card(0.3)}>
            <div className="row">
              <div className="logo" style={{background:"linear-gradient(135deg,#7C3AED,#EC4899)"}}>M</div>
              <div>
                <div className="title">ML Engineer Intern</div>
                <div className="sub">Meta · Hybrid</div>
              </div>
            </div>
            <div className="match"><span style={{width:"78%"}} /></div>
            <div style={{marginTop:8,fontSize:12,color:"#F59E0B",fontWeight:700}}>78% Match</div>
          </motion.div>
          <motion.div className="hero-card c3" {...card(0.45)}>
            <div className="row">
              <div className="logo" style={{background:"linear-gradient(135deg,#10B981,#06B6D4)"}}>S</div>
              <div>
                <div className="title">UI/UX Design Intern</div>
                <div className="sub">Stripe · On-site</div>
              </div>
            </div>
            <div className="match"><span style={{width:"85%"}} /></div>
            <div style={{marginTop:8,fontSize:12,color:"#10B981",fontWeight:700}}>85% Match</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
