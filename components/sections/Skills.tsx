"use client";

import { skillCategories, toolBadges } from "@/lib/data/skills";

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 text-sm font-medium border border-indigo-500/20 mb-4">
            Technical Skills
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit built over 6+ years of quality engineering across diverse
            domains and technology stacks.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category) => {
            const gradientClass = "bg-gradient-to-br " + category.color;
            const barClass = "h-full bg-gradient-to-r " + category.color + " rounded-full transition-all duration-1000";
            return (
              <div
                key={category.id}
                className="bg-background border border-border rounded-2xl p-6 card-hover group"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={"w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-lg " + gradientClass}>
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-foreground">{category.category}</h3>
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-muted-foreground">{skill.name}</span>
                        <span className="text-xs font-medium text-indigo-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={barClass}
                          style={{ width: skill.level + "%" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-background border border-border rounded-2xl p-8">
          <h3 className="text-center text-lg font-semibold text-foreground mb-6">
            Tools &amp; Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {toolBadges.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-full bg-muted border border-border text-sm font-medium text-muted-foreground hover:border-indigo-500/50 hover:text-indigo-500 hover:bg-indigo-500/5 transition-all duration-200 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
