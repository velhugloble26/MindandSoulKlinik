import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Therapy Session in New Delhi",
  description:
    "Review therapy session options and current fees, then book an online or in-person appointment with Mind And Soul Klinic in New Delhi.",
  alternates: { canonical: "/book-session" },
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
