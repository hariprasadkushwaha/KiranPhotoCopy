import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const StatCounter = ({ value, suffix, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let frameId;
    const duration = 1300;
    const startedAt = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -6 }}
      className="rounded-2xl border border-white/30 bg-white/80 p-6 text-center shadow-xl shadow-blue-950/5 backdrop-blur-xl"
    >
      <p className="text-4xl font-black text-blue-700">
        {count.toLocaleString("en-IN")}
        {suffix}
      </p>
      <p className="mt-2 font-semibold text-slate-600">{label}</p>
    </motion.div>
  );
};

export default StatCounter;
