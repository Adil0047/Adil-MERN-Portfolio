import { motion } from "framer-motion";

export default function SectionHeading({ id, index, eyebrow, title, copy }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
    >
      <div className="section-kicker">
        <span>{index}</span>
        <p>{eyebrow}</p>
      </div>
      <h2 id={id}>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </motion.div>
  );
}
