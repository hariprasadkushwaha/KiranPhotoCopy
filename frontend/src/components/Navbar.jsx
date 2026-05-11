import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

import { contactInfo } from "../data/homeData";
import { createWhatsAppLink } from "../utils/whatsapp";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/service" },
  { name: "Online Forms", href: "/online-forms" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/10 bg-blue-950 px-4 py-2 text-xs font-semibold text-white sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <Phone size={14} className="text-orange-400" />
              {contactInfo.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle size={14} className="text-orange-400" />
              {contactInfo.whatsapp}
            </span>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <MapPin size={14} className="text-orange-400" />
              {contactInfo.address}
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Clock3 size={14} className="text-orange-400" />
              {contactInfo.hours}
            </span>
          </div>

          <span className="hidden rounded-full bg-white/10 px-3 py-1.5 text-white sm:inline-flex">
            Fast local support
          </span>
        </div>
      </div>

      <nav className="border-b border-white/30 bg-white/80 px-4 shadow-lg shadow-blue-950/5 backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="https://res.cloudinary.com/dg4ihx8db/image/upload/v1778392655/mainlogo_du262v.png"
              alt="Kiran Photo Copy"
              className="h-12 w-auto"
            />
            <span className="text-lg font-black leading-tight text-blue-950 sm:text-xl">
              Kiran Photo Copy
            </span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-slate-700 transition hover:text-blue-700"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={createWhatsAppLink("Hello Kiran Photo Copy, I need support.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-5 py-2.5 text-sm font-black text-green-700 transition hover:-translate-y-0.5 hover:bg-green-100"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              href="/online-forms"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:shadow-blue-700/30"
            >
              Apply Online
              <Send size={16} />
            </a>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full border border-blue-100 bg-white text-blue-900 shadow-sm lg:hidden"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-blue-950/40 backdrop-blur-sm lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="ml-auto h-full w-[86%] max-w-sm bg-white p-5 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="https://res.cloudinary.com/dg4ihx8db/image/upload/v1778392655/mainlogo_du262v.png"
                    alt="Kiran Photo Copy"
                    className="h-11 w-auto"
                  />
                  <div>
                    <p className="font-black text-blue-950">Kiran Photo Copy</p>
                    <p className="text-xs font-bold text-orange-500">
                      Premium Service Center
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setIsOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="mt-8 grid gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 font-bold text-slate-800"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="mt-8 grid gap-3">
                <a
                  href={createWhatsAppLink(
                    "Hello Kiran Photo Copy, I need support.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full border border-green-200 bg-green-50 px-5 py-3 text-center font-black text-green-700"
                >
                  WhatsApp
                </a>
                <a
                  href="/online-forms"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full bg-blue-700 px-5 py-3 text-center font-black text-white"
                >
                  Apply Online
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
