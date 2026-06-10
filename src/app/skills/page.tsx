import Skills from "@/components/sections/Skills";
import ScrollProgress from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills | Bunty Patil — Data Analyst",
  description:
    "Bunty Patil's technical skills including Excel, SQL, Power BI, Python, Tableau, and Looker Studio.",
};

export default function SkillsPage() {
  return (
    <>
      <ScrollProgress />
      <div className="pt-16">
        <Skills />
      </div>
    </>
  );
}
