import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Vaikhari Technologies",
    role: "Junior Software Engineer (Freelance)",
    period: "March 2025 – July 2025",
    tasks: [
      "Worked on Angular frontend development",
      "Fixed UI bugs and improved UX",
      "Contributed to real-time web applications",
    ],
  },
  {
    company: "Mind X",
    role: "Software Developer Intern",
    period: "March 2024 – June 2024",
    tasks: [
      "Research and development of AI enhancements",
      "Developed ERP modules using Core Java",
      "Participated in knowledge transfer sessions",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding" style={{ background: "var(--gradient-bg)" }}>
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-12"
        >
          Work <span className="gradient-text">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-2.5 md:left-4.5 top-1 w-3.5 h-3.5 rounded-full gradient-bg border-2 border-background" />

                <div className="bg-card rounded-xl p-6 card-shadow border border-border">
                  <div className="flex items-start gap-3 mb-3">
                    <Briefcase size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-display font-semibold">{exp.role}</h3>
                      <p className="text-sm text-muted-foreground">
                        {exp.company} · {exp.period}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2 ml-7">
                    {exp.tasks.map((t, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
