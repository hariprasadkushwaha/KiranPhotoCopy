import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "../animations/motion";
import SectionHeader from "../components/SectionHeader";

const prices = [
  { title: "Xerox", price: "From ₹2/page" },
  { title: "Color Print", price: "From ₹10/page" },
  { title: "Lamination", price: "From ₹30" },
  { title: "Resume Print", price: "From ₹20" },
];

const PricingPreview = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Pricing preview"
            title="Simple starting prices"
            text="Transparent basic pricing for common document work."
          />
          <a
            href="/service"
            className="inline-flex w-fit rounded-full border border-blue-200 px-6 py-3 font-black text-blue-700 transition hover:border-orange-400 hover:text-orange-500"
          >
            View Full Pricing
          </a>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {prices.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-6 shadow-lg shadow-blue-950/5"
            >
              <p className="text-lg font-black text-slate-950">{item.title}</p>
              <p className="mt-3 text-2xl font-black text-blue-700">
                {item.price}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingPreview;
