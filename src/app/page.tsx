import type { Metadata } from "next";
import HomePage from "./home/page";

export const metadata: Metadata = {
  title: "Therapy & Counselling in New Delhi",
  description:
    "Individual and couples therapy in New Delhi with Kiran Khullar, including Cognitive Hypnotic Psychotherapy. Ask about online or in-person appointments.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
