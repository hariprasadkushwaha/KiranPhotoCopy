import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  FileText,
  MessageCircle,
  Printer,
  ShieldCheck,
  UploadCloud,
  CreditCard,
} from "lucide-react";

import { fadeUp } from "../animations/motion";
import { trustedBadges } from "../data/homeData";
import { createWhatsAppLink } from "../utils/whatsapp";

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 pt-40 text-white sm:pt-36 lg:pt-40">
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-400/25 blur-3xl" />
      <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.16),transparent_26%),radial-gradient(circle_at_80%_0%,rgba(251,146,60,0.25),transparent_24%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.65 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold shadow-lg backdrop-blur-xl">
            <ShieldCheck size={17} className="text-orange-300" />
            Trusted digital document & government service center
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
            All Online & Document Services at One Place
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50 sm:text-xl">
            Xerox, Printout, Aadhaar, PAN Card, MP Online, Online Forms, Khasra
            Khatauni & More
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/online-forms"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-black text-white shadow-2xl shadow-orange-900/30 transition hover:-translate-y-1 hover:bg-orange-400"
            >
              Apply Online
              <ArrowRight size={19} />
            </a>
            <a
              href={createWhatsAppLink(
                "Hello Kiran Photo Copy, I need support.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 font-black text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/20"
            >
              <MessageCircle size={19} />
              WhatsApp Now
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {trustedBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur-xl"
              >
                <BadgeCheck size={16} className="text-orange-300" />
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="relative min-h-[420px]"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 top-6 z-10 rounded-2xl border border-white/25 bg-white/15 p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-500 text-white">
                <Printer size={22} />
              </span>
              <div>
                <p className="font-black">Print Ready</p>
                <p className="text-sm text-blue-50">Fast output</p>
              </div>
            </div>
          </motion.div>

          <div className="mx-auto max-w-md rounded-[2rem] border border-white/25 bg-white/10 p-5 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
            <div className="rounded-[1.4rem] bg-white p-5 text-slate-950 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-black text-blue-700">
                    Document Service Desk
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Print | Xerox | Online Form
                  </p>
                </div>
                <Printer className="text-orange-500" size={30} />
              </div>

              <div className="mt-5 grid gap-3">
                {["Aadhaar / PAN Help", "MP Online Forms", "Khasra Khatauni"].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
                    >
                      <span className="font-bold text-slate-700">{item}</span>
                      <BadgeCheck className="text-green-500" size={19} />
                    </div>
                  ),
                )}
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-4 text-white">
                <p className="text-sm font-bold text-blue-100">Today</p>
                <p className="mt-1 text-2xl font-black">Quick document support</p>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 right-2 z-10 rounded-2xl border border-white/25 bg-white/95 p-4 text-slate-950 shadow-2xl backdrop-blur-xl sm:right-10"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                <UploadCloud size={22} />
              </span>
              <div>
                <p className="font-black">Upload Files</p>
                <p className="text-sm text-slate-500">Send PDF or photo</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-2xl border border-white/25 bg-blue-950/70 p-4 shadow-2xl backdrop-blur-xl md:block"
          >
            <div className="flex items-center gap-3">
              <CreditCard className="text-orange-300" />
              <FileText className="text-white" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
