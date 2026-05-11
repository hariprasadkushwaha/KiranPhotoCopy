import { motion } from "framer-motion";
import { FilePenLine, FileUp, MessageCircle, PhoneCall } from "lucide-react";

import { staggerContainer } from "../animations/motion";
import QuickActionCard from "../components/QuickActionCard";
import { createWhatsAppLink, PHONE_LINK } from "../utils/whatsapp";

const actions = [
  {
    title: "Upload PDF",
    subtitle: "Send files for printout",
    buttonText: "Upload PDF",
    icon: FileUp,
    whatsappLink: createWhatsAppLink(
      "Hello Kiran Photo Copy, I want to upload a PDF for printout.",
    ),
  },
  {
    title: "Apply Online Form",
    subtitle: "Get guided form support",
    buttonText: "Apply Now",
    icon: FilePenLine,
    whatsappLink: createWhatsAppLink(
      "Hello Kiran Photo Copy, I want help with an online form.",
    ),
  },
  {
    title: "WhatsApp Support",
    subtitle: "Chat with the shop",
    buttonText: "Chat Now",
    icon: MessageCircle,
    whatsappLink: createWhatsAppLink(
      "Hello Kiran Photo Copy, I need support.",
    ),
  },
  {
    title: "Call Now",
    subtitle: "Quick service enquiry",
    buttonText: "Call Now",
    icon: PhoneCall,
    mobileCallLink: PHONE_LINK,
    whatsappLink: createWhatsAppLink(
      "Hello Kiran Photo Copy, I want to know about your services.",
    ),
  },
];

const QuickActions = () => {
  return (
    <section className="bg-white px-5 py-14 sm:px-6 lg:px-8">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {actions.map((action) => (
          <QuickActionCard key={action.title} {...action} />
        ))}
      </motion.div>
    </section>
  );
};

export default QuickActions;
