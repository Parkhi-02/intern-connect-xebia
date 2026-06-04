import { motion } from "framer-motion";
import { internships } from "../data.js";
import "../styles/internship.css";

const stages = ["Applied","Under Review","Shortlisted","Interview","Selected"];

const applied = [
  { ...internships[0], stage: 3 },
  { ...internships[1], stage: 1 },
  { ...internships[2], stage: 0, rejected: false },
  { ...internships[3], stage: 4 },
];

export default function AppliedInternships() {
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <div className="dash-head">
        <div><h1>Applied Internships</h1><p>Track each application's progress in real time.</p></div>
      </div>

      <div style={{display:"grid",gap:18}}>
        {applied.map((it, idx) => (
          <motion.div key={it.id} className="panel"
            initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:idx*0.06}}>
            <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:18}}>
              <div className="ic-logo" style={it.color ? {background:it.color} : undefined}>{it.logo}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,color:"var(--dark)"}}>{it.title}</div>
                <div style={{color:"var(--muted)",fontSize:13}}>{it.company} · {it.location}</div>
              </div>
              <span className="chip" style={{background:"rgba(37,99,235,.1)",color:"var(--primary)"}}>{stages[it.stage]}</span>
            </div>
            <div className="timeline">
              {stages.map((s, i) => (
                <div key={s} className={`tl-item ${i < it.stage ? "done" : i === it.stage ? "current" : ""}`}>
                  <h5>{s}</h5>
                  <p>{i < it.stage ? "Completed" : i === it.stage ? "In progress" : "Pending"}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
