import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Wallet, Clock, Briefcase, Bookmark, CheckCircle2, XCircle } from "lucide-react";
import MatchScoreCard from "../components/MatchScoreCard.jsx";
import { internships } from "../data.js";
import "../styles/internship.css";

export default function InternshipDetails() {
  const { id } = useParams();
  const it = internships.find(x => x.id === id) || internships[0];

  return (
    <motion.section className="container detail-wrap" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
      <div className="detail-card">
        <div className="detail-head">
          <div className="ic-logo" style={it.color ? {background: it.color} : undefined}>{it.logo}</div>
          <div style={{flex:1}}>
            <h1>{it.title}</h1>
            <div className="meta">{it.company}</div>
            <div className="ic-meta" style={{marginTop:10}}>
              <span><MapPin size={14}/> {it.location}</span>
              <span><Briefcase size={14}/> {it.workType}</span>
              <span><Clock size={14}/> {it.duration}</span>
              <span><Wallet size={14}/> {it.stipend}</span>
            </div>
          </div>
          <MatchScoreCard score={it.match}/>
        </div>

        <div className="detail-section">
          <h3>About the role</h3>
          <p style={{color:"var(--muted)",lineHeight:1.7}}>{it.description}</p>
        </div>

        <div className="detail-section">
          <h3>Required Skills</h3>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {it.skills.map(s => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>

        <div className="detail-section" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          <div>
            <h3 style={{color:"var(--success)"}}><CheckCircle2 size={16} style={{verticalAlign:"middle"}}/> Matched Skills</h3>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:8}}>
              {it.matched.map(s => <span key={s} className="chip" style={{background:"rgba(16,185,129,.1)",color:"var(--success)"}}>{s}</span>)}
            </div>
          </div>
          <div>
            <h3 style={{color:"var(--danger)"}}><XCircle size={16} style={{verticalAlign:"middle"}}/> Skills to Learn</h3>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:8}}>
              {it.missing.map(s => <span key={s} className="chip" style={{background:"rgba(239,68,68,.1)",color:"var(--danger)"}}>{s}</span>)}
            </div>
          </div>
        </div>
      </div>

      <aside className="detail-side">
        <div className="detail-card">
          <h3 style={{marginBottom:14}}>Apply</h3>
          <button className="btn btn-primary btn-block" style={{marginBottom:10}}>Apply Now</button>
          <button className="btn btn-outline btn-block"><Bookmark size={16}/> Save Internship</button>
        </div>
        <div className="detail-card">
          <h3>About {it.company}</h3>
          <p style={{color:"var(--muted)",fontSize:14,lineHeight:1.6}}>A world-class team building products loved by millions. Strong mentorship and learning culture for interns.</p>
          <Link to="/internships" className="link" style={{display:"inline-block",marginTop:12}}>← Back to all internships</Link>
        </div>
      </aside>
    </motion.section>
  );
}
