"use client";

import { useState } from "react";
import { Mail, MapPin, Linkedin, Github, Send, CheckCircle, AlertCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormStatus {
  type: "idle" | "loading" | "success" | "error";
  message: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "" });

    // Simulate form submission (replace with EmailJS in production)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock success
    setStatus({
      type: "success",
      message: "Message sent successfully! I'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setStatus({ type: "idle", message: "" }), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "alex.morgan@email.com",
      href: "mailto:alex.morgan@email.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "San Francisco, CA (Remote)",
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/alexmorgan-sqa",
      href: "https://linkedin.com/in/alexmorgan-sqa",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/alexmorgan",
      href: "https://github.com/alexmorgan",
    },
  ];

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 text-sm";

  return (
    <section id="contact" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 text-sm font-medium border border-indigo-500/20 mb-4">
            Contact
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have a project in mind or looking for a quality engineering expert? I&apos;d love to
            hear from you. Let&apos;s build something great together.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Get In Touch</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I&apos;m currently open to new opportunities — whether it&apos;s a full-time role,
                contract work, or consulting. My inbox is always open.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                const content = (
                  <div className="flex items-center gap-4 p-4 bg-background border border-border rounded-xl hover:border-indigo-500/30 transition-colors group">
                    <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{info.label}</div>
                      <div className="text-sm font-medium text-foreground group-hover:text-indigo-500 transition-colors">
                        {info.value}
                      </div>
                    </div>
                  </div>
                );
                return info.href ? (
                  <a key={info.label} href={info.href} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={info.label}>{content}</div>
                );
              })}
            </div>

            {/* Availability badge */}
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-500 font-semibold text-sm">Available for Work</span>
              </div>
              <p className="text-muted-foreground text-xs">
                Typical response time: within 24 hours
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-background border border-border rounded-2xl p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name <span className="text-indigo-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address <span className="text-indigo-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Subject <span className="text-indigo-500">*</span>
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select a subject...</option>
                  <option value="job-opportunity">Job Opportunity</option>
                  <option value="contract-work">Contract / Freelance Work</option>
                  <option value="consulting">QA Consulting</option>
                  <option value="collaboration">Open Source Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message <span className="text-indigo-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell me about your project, role, or how I can help..."
                  className={inputClass + " resize-none"}
                />
              </div>

              {/* Status message */}
              {status.type !== "idle" && status.type !== "loading" && (
                <div
                  className={
                    "flex items-center gap-3 p-4 rounded-xl text-sm font-medium " +
                    (status.type === "success"
                      ? "bg-green-500/10 border border-green-500/20 text-green-500"
                      : "bg-red-500/10 border border-red-500/20 text-red-500")
                  }
                >
                  {status.type === "success" ? (
                    <CheckCircle size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === "loading"}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl gradient-bg text-white font-semibold text-base hover:opacity-90 hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-indigo-500/25 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
              >
                {status.type === "loading" ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
