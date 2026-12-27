import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Hemanth Konduri • Contact",
  description:
    "Contact Hemanth Konduri for software engineering internships or freelance projects.",
};

export default function ContactPage() {
  return <ContactClient />;
}
