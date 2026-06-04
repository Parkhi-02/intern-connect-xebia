import { motion } from "framer-motion";
import { Code2, Server, Layers, Brain, BarChart3, Palette, Shield, Cloud, UserPlus, FileUp, Sparkles, Send, BadgeCheck, Target, Rocket, Trophy } from "lucide-react";
import Hero from "../components/Hero.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import InternshipCard from "../components/InternshipCard.jsx";
import { internships, categories } from "../data.js";
import "../styles/home.css";

const categoryIcons = [Code2, Server, Layers, Brain, BarChart3, Palette, Shield, Cloud];
const steps = [
  { icon: UserPlus, t: "Create Account", d: "Sign up in 60 seconds." },
  { icon: FileUp, t: "Upload Resume", d: "We parse your skills automatically." },
  { icon: Sparkles, t: "Skill Matching", d: "AI scores every role for you." },
  { icon: Send, t: "Apply Internship", d: "One-click applications with tracking." },
];
const why = [
  { icon: BadgeCheck, t: "Resume-Based Matching", d: "Roles ranked by real fit, not keywords." },
  { icon: Target, t: "Personalized Recommendations", d: "Daily picks tuned to your goals." },
  { icon: Rocket, t: "Easy Applications", d: "Apply across companies in one click." },
  { icon: Trophy, t: "Recruiter Ranking", d: "Stand out with skill verification." },
];

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Hero />
      <SearchBar />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Explore Categories</h2>
            <p>Discover internships across the most in-demand fields.</p>
          </div>
          <div className="categories">
            {categories.map((c, i) => (
              <CategoryCard key={c.title} icon={categoryIcons[i]} title={c.title} count={c.count} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-head">
            <h2>Featured Internships</h2>
            <p>Hand-picked openings from top companies, ranked by match score.</p>
          </div>
          <div className="featured-grid">
            {internships.slice(0, 6).map((it, i) => (
              <InternshipCard key={it.id} data={it} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{background:"#fff"}}>
        <div className="container">
          <div className="section-head">
            <h2>How It Works</h2>
            <p>From resume to offer in four simple steps.</p>
          </div>
          <div className="how-steps">
            {steps.map((s, i) => (
              <motion.div key={i} className="step"
                initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1,duration:0.4}}>
                <div className="step-num">{i + 1}</div>
                <s.icon size={22} style={{color:"var(--accent)",marginBottom:8}} />
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Why Choose InternConnect</h2>
            <p>Built for students. Loved by recruiters.</p>
          </div>
          <div className="why-grid">
            {why.map((w, i) => (
              <motion.div key={i} className="why-card"
                initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.08,duration:0.4}}>
                <div className="why-icon"><w.icon size={22} /></div>
                <h4>{w.t}</h4>
                <p>{w.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <motion.div className="cta-band"
            initial={{opacity:0,scale:0.96}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:0.5}}>
            <h3>Ready to land your dream internship?</h3>
            <p>Join 50,000+ students already matched with their perfect role.</p>
            <a href="/register" className="btn">Get Started — It's Free</a>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
