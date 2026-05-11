import { motion } from "framer-motion";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";

import { fadeUp } from "../animations/motion";
import { contactInfo } from "../data/homeData";
import { createWhatsAppLink } from "../utils/whatsapp";

const MiniContact = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 lg:px-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-blue-100 bg-slate-50 shadow-xl shadow-blue-950/5 lg:grid-cols-[1fr_0.9fr]"
      >
        <div className="p-6 sm:p-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-500">
            Contact shop
          </p>
          <h2 className="mt-3 text-3xl font-black text-slate-950">
            Need help with a document?
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-slate-600">
            Call, WhatsApp, or visit the shop with your document requirement.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Info icon={Phone} label="Phone" value={contactInfo.phone} />
            <Info icon={MapPin} label="Address" value={contactInfo.address} />
            <Info icon={Clock3} label="Hours" value={contactInfo.hours} />
          </div>

          <a
            href={createWhatsAppLink("Hello Kiran Photo Copy, I need support.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-green-500 px-6 py-3 font-black text-white shadow-lg shadow-green-700/20 transition hover:-translate-y-1 hover:bg-green-600"
          >
            <MessageCircle size={18} />
            WhatsApp Now
          </a>
        </div>

        <div className="grid min-h-64 place-items-center bg-gradient-to-br from-blue-900 via-blue-700 to-orange-500 p-8 text-center text-white">
          <div>
            <MapPin className="mx-auto mb-4" size={40} />
            <p className="text-2xl font-black">Google Map</p>
            <p className="mt-2 text-blue-50">Main Market, India</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Info = ({ icon: Icon, label, value }) => (
  <div className="rounded-2xl bg-white p-4 shadow-sm">
    <Icon className="text-orange-500" size={20} />
    <p className="mt-3 text-sm font-black text-slate-950">{label}</p>
    <p className="mt-1 text-sm font-semibold text-slate-500">{value}</p>
  </div>
);

export default MiniContact;
