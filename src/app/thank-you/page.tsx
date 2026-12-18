import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ConversionEvent from "./ConversionEvent";

export const metadata: Metadata = {
  title: "Thank You",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main className="design-system-page flex min-h-[65vh] w-full flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <ConversionEvent />
        <div className="w-full max-w-2xl rounded-2xl surface-sand px-6 py-12 sm:px-12 sm:py-16">
          <h1 className="text-headline-lg ui-heading">Thank You</h1>
          <p className="mx-auto mt-4 max-w-xl text-body-md ui-copy">
            Your enquiry has been received. Mind and Soul Klinic will contact
            you shortly to discuss your appointment.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a className="btn btn-primary btn-md" href="tel:+919811378979">
              Call +91 98113 78979
            </a>
            <Link className="btn btn-outline btn-md" href="/">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
