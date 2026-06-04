import { motion } from "framer-motion";
import { Edit3, MapPin, GraduationCap, Briefcase } from "lucide-react";
import ResumeUpload from "../components/ResumeUpload.jsx";
import "../styles/internship.css";

const skills = ["React","TypeScript","Node.js","PostgreSQL","Tailwind","Figma","Git","Python"];

export default function Profile() {
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <div className="dash-head">
        <div><h1>My Profile</h1><p>Keep your profile up to date for the best matches.</p></div>
        <button className="btn btn-primary"><Edit3 size={16}/> Edit Profile</button>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 2fr",gap:22}} className="profile-grid">
        <div className="panel" style={{textAlign:"center"}}>
          <div style={{width:110,height:110,borderRadius:"50%",background:"var(--gradient)",margin:"0 auto 14px",display:"grid",placeItems:"center",color:"#fff",fontSize:38,fontWeight:800}}>JD</div>
          <h3 style={{marginBottom:4}}>Jane Doe</h3>
          <p style={{color:"var(--muted)",fontSize:14}}>Computer Science · Final Year</p>
          <p style={{marginTop:10,color:"var(--muted)",fontSize:13,display:"inline-flex",alignItems:"center",gap:6}}><MapPin size={14}/> Bangalore, India</p>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:18}}>
          <div className="panel">
            <h3><GraduationCap size={18} style={{verticalAlign:"middle",marginRight:6}}/> Education</h3>
            <div style={{padding:"12px 0",borderTop:"1px solid var(--border)"}}>
              <strong>BTech, Computer Science</strong>
              <div style={{color:"var(--muted)",fontSize:13,marginTop:4}}>IIT Bangalore · 2022 – 2026</div>
            </div>
          </div>

          <div className="panel">
            <h3><Briefcase size={18} style={{verticalAlign:"middle",marginRight:6}}/> Experience</h3>
            <div style={{padding:"12px 0",borderTop:"1px solid var(--border)"}}>
              <strong>Frontend Intern · Razorpay</strong>
              <div style={{color:"var(--muted)",fontSize:13,marginTop:4}}>Jun 2024 – Aug 2024 · Built dashboard widgets in React.</div>
            </div>
          </div>

          <div className="panel">
            <h3>Skills</h3>
            <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
              {skills.map(s => <span key={s} className="chip" style={{padding:"6px 12px"}}>{s}</span>)}
            </div>
          </div>

          <div className="panel">
            <h3>Resume</h3>
            <ResumeUpload/>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:880px){.profile-grid{grid-template-columns:1fr !important}}`}</style>
    </motion.div>
  );
}
