import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "../animations/motion";
import { quickServices } from "../data/homeData";
import FloatingActions from "./FloatingActions";
import Footer from "./Footer";
import SectionHeader from "./SectionHeader";

const Services = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 px-5 pb-16 pt-44 text-white sm:px-6 lg:px-8">
        <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-orange-400/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-300">
            Our services
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Complete digital document services in one place
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-50">
            Choose from printing, Xerox, PAN, Aadhaar, MP Online, resume print,
            Khasra Khatauni, scholarship forms, and more.
          </p>
        </div>
      </section>

      <section id="quick-services" className="bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          center
          eyebrow="Quick services"
          title="Most requested services, ready when you need them"
          text="A premium local service desk for everyday printing, online forms, and government document work."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {quickServices.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="group rounded-3xl border border-white/70 bg-white/80 p-6 shadow-xl shadow-blue-950/5 backdrop-blur-xl"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-700 to-blue-500 text-white shadow-lg shadow-blue-700/20 transition group-hover:rotate-3 group-hover:bg-orange-500">
                  <Icon size={26} />
                </div>
                <h3 className="mt-6 text-xl font-black text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Clean, accurate, and quick service with clear guidance.
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      <Footer />
      <FloatingActions />
    </>
  );
};

export default Services;
