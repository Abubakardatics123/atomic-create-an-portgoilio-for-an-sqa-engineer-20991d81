"use client";

import { experiences } from "@/lib/data/experience";
import { MapPin, Calendar, Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 text-sm font-medium border border-indigo-500/20 mb-4">
            Work Experience
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            My <span className="gradient-text">Career Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            6+ years of progressive experience in software quality assurance across
            high-growth startups and established tech companies.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-sky-400 hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative flex gap-8">
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/25 flex-shrink-0 z-10">
                    {exp.logo}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 bg-muted/30 border border-border rounded-2xl p-6 card-hover group hover:border-indigo-500/30">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-indigo-500 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-indigo-400 font-semibold">{exp.company}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 text-sm text-muted-foreground flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-indigo-500" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-indigo-500" />
                        {exp.location}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Briefcase size={14} className="text-indigo-500" />
                        {exp.type}
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-5">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
