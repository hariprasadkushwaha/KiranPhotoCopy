import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

import { fadeUp } from "../animations/motion";

const QuickActionCard = ({
  title,
  subtitle,
  icon: Icon,
  whatsappLink,
  buttonText,
  mobileCallLink,
}) => {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group rounded-3xl border border-blue-100 bg-white/85 p-5 shadow-xl shadow-blue-950/5 backdrop-blur-xl transition"
    >
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-700 to-blue-500 text-white shadow-lg shadow-blue-700/20 transition group-hover:from-orange-500 group-hover:to-orange-400">
            <Icon size={25} />
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-950">{title}</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              {subtitle}
            </p>
          </div>
        </div>
      </a>

      <div className="mt-5 flex flex-col gap-2">
        {mobileCallLink ? (
          <>
            <a
              href={mobileCallLink}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-700/20 transition hover:bg-orange-500 sm:hidden"
            >
              {buttonText}
              <ArrowRight size={17} />
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-700/20 transition hover:bg-orange-500 sm:inline-flex"
            >
              {buttonText}
              <ArrowRight size={17} />
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-green-200 bg-green-50 px-5 py-3 text-sm font-black text-green-700 transition hover:bg-green-100"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>
          </>
        ) : (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-700/20 transition hover:bg-orange-500"
          >
            {buttonText}
            <ArrowRight size={17} />
          </a>
        )}
      </div>
    </motion.article>
  );
};

export default QuickActionCard;
