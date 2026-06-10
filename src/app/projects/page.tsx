import Projects from "@/components/sections/Projects";
import ScrollProgress from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Bunty Patil — Data Analyst",
  description:
    "Data analytics projects by Bunty Patil including Business Insights 360 and Sales Analytics dashboards.",
};

export default function ProjectsPage() {
  return (
    <>
      <ScrollProgress />
      <div className="pt-16">
        <Projects />
      </div>
    </>
  );
}
