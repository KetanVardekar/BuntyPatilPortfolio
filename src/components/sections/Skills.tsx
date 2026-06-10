"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import AnimatedSection from "@/components/ui/AnimatedSection";

function SkillBar({ level, delay }: { level: number; delay: number }) {
  return (
    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
      />
    </div>
  );
}

export default function Skills() {
  return (
    <section className="bg-slate-50 dark:bg-[#080c18]">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">Expertise</span>
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A comprehensive toolkit built through real-world experience in data
            analysis, visualization, and reporting.
          </p>
        </AnimatedSection>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeData.skills.map((skill, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card p-6 rounded-2xl group hover:border-blue-400/30 dark:hover:border-blue-500/30 transition-all duration-300 h-full"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-xl shadow-md`}
                  >
                    {skill.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      {skill.category}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <SkillBar level={skill.level} delay={index * 0.1 + 0.3} />
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 w-10 text-right flex-shrink-0">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Skill badges */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/50 hover:border-blue-400/50 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Additional tools section */}
        <AnimatedSection className="mt-12">
          <div className="glass-card p-8 rounded-2xl text-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
              Additional Tools & Systems
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "SAP",
                "WINDS",
                "LIMS",
                "GCP",
                "iEX",
                "Power Query",
                "DAX Studio",
                "Conditional Formatting",
                "Data Validation",
                "ETL Pipelines",
                "Root Cause Analysis",
                "KPI Monitoring",
              ].map((tool, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-700/50 border border-slate-200 dark:border-slate-700/50 text-slate-700 dark:text-slate-300 text-sm font-medium cursor-default hover:border-blue-400/50 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
