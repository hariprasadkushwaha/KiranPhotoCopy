import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "../animations/motion";
import StatCounter from "../components/StatCounter";
import { stats } from "../data/homeData";

const Stats = () => {
  return (
    <section className="bg-gradient-to-r from-orange-500 via-orange-400 to-blue-600 px-5 py-16 sm:px-6 lg:px-8">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <StatCounter {...stat} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Stats;
