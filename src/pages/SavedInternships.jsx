import { motion } from "framer-motion";
import InternshipCard from "../components/InternshipCard.jsx";
import { internships } from "../data.js";
import "../styles/internship.css";

export default function SavedInternships() {
  const saved = internships.slice(0, 4);
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <div className="dash-head">
        <div><h1>Saved Internships</h1><p>{saved.length} saved roles ready when you are.</p></div>
      </div>
      <div className="featured-grid">
        {saved.map((it, i) => <InternshipCard key={it.id} data={it} delay={i*0.05}/>)}
      </div>
    </motion.div>
  );
}
