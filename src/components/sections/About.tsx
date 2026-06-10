"use client";

import { motion } from "framer-motion";
import {
  User,
  MapPin,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  Github,
  Linkedin,
  CheckCircle2,
} from "lucide-react";
import { resumeData } from "@/data/resume";
import AnimatedSection from "@/components/ui/AnimatedSection";

const highlights = [
  "3+ years of professional data analysis experience",
  "Expertise in workforce management and KPI reporting",
  "Healthcare and pharmaceutical data background",
  "Proficient in Excel, SQL, Power BI, Tableau, and Python",
  "Track record of automating reports and saving time",
  "Experience working with international stakeholders",
];

export default function About() {
  return (
    <section className="bg-white dark:bg-[#0a0e1a]">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">About Me</span>
          <h2 className="section-title">
            Passionate about{" "}
            <span className="gradient-text">Data & Insights</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A results-driven analyst who transforms complex datasets into clear,
            actionable strategies for businesses.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Profile Card */}
          <AnimatedSection direction="left">
            <div className="glass-card p-8 rounded-2xl">
              {/* Avatar */}
              <div className="flex items-center gap-5 mb-8">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-blue-500/30">
                  BP
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {resumeData.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    {resumeData.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 text-slate-500 dark:text-slate-400 text-sm">
                    <MapPin className="w-3.5 h-3.5" />
                    Gandhinagar, Gujarat, India
                  </div>
                </div>
              </div>

              {/* Info rows */}
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: Briefcase,
                    label: "Current Role",
                    value: "Data Analyst @ TELUS Digital",
                  },
                  {
                    icon: GraduationCap,
                    label: "Education",
                    value: "B.E. Chemical Engineering — GTU",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: resumeData.contact.email,
                    href: `mailto:${resumeData.contact.email}`,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: resumeData.contact.phone,
                    href: `tel:${resumeData.contact.phone}`,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                        >
                          {value}
                        </a>
                      ) : (
                        <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                          {value}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="flex gap-3">
                <a
                  href={resumeData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all hover:scale-105"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href={resumeData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-sm font-medium transition-all hover:scale-105"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Right — About text + highlights */}
          <AnimatedSection direction="right" className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-500" />
                My Story
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {resumeData.summary}
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                With a background in Chemical Engineering, I developed a strong
                analytical mindset that I&apos;ve channeled into data analysis.
                My journey spans workforce management at TELUS Digital,
                healthcare analytics at NSK Hospitals, and pharmaceutical
                operations at Alembic — giving me a broad, cross-industry
                perspective.
              </p>
            </div>

            {/* Highlights */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Key Highlights
              </h3>
              <ul className="space-y-3">
                {highlights.map((highlight, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    {highlight}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {resumeData.stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass-card p-5 rounded-xl text-center group hover:border-blue-400/50 transition-all"
                >
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-2xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
