"use client";

import { certifications, education } from "@/lib/data/certifications";
import { ExternalLink, Award, GraduationCap } from "lucide-react";

export function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 text-sm font-medium border border-indigo-500/20 mb-4">
            Credentials
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Certifications &amp;{" "}
            <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Continuously investing in professional development and staying current with
            industry standards and emerging technologies.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Award size={24} className="text-indigo-500" />
            <h3 className="text-2xl font-bold text-foreground">Professional Certifications</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((cert) => {
              const gradientClass = "bg-gradient-to-br " + cert.color;
              return (
                <div
                  key={cert.id}
                  className="bg-muted/30 border border-border rounded-2xl p-6 card-hover group hover:border-indigo-500/30 flex flex-col"
                >
                  {/* Icon + Issuer */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={"w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg " + gradientClass}>
                      {cert.icon}
                    </div>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-muted-foreground hover:text-indigo-500 hover:bg-indigo-500/10 transition-colors"
                        aria-label="Verify credential"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  {/* Name */}
                  <h4 className="font-semibold text-foreground text-sm leading-snug mb-2 group-hover:text-indigo-500 transition-colors flex-1">
                    {cert.name}
                  </h4>

                  {/* Issuer + Date */}
                  <div className="mt-auto pt-4 border-t border-border space-y-1">
                    <div className="text-xs font-medium text-indigo-400">{cert.issuer}</div>
                    <div className="text-xs text-muted-foreground">{cert.date}</div>
                    {cert.credentialId && (
                      <div className="text-xs text-muted-foreground font-mono">
                        ID: {cert.credentialId}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap size={24} className="text-indigo-500" />
            <h3 className="text-2xl font-bold text-foreground">Education</h3>
          </div>
          <div className="grid md:grid-cols-1 gap-5">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="bg-gradient-to-br from-indigo-500/5 to-sky-400/5 border border-indigo-500/20 rounded-2xl p-8 card-hover"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                      {edu.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-foreground">{edu.degree}</h4>
                      <p className="text-indigo-400 font-semibold">{edu.institution}</p>
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                        <span>{edu.period}</span>
                        <span>{edu.location}</span>
                        {edu.gpa && <span className="text-green-500 font-medium">GPA: {edu.gpa}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 md:text-right">
                    {edu.highlights.map((h, i) => (
                      <div key={i} className="text-sm text-muted-foreground flex items-center gap-2 md:justify-end">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                        {h}
                      </div>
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
