import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schools & Colleges",
  description:
    "Mind And Soul Klinic partners with schools and colleges to build emotional wellbeing programmes for students, parents, teachers and leadership — equipping entire communities with the tools to navigate growing up.",
  alternates: { canonical: "/therapy/schools" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
