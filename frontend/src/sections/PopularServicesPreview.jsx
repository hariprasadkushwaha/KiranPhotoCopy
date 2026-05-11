import { motion } from "framer-motion";
import {
  BadgeIndianRupee,
  BookOpenCheck,
  CreditCard,
  FileText,
  IdCard,
  Layers,
  Map,
  Printer,
} from "lucide-react";

import { fadeUp, staggerContainer } from "../animations/motion";
import SectionHeader from "../components/SectionHeader";

const services = [
  { title: "PAN Card", icon: CreditCard },
  { title: "Aadhaar Update", icon: IdCard },
  { title: "Xerox", icon: FileText },
  { title: "Color Print", icon: Printer },
  { title: "Resume Print", icon: FileText },
  { title: "Khasra Khatauni", icon: Map },
  { title: "Scholarship Form", icon: BookOpenCheck },
  { title: "Lamination", icon: Layers },
];

const PopularServicesPreview = () => {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Popular services"
            title="Daily services customers ask for most"
            text="Quick access to common document, government, and online form services."
          />
          <a
            href="/service"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-black text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-orange-500"
          >
            View All Services
            <BadgeIndianRupee size={18} />
          </a>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-white bg-white p-5 shadow-lg shadow-blue-950/5"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange-500">
                  <Icon size={23} />
                </div>
                <h3 className="mt-5 text-lg font-black text-slate-950">
                  {service.title}
                </h3>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PopularServicesPreview;
