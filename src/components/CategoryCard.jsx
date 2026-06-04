import { motion } from "framer-motion";

export default function CategoryCard({ icon: Icon, title, count, delay = 0 }) {
  return (
    <motion.div
      className="category"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -6 }}
    >
      <div className="cat-icon"><Icon size={24} /></div>
      <div className="cat-title">{title}</div>
      <div className="cat-count">{count} openings</div>
    </motion.div>
  );
}
