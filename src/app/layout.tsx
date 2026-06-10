import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/layout/ThemeProvider";

export const metadata: Metadata = {
  title: "Bunty Patil | Data Analyst",
  description:
    "Results-driven Data Analyst with 3+ years of experience in workforce management, healthcare, and pharmaceutical reporting. Skilled in Excel, SQL, Power BI, Tableau, and Python.",
  keywords: [
    "Data Analyst",
    "Power BI",
    "SQL",
    "Excel",
    "Tableau",
    "Looker Studio",
    "Python",
    "Dashboard",
    "KPI",
    "Bunty Patil",
  ],
  authors: [{ name: "Bunty Patil" }],
  openGraph: {
    title: "Bunty Patil | Data Analyst",
    description:
      "Results-driven Data Analyst with 3+ years of experience in workforce management, healthcare, and pharmaceutical reporting.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
