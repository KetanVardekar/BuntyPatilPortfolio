"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Star, CheckCircle2 } from "lucide-react";
import { resumeData } from "@/data/resume";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Education() {
  return (
    <section className="bg-white dark:bg-[#0a0e1a]">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">Background</span>
          <h2 className="section-title">
            Education &{" "}
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Academic foundation and professional certifications that underpin my
            data analytics expertise.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Education */}
          <AnimatedSection direction="left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-blue-500" />
              Education
            </h3>
            <div className="space-y-5">
              {resumeData.education.map((edu, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -3 }}
                  className="glass-card p-6 rounded-2xl hover:border-blue-400/30 dark:hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
                    >
                      <GraduationCap className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">
                        {edu.institution}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="text-slate-500 dark:text-slate-400">
                          📍 {edu.location}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          🎓 {edu.year}
                        </span>
                        <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 font-bold text-sm">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          CGPA: {edu.cgpa}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* Certifications */}
          <AnimatedSection direction="right">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-blue-500" />
              Certifications
            </h3>
            <div className="space-y-4">
              {resumeData.certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  whileHover={{ y: -2, x: 2 }}
                  className="glass-card p-5 rounded-2xl hover:border-blue-400/30 dark:hover:border-blue-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center flex-shrink-0 text-xl shadow-md`}
                    >
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-blue-600 dark:text-blue-400 text-xs font-medium mb-2">
                        {cert.issuer}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.topics.map((topic, j) => (
                          <span
                            key={j}
                            className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                          >
                            <CheckCircle2 className="w-2.5 h-2.5 text-green-500" />
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
