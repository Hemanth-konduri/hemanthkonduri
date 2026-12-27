import type { Metadata } from "next";
import { PrivacyPolicyClient } from "@/components/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Hemanth Konduri • Privacy Policy (DPDP Act)",
  description:
    "Privacy notice under India's Digital Personal Data Protection Act, 2023 (DPDP Act) for contact form submissions.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
