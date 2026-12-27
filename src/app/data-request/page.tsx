import type { Metadata } from "next";
import { DataRequestClient } from "@/components/DataRequestClient";

export const metadata: Metadata = {
  title: "Hemanth Konduri • Data Rights Request (DPDP Act)",
  description:
    "Submit a request to access, correct, update, or erase your personal data under India's DPDP Act, 2023.",
};

export default function DataRequestPage() {
  return <DataRequestClient />;
}
