import { motion } from "framer-motion";

const categories = [
  {
    label: "Languages",
    skills: ["C#", "JavaScript", "TypeScript", "SQL", "Core Java"],
  },
  {
    label: "Frontend",
    skills: ["Angular", "React", "HTML", "CSS", "Bootstrap"],
  },
  {
    label: "Backend",
    skills: [".NET Core", "ASP.NET", "REST APIs"],
  },
  {
    label: "Databases",
    skills: ["SQL Server", "MySQL"],
  },
  {
    label: "Tools",
    skills: ["Postman", "Swagger"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding"
      style={{ background: "var(--gradient-bg)" }}
    >
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-12"
        >
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-card rounded-xl p-6 card-shadow border border-border"
            >
              <h3 className="font-display font-semibold mb-4 text-primary">{cat.label}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="text-sm px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
