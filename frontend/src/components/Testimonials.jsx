import { motion } from "framer-motion";
import { Star } from "lucide-react";

import { fadeUp, staggerContainer } from "../animations/motion";
import { testimonials } from "../data/homeData";
import SectionHeader from "./SectionHeader";

const Testimonials = () => {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          center
          eyebrow="Customer reviews"
          title="Trusted by local customers"
          text="Short Google-style reviews from people using document and online services."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 lg:grid-cols-3"
        >
          {testimonials.map((item) => (
            <motion.article
              key={item.name}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-6 shadow-xl shadow-blue-950/5"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-black text-slate-950">{item.name}</h3>
                  <div className="mt-1 flex text-orange-400">
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star key={index} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-5 leading-8 text-slate-600">"{item.review}"</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
