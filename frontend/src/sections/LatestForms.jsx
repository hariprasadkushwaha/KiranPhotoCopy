import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, FilePenLine } from "lucide-react";

import { fadeUp, staggerContainer } from "../animations/motion";
import SectionHeader from "../components/SectionHeader";
import { latestForms } from "../data/homeData";

const LatestForms = () => {
  return (
    <section id="latest-forms" className="bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Latest online forms"
          title="Apply for active forms with guided support"
          text="Stay updated with important forms and deadlines. Visit the center or contact online for help."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5"
        >
          {latestForms.map((form) => (
            <motion.article
              key={form.title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white bg-white p-5 shadow-xl shadow-blue-950/5"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                  <FilePenLine size={24} />
                </span>
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black text-orange-600">
                  {form.status}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-black text-slate-950">
                {form.title}
              </h3>
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-500">
                <CalendarDays size={16} />
                Last date: {form.lastDate}
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-4 py-3 text-sm font-black text-white transition hover:bg-orange-500"
              >
                Apply
                <ArrowRight size={16} />
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LatestForms;
