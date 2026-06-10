import Education from "@/components/sections/Education";
import ScrollProgress from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education | Bunty Patil — Data Analyst",
  description:
    "Bunty Patil's academic background and professional certifications in data analytics.",
};

export default function EducationPage() {
  return (
    <>
      <ScrollProgress />
      <div className="pt-16">
        <Education />
      </div>
    </>
  );
}
