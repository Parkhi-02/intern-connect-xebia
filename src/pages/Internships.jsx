import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import InternshipCard from "../components/InternshipCard.jsx";
import { internships } from "../data.js";
import "../styles/internship.css";

export default function Internships() {
  const [filters, setFilters] = useState({ q: "", location: "", workType: "", minMatch: "0", skill: "" });
  const set = (k) => (e) => setFilters({ ...filters, [k]: e.target.value });

  const filtered = useMemo(() => internships.filter(it => {
    if (filters.q && !it.title.toLowerCase().includes(filters.q.toLowerCase()) && !it.company.toLowerCase().includes(filters.q.toLowerCase())) return false;
    if (filters.location && it.location !== filters.location) return false;
    if (filters.workType && it.workType !== filters.workType) return false;
    if (Number(filters.minMatch) > it.match) return false;
    if (filters.skill && !it.skills.some(s => s.toLowerCase().includes(filters.skill.toLowerCase()))) return false;
    return true;
  }), [filters]);

  const locations = [...new Set(internships.map(i => i.location))];

  return (
    <motion.section className="section" initial={{opacity:0}} animate={{opacity:1}}>
      <div className="container">
        <div className="section-head" style={{marginBottom:32,textAlign:"left"}}>
          <h2 style={{fontSize:32}}>All Internships</h2>
          <p>Filter by skill, location, work type, and match score.</p>
        </div>

        <div className="filter-bar">
          <input placeholder="Search title or company" value={filters.q} onChange={set("q")}/>
          <select value={filters.location} onChange={set("location")}>
            <option value="">All Locations</option>
            {locations.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select value={filters.workType} onChange={set("workType")}>
            <option value="">Work Type</option>
            <option>Remote</option><option>Hybrid</option><option>On-site</option>
          </select>
          <select value={filters.minMatch} onChange={set("minMatch")}>
            <option value="0">Any Match</option>
            <option value="60">60%+</option>
            <option value="75">75%+</option>
            <option value="85">85%+</option>
          </select>
          <input placeholder="Skill" value={filters.skill} onChange={set("skill")}/>
        </div>

        {filtered.length === 0 ? (
          <div style={{textAlign:"center",padding:60,color:"var(--muted)"}}>No internships match your filters.</div>
        ) : (
          <div className="featured-grid">
            {filtered.map((it, i) => <InternshipCard key={it.id} data={it} delay={i*0.05}/>)}
          </div>
        )}
      </div>
    </motion.section>
  );
}
