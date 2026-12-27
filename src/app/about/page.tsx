import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "Hemanth Konduri • About",
  description:
    "3rd-year CS student building full-stack web apps and interactive motion interfaces.",
};

export default function AboutPage() {
  return <AboutClient />;
}
