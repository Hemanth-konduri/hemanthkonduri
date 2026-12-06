import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Hemanth • Contact",
  description:
    "Get in touch with Hemanth for software engineering internships, full-stack builds, or collaborations.",
};

export default function ContactPage() {
  return <ContactClient />;
}
