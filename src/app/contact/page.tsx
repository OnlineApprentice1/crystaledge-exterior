import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get a free quote for pressure washing and exterior cleaning in Peterborough. Call ${siteConfig.phone} or fill out our online form.`,
};

export default function ContactPage() {
  return <ContactContent />;
}
