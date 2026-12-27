import type { Metadata } from "next";
import { ResumeClient } from "@/components/ResumeClient";
import { SITE_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Resume • ${SITE_INFO.brandName}`,
  description:
    "Resume and curriculum vitae of Hemanth Konduri — 3rd-year Computer Science student, full-stack developer, and UI engineer.",
};

export default function ResumePage() {
  return <ResumeClient />;
}
