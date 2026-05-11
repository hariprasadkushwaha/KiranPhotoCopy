import { motion } from "framer-motion";
import { Clock3, Mail, MapPin, Phone, Send } from "lucide-react";

import { fadeUp } from "../animations/motion";
import { contactInfo } from "../data/homeData";
import PageTransition from "../layouts/PageTransition";
import FloatingActions from "./FloatingActions";
import Footer from "./Footer";
import SectionHeader from "./SectionHeader";

const Contact = () => {
  return (
    <PageTransition>
      <main className="bg-white text-slate-950">
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 px-5 pb-16 pt-44 text-center text-white sm:px-6 lg:px-8">
          <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-orange-400/25 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-300">
              Contact
            </p>
            <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Visit the center or send your requirement
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-50">
              Share your document work and we will guide you with the next step.
            </p>
          </div>
        </section>

        <section id="contact" className="bg-white px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              center
              eyebrow="Contact"
              title="Visit the center or send your requirement"
              text="Share your document work and we will guide you with the next step."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <motion.form
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="rounded-3xl border border-blue-100 bg-slate-50 p-6 shadow-xl shadow-blue-950/5"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-blue-500"
                    placeholder="Your name"
                  />
                  <input
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-blue-500"
                    placeholder="Mobile number"
                  />
                </div>
                <input
                  className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-blue-500"
                  placeholder="Service required"
                />
                <textarea
                  className="mt-4 min-h-36 w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-blue-500"
                  placeholder="Tell us about your work"
                />
                <button
                  type="button"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-4 font-black text-white shadow-lg shadow-blue-700/20 transition hover:bg-orange-500 sm:w-auto"
                >
                  Send Enquiry
                  <Send size={18} />
                </button>
              </motion.form>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: 0.1 }}
                className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-950/5"
              >
                <div className="grid min-h-64 place-items-center bg-gradient-to-br from-blue-900 via-blue-700 to-orange-500 p-8 text-center text-white">
                  <div>
                    <MapPin className="mx-auto mb-4" size={42} />
                    <p className="text-2xl font-black">Google Map Location</p>
                    <p className="mt-2 text-blue-50">Map embed placeholder</p>
                  </div>
                </div>
                <div className="grid gap-4 p-6 sm:grid-cols-2">
                  <InfoItem icon={Phone} title="Phone" text={contactInfo.phone} />
                  <InfoItem icon={Mail} title="Email" text={contactInfo.email} />
                  <InfoItem icon={MapPin} title="Address" text={contactInfo.address} />
                  <InfoItem icon={Clock3} title="Working Hours" text={contactInfo.hours} />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
        <FloatingActions />
      </main>
    </PageTransition>
  );
};

const InfoItem = ({ icon: Icon, title, text }) => (
  <div className="rounded-2xl bg-slate-50 p-4">
    <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-500">
      <Icon size={20} />
    </div>
    <p className="font-black text-slate-950">{title}</p>
    <p className="mt-1 text-sm font-semibold text-slate-600">{text}</p>
  </div>
);

export default Contact;
