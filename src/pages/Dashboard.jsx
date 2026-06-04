import { motion } from "framer-motion";
import { Briefcase, Send, Bookmark, Target } from "lucide-react";
import StatsCard from "../components/StatsCard.jsx";
import InternshipCard from "../components/InternshipCard.jsx";
import MatchScoreCard from "../components/MatchScoreCard.jsx";
import { internships } from "../data.js";
import "../styles/internship.css";

export default function Dashboard() {
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <div className="dash-head">
        <div>
          <h1>Welcome back, Jane 👋</h1>
          <p>Here's what's happening with your internship search today.</p>
        </div>
        <button className="btn btn-primary">Upload Resume</button>
      </div>

      <div className="stats-grid">
        <StatsCard icon={Briefcase} label="Recommended" value={48} trend="+12%" delay={0} />
        <StatsCard icon={Send} label="Applications" value={14} trend="+3" delay={0.06} />
        <StatsCard icon={Bookmark} label="Saved" value={9} delay={0.12} />
        <StatsCard icon={Target} label="Avg Match Score" value={84} trend="+5%" delay={0.18} />
      </div>

      <div className="dash-grid">
        <div className="panel">
          <h3>Recommended Internships</h3>
          <div style={{display:"grid",gap:16}}>
            {internships.slice(0,3).map((it, i) => (
              <InternshipCard key={it.id} data={it} delay={i*0.05}/>
            ))}
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:18}}>
          <div className="panel">
            <h3>Profile Completion</h3>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:8}}>
              <span>Almost there!</span><strong style={{color:"var(--primary)"}}>78%</strong>
            </div>
            <div className="progress"><span style={{width:"78%"}}/></div>
            <ul style={{marginTop:14,fontSize:13,color:"var(--muted)",listStyle:"none",display:"grid",gap:6}}>
              <li>✅ Basic info</li>
              <li>✅ Resume uploaded</li>
              <li>⬜ Add skills (3+)</li>
              <li>⬜ Add experience</li>
            </ul>
          </div>
          <div className="panel">
            <h3>Match Score Summary</h3>
            <div style={{display:"grid",gap:10}}>
              {internships.slice(0,4).map((it) => (
                <div key={it.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:13,color:"var(--dark)",fontWeight:600}}>{it.company}</span>
                  <MatchScoreCard score={it.match}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
