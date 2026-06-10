import Experience from "@/components/sections/Experience";
import ScrollProgress from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience | Bunty Patil — Data Analyst",
  description:
    "Bunty Patil's professional experience across TELUS Digital, NSK Hospitals, and Alembic Pharmaceuticals.",
};

export default function ExperiencePage() {
  return (
    <>
      <ScrollProgress />
      <div className="pt-16">
        <Experience />
      </div>
    </>
  );
}
