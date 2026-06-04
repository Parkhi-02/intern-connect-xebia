import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Wallet, Bookmark } from "lucide-react";
import MatchScoreCard from "./MatchScoreCard.jsx";

export default function InternshipCard({ data, delay = 0 }) {
  const { id, title, company, location, stipend, skills, match, logo, color } = data;
  return (
    <motion.article
      className="internship-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -6 }}
    >
      <div className="ic-top">
        <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
          <div className="ic-logo" style={color ? { background: color } : undefined}>{logo}</div>
          <div>
            <div className="ic-title">{title}</div>
            <div className="ic-company">{company}</div>
          </div>
        </div>
        <MatchScoreCard score={match} />
      </div>
      <div className="ic-meta">
        <span><MapPin size={14} /> {location}</span>
        <span><Wallet size={14} /> {stipend}</span>
      </div>
      <div className="ic-skills">
        {skills.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}
      </div>
      <div className="ic-actions">
        <Link to={`/internships/${id}`} className="btn btn-primary">View Details</Link>
        <button className="btn btn-outline ic-save" aria-label="Save"><Bookmark size={16} /></button>
      </div>
    </motion.article>
  );
}
