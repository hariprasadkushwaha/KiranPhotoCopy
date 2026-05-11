import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "../animations/motion";
import SectionHeader from "../components/SectionHeader";
import { workSteps } from "../data/homeData";

const HowItWorks = () => {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          center
          eyebrow="How it works"
          title="A simple 3-step process"
          text="Choose the service, share your document details, and get your work completed with professional assistance."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="relative mt-14 grid gap-6 md:grid-cols-3"
        >
          <div className="absolute left-[16%] right-[16%] top-12 hidden h-1 rounded-full bg-gradient-to-r from-blue-200 via-orange-300 to-blue-200 md:block" />
          {workSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="relative rounded-3xl border border-slate-100 bg-slate-50 p-7 text-center shadow-xl shadow-blue-950/5"
              >
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-8 border-white bg-gradient-to-br from-blue-700 to-blue-500 text-white shadow-xl shadow-blue-800/20">
                  <Icon size={32} />
                </div>
                <p className="mx-auto mt-5 grid h-9 w-9 place-items-center rounded-full bg-orange-500 text-sm font-black text-white">
                  {index + 1}
                </p>
                <h3 className="mt-4 text-xl font-black text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Quick guidance and clean execution from start to finish.
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
