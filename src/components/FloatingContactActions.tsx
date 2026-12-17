"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { PiWhatsappLogo } from "react-icons/pi";
import { SITE } from "@/utils/site";

export default function FloatingContactActions() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <div className="floating-contact-stack" aria-label="Contact actions">
      <a
        href={SITE.phoneHref}
        className="floating-contact-action call-button"
        aria-label="Call Mind And Soul Klinic"
      >
        <Phone aria-hidden="true" strokeWidth={2.25} />
      </a>
      <a
        href={SITE.whatsappHref}
        className="floating-contact-action whatsapp-button"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <PiWhatsappLogo aria-hidden="true" />
      </a>
    </div>
  );
}
