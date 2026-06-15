import { motion } from 'framer-motion';
export default function GlassCard({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.3 }}
      className={`glass p-5 ${className}`}
    >{children}</motion.div>
  );
}
