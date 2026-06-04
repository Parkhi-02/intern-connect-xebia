import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

function Counter({ to }) {
  const v = useMotionValue(0);
  const rounded = useTransform(v, (x) => Math.round(x).toLocaleString());
  useEffect(() => {
    const c = animate(v, to, { duration: 1.2, ease: "easeOut" });
    return c.stop;
  }, [to]);
  return <motion.span>{rounded}</motion.span>;
}

export default function StatsCard({ icon: Icon, label, value, trend, delay = 0 }) {
  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div className="stat-top">
        <div className="stat-icon"><Icon size={20} /></div>
        {trend && <span className="trend">{trend}</span>}
      </div>
      <div className="stat-value"><Counter to={value} /></div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}
