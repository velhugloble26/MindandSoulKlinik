import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Your privacy matters. Learn what information Mind And Soul Klinic collects, how we use it, and how we protect your confidentiality.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
