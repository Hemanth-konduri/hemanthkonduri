import type { Metadata } from "next";
import { WorksClient } from "@/components/WorksClient";

export const metadata: Metadata = {
  title: "Hemanth Konduri • Works",
  description:
    "Selected full-stack engineering, web apps, and interactive UI projects.",
};

export default function WorksPage() {
  return <WorksClient />;
}
