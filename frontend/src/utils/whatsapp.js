export const WHATSAPP_NUMBER = "919302549015";
export const WHATSAPP_DISPLAY = "+91 93025 49015";
export const PHONE_LINK = "tel:+919302549015";

export const createWhatsAppLink = (message = "") => {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  if (!message) return baseUrl;

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
};
