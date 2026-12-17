"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarPlus, Mail, Phone } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { PiWhatsappLogo } from "react-icons/pi";
import { LiaYoutube } from "react-icons/lia";
import { BsFacebook } from "react-icons/bs";
import { SITE } from "@/utils/site";

const LOGO_URL = "/website_logo.avif";

const footerSocialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/mindandsoulklinic/",
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/mindandsoulklinic",
    icon: LiaYoutube,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mindandsoulklinic",
    icon: BsFacebook,
  },
  {
    label: "Call Mind And Soul Klinic",
    href: SITE.phoneHref,
    icon: Phone,
  },
  {
    label: "Chat on WhatsApp",
    href: SITE.whatsappHref,
    icon: PiWhatsappLogo,
  },
];

type FooterProps = {
  onAddReview?: () => void;
};

export default function Footer({ onAddReview }: FooterProps = {}) {
  function handleAddReview() {
    if (onAddReview) {
      onAddReview();
      return;
    }

    const path = window.location.pathname;
    if (path === "/" || path === "/home") {
      window.dispatchEvent(new CustomEvent("open-review-form"));
    } else {
      window.location.assign("/home#add-review");
    }
  }

  return (
    <>
      <div className="design-system-page">
        <section
          className="surface-base border-surface border-t px-[clamp(1rem,4vw,4rem)] py-[clamp(3rem,7vw,5rem)]"
          aria-labelledby="footer-contact-heading"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-7 text-center lg:flex-row lg:text-left"
          >
            <div className="max-w-2xl">
              <p className="text-label-md uppercase tracking-[0.18em] ui-accent">
                Contact Mind And Soul Klinic
              </p>
              <h2
                id="footer-contact-heading"
                className="text-headline-lg mt-2 ui-heading"
              >
                Ready to take the next step?
              </h2>
              <p className="mt-3 text-body-md ui-copy">
                Connect with us for an appointment, consultation, or to ask a
                question in a safe and confidential space.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <Link
                href="/book-session"
                className="btn btn-primary inline-flex items-center justify-center gap-2"
              >
                <CalendarPlus size={18} aria-hidden="true" />
                Book an Appointment
              </Link>
              <Link
                href="/contact"
                className="btn btn-outline inline-flex items-center justify-center gap-2"
              >
                <Mail size={18} aria-hidden="true" />
                Contact Us
              </Link>
            </div>
          </motion.div>
        </section>
      </div>

      <footer className="site-footer">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="site-footer__content"
      >
        {/* Column 1: Brand & Social Icons (4 cols) */}
        <div className="site-footer__brand">
          <Link
            href="/"
            aria-label="Mind And Soul Klinic – Home"
            className="site-footer__brand-link"
          >
            <Image
              src={LOGO_URL}
              alt="Mind And Soul Klinic"
              width={1024}
              height={1024}
              className="site-footer__logo"
              loading="lazy"
            />
          </Link>

          <nav
            className="site-footer__social-links"
            aria-label="Social media and contact links"
          >
            {footerSocialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                aria-label={label}
                title={label}
                className="site-footer__social-link"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        {/* Column 2: Therapy and explore links (2 cols) */}
        <div className="site-footer__section">
          <h4 className="site-footer__title">Therapy</h4>
          <nav
            className="site-footer__navigation"
            aria-label="Therapy services"
          >
            <Link className="nav-link" href="/therapy">
              All Therapy
            </Link>
            <Link className="nav-link" href="/therapy/individual">
              Individual Therapy
            </Link>
            <Link className="nav-link" href="/therapy/couples">
              Couples Therapy
            </Link>
          </nav>
          <h4 className="site-footer__title">Explore</h4>
          <nav
            className="site-footer__navigation"
            aria-label="Explore navigation"
          >
            <Link className="nav-link" href="/blog">
              Blog
            </Link>
            <Link className="nav-link" href="/gallery">
              Gallery
            </Link>
            <Link className="nav-link" href="/contact">
              Contact
            </Link>
          </nav>
        </div>

        {/* Column 3: Legal Links (2 cols) */}
        <div className="site-footer__section">
          <h4 className="site-footer__title">Legal</h4>
          <nav
            className="site-footer__navigation"
            aria-label="Legal navigation"
          >
            <Link className="nav-link" href="/terms-and-conditions">
              Terms & Conditions
            </Link>
            <Link className="nav-link" href="/privacy-policy">
              Privacy Policy
            </Link>
          </nav>
        </div>

        {/* Column 4: Bookings Card (4 cols) */}
        <div className="site-footer__booking">
          <div className="site-footer__booking-card">
            <h3 className="site-footer__booking-title">
              Manage Sessions or Appointments
            </h3>
            <p className="site-footer__booking-description">
              View upcoming consultations, reschedule sessions, or manage your
              bookings easily.
            </p>
            <motion.div
              whileHover={{ y: -2 }}
              className="site-footer__booking-action"
            >
              <div className="flex w-full flex-col gap-2">
                <Link
                  href="/my-bookings"
                  className="btn btn-primary site-footer__booking-button w-full"
                >
                  My Bookings
                </Link>
                <button
                  type="button"
                  onClick={handleAddReview}
                  className="btn btn-primary site-footer__booking-button w-full"
                >
                  Add Review
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Copyright Bar */}
      <div className="site-footer__bottom">
        <p className="site-footer__copyright">
          © Mind And Soul Klinic. Because everyone deserves to be understood.
        </p>
      </div>
      </footer>
    </>
  );
}
