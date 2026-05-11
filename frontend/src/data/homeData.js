import {
  BadgeIndianRupee,
  BadgeCheck,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  Clock3,
  CreditCard,
  FileCheck2,
  FileText,
  Globe2,
  Headphones,
  IdCard,
  Laptop,
  Map,
  PenLine,
  Printer,
  ScanLine,
  ShieldCheck,
  Star,
  UploadCloud,
  UsersRound,
} from "lucide-react";

export const contactInfo = {
  phone: "+91 93025 49015",
  whatsapp: "+91 93025 49015",
  address: "Main Market, India",
  hours: "Mon-Sat: 9:00 AM - 8:00 PM",
  email: "info@kiranphotocopy.com",
};

export const quickServices = [
  { title: "Printout", icon: Printer },
  { title: "Xerox", icon: ScanLine },
  { title: "PAN Card", icon: CreditCard },
  { title: "Aadhaar Update", icon: IdCard },
  { title: "MP Online", icon: Globe2 },
  { title: "Resume Print", icon: FileText },
  { title: "Khasra Khatauni", icon: Map },
  { title: "Scholarship Form", icon: BookOpenCheck },
];

export const whyChooseUs = [
  { title: "Fast Service", icon: Clock3 },
  { title: "Trusted Shop", icon: ShieldCheck },
  { title: "Affordable Price", icon: BadgeIndianRupee },
  { title: "Experienced Staff", icon: UsersRound },
  { title: "Government Services", icon: Building2 },
  { title: "Online Support", icon: Headphones },
];

export const popularCategories = [
  {
    title: "Government Services",
    icon: Building2,
    description: "PAN, Aadhaar related help, certificates, and citizen service support.",
  },
  {
    title: "Document Services",
    icon: FileCheck2,
    description: "Photocopy, color print, lamination, scanning, and document finishing.",
  },
  {
    title: "Online Services",
    icon: Laptop,
    description: "Online forms, bill payments, applications, uploads, and digital work.",
  },
  {
    title: "Land Record Services",
    icon: Map,
    description: "Khasra, Khatauni, land records, and local document assistance.",
  },
];

export const workSteps = [
  { title: "Choose Service", icon: BadgeCheck },
  { title: "Upload Document", icon: UploadCloud },
  { title: "Get Work Done", icon: BriefcaseBusiness },
];

export const latestForms = [
  { title: "SSC Form", lastDate: "25 May 2026", status: "Open" },
  { title: "Railway Form", lastDate: "30 May 2026", status: "Open" },
  { title: "Scholarship", lastDate: "15 June 2026", status: "New" },
  { title: "MP Board", lastDate: "20 June 2026", status: "Open" },
  { title: "CUET", lastDate: "28 June 2026", status: "Open" },
];

export const testimonials = [
  {
    name: "Rahul Verma",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    rating: 5,
    review: "Very fast service. My form and printout work was completed neatly in one visit.",
  },
  {
    name: "Priya Sharma",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    rating: 5,
    review: "Helpful staff and clear guidance for online forms. The shop feels reliable.",
  },
  {
    name: "Amit Patel",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    rating: 5,
    review: "Best place nearby for photocopy, Aadhaar help, PAN card and MP Online work.",
  },
];

export const stats = [
  { value: 10000, suffix: "+", label: "Customers" },
  { value: 5000, suffix: "+", label: "Forms Filled" },
  { value: 15, suffix: "+", label: "Services" },
  { value: 5, suffix: "+", label: "Years Experience" },
];

export const galleryItems = [
  {
    title: "Shop Images",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Printer Setup",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Customer Desk",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Service Area",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
  },
];

export const trustedBadges = ["Fast Service", "Trusted Center", "Online Support"];

export const socialLinks = [
  { label: "Instagram", icon: Star, href: "#" },
  { label: "Facebook", icon: UsersRound, href: "#" },
  { label: "Updates", icon: PenLine, href: "#" },
];
