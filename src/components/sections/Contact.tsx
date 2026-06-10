"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle2,
} from "lucide-react";
import { resumeData } from "@/data/resume";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `*New Message from Portfolio*\n\n*Name:* ${formState.name}\n*Email:* ${formState.email}\n*Subject:* ${formState.subject}\n\n*Message:*\n${formState.message}`;
    const waUrl = `https://wa.me/918866851979?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank");

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: resumeData.contact.email,
      href: `mailto:${resumeData.contact.email}`,
      color: "from-red-500 to-pink-600",
    },
    {
      icon: Phone,
      label: "Phone",
      value: resumeData.contact.phone,
      href: `tel:${resumeData.contact.phone}`,
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Gandhinagar, Gujarat, India",
      href: "#",
      color: "from-blue-500 to-indigo-600",
    },
  ];

  return (
    <section className="bg-slate-50 dark:bg-[#080c18]">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">Get in Touch</span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Have a project in mind or want to discuss data analytics
            opportunities? I&apos;d love to hear from you.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Contact info */}
          <AnimatedSection direction="left" className="space-y-6">
            {/* Contact cards */}
            {contactCards.map(({ icon: Icon, label, value, href, color }, i) => (
              <motion.a
                key={i}
                href={href}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 glass-card p-5 rounded-2xl hover:border-blue-400/30 dark:hover:border-blue-500/30 transition-all duration-300 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-md`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                    {label}
                  </div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {value}
                  </div>
                </div>
              </motion.a>
            ))}

            {/* Social links */}
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">
                Find me online
              </h3>
              <div className="flex gap-4">
                <a
                  href={resumeData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 flex-1 py-3 px-4 rounded-xl bg-[#0077b5] hover:bg-[#005885] text-white font-medium text-sm transition-all hover:scale-105"
                >
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </a>
                <a
                  href={resumeData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 flex-1 py-3 px-4 rounded-xl bg-[#1a1a2e] dark:bg-slate-700 hover:bg-[#0d0d1a] dark:hover:bg-slate-600 text-white font-medium text-sm transition-all hover:scale-105"
                >
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Right — Contact form */}
          <AnimatedSection direction="right">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
                Send a Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    WhatsApp Opened!
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Your message is ready in WhatsApp — just hit send!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            email: e.target.value,
                          }))
                        }
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="Project Inquiry / Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
