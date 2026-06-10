import About from "@/components/sections/About";
import ScrollProgress from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Bunty Patil — Data Analyst",
  description:
    "Learn about Bunty Patil's background, experience, and passion for data analytics.",
};

export default function AboutPage() {
  return (
    <>
      <ScrollProgress />
      <div className="pt-16">
        <About />
      </div>
    </>
  );
}
