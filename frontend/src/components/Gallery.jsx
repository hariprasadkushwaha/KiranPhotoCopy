import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "../animations/motion";
import { galleryItems } from "../data/homeData";
import SectionHeader from "./SectionHeader";

const Gallery = () => {
  return (
    <section className="bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          center
          eyebrow="Mini gallery"
          title="A quick look at the shop"
          text="Shop area, printer setup, and customer support desk."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-5 md:grid-cols-3"
        >
          {galleryItems.slice(0, 3).map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              className="group relative h-64 overflow-hidden rounded-3xl shadow-xl shadow-blue-950/10"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/20 to-transparent" />
              <h3 className="absolute bottom-5 left-5 text-xl font-black text-white">
                {item.title}
              </h3>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <a
            href="/contact"
            className="inline-flex rounded-full border border-blue-200 px-6 py-3 font-black text-blue-700 transition hover:border-orange-400 hover:text-orange-500"
          >
            View Gallery
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
