import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Professional pressure washing, soft washing, deck restoration, roof cleaning, and commercial exterior cleaning in Peterborough and the Kawarthas.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
