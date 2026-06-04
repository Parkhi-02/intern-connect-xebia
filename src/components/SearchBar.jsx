import { motion } from "framer-motion";
import { Search, Building2, MapPin, Code2 } from "lucide-react";

export default function SearchBar() {
  return (
    <motion.div
      className="container search"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
        <div className="search-field">
          <Code2 size={18} />
          <input placeholder="Skill (React, Python...)" />
        </div>
        <div className="search-field">
          <Building2 size={18} />
          <input placeholder="Company" />
        </div>
        <div className="search-field">
          <MapPin size={18} />
          <input placeholder="Location" />
        </div>
        <button className="btn btn-primary"><Search size={16} /> Search</button>
      </form>
    </motion.div>
  );
}
