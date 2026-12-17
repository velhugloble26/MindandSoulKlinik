export const SITE = {
  name: "Mind And Soul Klinic",
  owner: "Kiran Khullar",
  phone: "+91 98113 78979",
  phoneHref: "tel:+919811378979",
  whatsappHref: "https://wa.me/919811378979",
  email: "mindsoulklinic@gmail.com",
  url:
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.mindandsoulklinic.com",
  apiBaseUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Add the clinic's real profile URLs here. Empty entries are hidden.
  socials: {
    instagram: "",
    linkedin: "",
    facebook: "",
  },
};
