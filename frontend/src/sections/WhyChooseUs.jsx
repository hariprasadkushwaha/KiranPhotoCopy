import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "../animations/motion";
import SectionHeader from "../components/SectionHeader";
import { whyChooseUs } from "../data/homeData";

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="relative overflow-hidden bg-white px-5 py-20 sm:px-6 lg:px-8">
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-orange-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          center
          eyebrow="Why choose us"
          title="Built for speed, trust, and daily convenience"
          text="We combine local support with a digital-first workflow so your paperwork feels simpler."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChooseUs.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-blue-100 bg-white/80 p-6 shadow-xl shadow-blue-950/5 backdrop-blur-xl"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange-500">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-xl font-black text-slate-950">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Professional handling, transparent process, and reliable help
                  for important document tasks.
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
