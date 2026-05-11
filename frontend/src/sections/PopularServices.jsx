import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { fadeUp, staggerContainer } from "../animations/motion";
import SectionHeader from "../components/SectionHeader";
import { popularCategories } from "../data/homeData";

const PopularServices = () => {
  return (
    <section className="bg-gradient-to-br from-blue-950 to-slate-950 px-5 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Popular services"
          title="Organized service categories for every customer"
          text="From document printing to government forms, each service is designed for easy support and quick completion."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 lg:grid-cols-4"
        >
          {popularCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-blue-700">
                    <Icon size={25} />
                  </span>
                  <ArrowUpRight className="text-orange-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <h3 className="mt-6 text-xl font-black">{category.title}</h3>
                <p className="mt-3 leading-7 text-blue-100">
                  {category.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PopularServices;
