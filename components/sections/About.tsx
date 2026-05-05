"use client";

import { Download, CheckCircle } from "lucide-react";

const highlights = [
  "6+ years of hands-on SQA experience across fintech, SaaS, and e-commerce domains",
  "Expert in building scalable test automation frameworks from scratch",
  "Strong advocate for shift-left testing and quality-first engineering culture",
  "Experienced in leading QA teams and mentoring junior engineers",
  "Proficient in both manual and automated testing across web, API, and mobile",
  "ISTQB Advanced Level certified with deep knowledge of testing methodologies",
];

const personalInfo = [
  { label: "Location", value: "San Francisco, CA" },
  { label: "Experience", value: "6+ Years" },
  { label: "Availability", value: "Open to Opportunities" },
  { label: "Work Mode", value: "Remote / Hybrid" },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 text-sm font-medium border border-indigo-500/20 mb-4">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Passionate About{" "}
            <span className="gradient-text">Quality Engineering</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I believe great software starts with great testing. Here&apos;s a bit about who I am.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Avatar + Info */}
          <div className="flex flex-col items-center lg:items-start gap-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-56 h-56 rounded-2xl overflow-hidden border-4 border-indigo-500/30 shadow-2xl shadow-indigo-500/20 animate-pulse-glow">
                <img
                  src="/images/sqa-engineer-professional-headshot.jpg"
                  alt="Alex Morgan - SQA Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge overlay */}
              <div className="absolute -bottom-4 -right-4 bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg">
                6+ Yrs Exp
              </div>
              {/* Status dot */}
              <div className="absolute -top-2 -right-2 flex items-center gap-1.5 bg-background border border-border rounded-full px-3 py-1.5 text-xs font-medium shadow-lg">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available
              </div>
            </div>

            {/* Personal Info Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {personalInfo.map((info) => (
                <div
                  key={info.label}
                  className="bg-muted/50 border border-border rounded-xl p-4 hover:border-indigo-500/30 transition-colors"
                >
                  <div className="text-xs text-muted-foreground mb-1">{info.label}</div>
                  <div className="text-sm font-semibold text-foreground">{info.value}</div>
                </div>
              ))}
            </div>

            {/* Download Resume */}
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 rounded-xl gradient-bg text-white font-semibold hover:opacity-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-indigo-500/25"
            >
              <Download size={18} />
              Download Full Resume
            </a>
          </div>

          {/* Right: Bio + Highlights */}
          <div className="space-y-6">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed text-lg">
                I&apos;m <strong className="text-foreground">Alex Morgan</strong>, a Senior SQA
                Engineer with over 6 years of experience building quality into software products
                from the ground up. My journey started with manual testing, but I quickly fell in
                love with automation — and I&apos;ve been building frameworks ever since.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in designing and implementing end-to-end test automation architectures
                using modern tools like <strong className="text-indigo-400">Playwright</strong>,{" "}
                <strong className="text-indigo-400">Cypress</strong>, and{" "}
                <strong className="text-indigo-400">Selenium</strong>. I&apos;m passionate about
                integrating quality practices into CI/CD pipelines and fostering a culture where
                quality is everyone&apos;s responsibility.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I&apos;m not writing test scripts, you&apos;ll find me contributing to
                open-source QA tools, writing technical articles on test automation best practices,
                or mentoring the next generation of QA engineers.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-3 pt-4">
              <h3 className="text-lg font-semibold text-foreground">What I bring to the table:</h3>
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-indigo-500 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
