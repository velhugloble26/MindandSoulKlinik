import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What Gave Birth to M.A.S.K.?",
  description:
    "Read Kiran Khullar's story of life, learning and self-discovery, and how Mind And Soul Klinic (M.A.S.K.) came into being.",
  alternates: { canonical: "/story" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
