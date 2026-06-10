"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";
import { resumeData } from "@/data/resume";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Experience() {
  return (
    <section className="bg-slate-50 dark:bg-[#080c18]">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">Work History</span>
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            3+ years of hands-on experience across workforce management,
            healthcare, and pharmaceutical industries.
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-[7.5rem] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-transparent" />

          <div className="space-y-12">
            {resumeData.experience.map((exp, index) => (
              <AnimatedSection key={index} delay={index * 0.15}>
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Left — date column */}
                  <div className="md:w-28 flex-shrink-0 flex md:flex-col md:items-end items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} shadow-lg hidden md:block md:mr-[-1.125rem] relative z-10`}
                    />
                    <span className="text-xs text-slate-500 dark:text-slate-400 text-right leading-tight">
                      {exp.duration}
                    </span>
                  </div>

                  {/* Right — card */}
                  <div className="flex-1">
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="glass-card p-6 rounded-2xl group hover:border-blue-400/30 dark:hover:border-blue-500/30 transition-all duration-300"
                    >
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg flex-shrink-0`}
                          >
                            <Briefcase className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                              {exp.role}
                            </h3>
                            <p className="text-blue-600 dark:text-blue-400 font-semibold">
                              {exp.company}
                            </p>
                            <div className="flex flex-wrap items-center gap-3 mt-1 text-slate-500 dark:text-slate-400 text-xs">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {exp.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {exp.duration}
                              </span>
                              <span className="tag text-[10px] py-0.5">{exp.type}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {exp.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50"
                          >
                            {h}
                          </span>
                        ))}
                      </div>

                      {/* Responsibilities */}
                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((resp, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                          >
                            <ChevronRight className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
