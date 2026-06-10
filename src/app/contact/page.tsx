import Contact from "@/components/sections/Contact";
import ScrollProgress from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Bunty Patil — Data Analyst",
  description:
    "Get in touch with Bunty Patil for data analytics opportunities, collaborations, or inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <ScrollProgress />
      <div className="pt-16">
        <Contact />
      </div>
    </>
  );
}
