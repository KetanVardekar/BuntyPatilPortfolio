"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Calendar, ChevronRight } from "lucide-react";
import { resumeData } from "@/data/resume";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Projects() {
  return (
    <section className="bg-white dark:bg-[#0a0e1a]">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Real-world analytics projects showcasing skills in Power BI, Excel,
            and data storytelling.
          </p>
        </AnimatedSection>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {resumeData.projects.map((project, index) => (
            <AnimatedSection key={index} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl overflow-hidden group hover:border-blue-400/30 dark:hover:border-blue-500/30 transition-all duration-300 h-full flex flex-col"
              >
                {/* Top gradient banner */}
                <div
                  className={`h-2 bg-gradient-to-r ${project.color} opacity-90`}
                />

                <div className="p-7 flex-1 flex flex-col">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          {project.domain}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                          <Calendar className="w-3 h-3" />
                          {project.date}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:scale-110 transition-all"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:scale-110 transition-all"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800/50 font-medium"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>

                  {/* Responsibilities */}
                  <div className="mt-auto">
                    <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                      What I did
                    </h4>
                    <ul className="space-y-2">
                      {project.responsibilities.map((r, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection className="text-center mt-12">
          <p className="text-slate-500 dark:text-slate-400 mb-4 text-sm">
            Want to see more of my work?
          </p>
          <a
            href={resumeData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <Github className="w-4 h-4" />
            View GitHub
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
