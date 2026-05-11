import { motion } from "framer-motion";

import { fadeUp } from "../animations/motion";

const SectionHeader = ({ eyebrow, title, text, center = false }) => {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
      className={`mx-auto max-w-3xl ${center ? "text-center" : ""}`}
    >
      <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-500">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg leading-8 text-slate-600">{text}</p>}
    </motion.div>
  );
};

export default SectionHeader;
