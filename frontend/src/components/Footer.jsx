import { ArrowUpRight, MapPin, Phone, Star, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

import { WHATSAPP_DISPLAY } from "../utils/whatsapp";

const quickLinks = ["Home", "Services", "Online Forms", "About", "Contact"];
const serviceLinks = ["Printout", "Xerox", "PAN Card", "Aadhaar Update", "MP Online"];
const quickLinkPaths = {
  Home: "/",
  Services: "/service",
  "Online Forms": "/online-forms",
  About: "/about",
  Contact: "/contact",
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 px-5 pt-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 pb-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <img
              src="https://res.cloudinary.com/dg4ihx8db/image/upload/v1778392655/mainlogo_du262v.png"
              alt="Kiran Photo Copy"
              className="h-14 w-auto rounded-xl bg-white p-1"
            />
            <div>
              <p className="text-xl font-black">Kiran Photo Copy</p>
              <p className="text-sm font-semibold text-orange-300">
                Digital Document & Government Service Center
              </p>
            </div>
          </Link>
          <p className="mt-5 max-w-lg leading-8 text-slate-300">
            Premium local support for printing, photocopy, online forms,
            government services, and document work in India.
          </p>
        </div>

        <FooterColumn title="Quick Links" items={quickLinks} />
        <div>
          <FooterColumn title="Services" items={serviceLinks} />
          <div className="mt-6 grid gap-3 text-sm font-semibold text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Phone size={16} className="text-orange-300" />
              {WHATSAPP_DISPLAY}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-orange-300" />
              Main Market, India
            </span>
            <div className="mt-2 flex gap-2">
              {[Star, UsersRound].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-orange-500"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 py-6 text-sm font-semibold text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>&copy; 2026 Kiran Photo Copy. All Rights Reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="transition hover:text-orange-300">
            Privacy Policy
          </a>
          <a href="#" className="transition hover:text-orange-300">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({ title, items }) => (
  <div>
    <h3 className="font-black text-white">{title}</h3>
    <div className="mt-5 grid gap-3">
      {items.map((item) => (
        <a
          key={item}
          href={quickLinkPaths[item] || "/service#quick-services"}
          className="inline-flex items-center gap-2 font-semibold text-slate-300 transition hover:text-orange-300"
        >
          <ArrowUpRight size={15} />
          {item}
        </a>
      ))}
    </div>
  </div>
);

export default Footer;
