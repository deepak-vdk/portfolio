import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Human Resource Management System",
    techs: ["React", "FastAPI", "Python", "MySQL"],
    features: [
      "Employee record management",
      "Leave tracking system",
      "Stored procedures for database operations",
    ],
  },
  {
    title: "Employee Management Backend",
    techs: [".NET Core", "Entity Framework Core", "SQL Server"],
    features: [
      "RESTful APIs",
      "CRUD operations for employees",
      "Repository Pattern architecture",
    ],
  },
  {
    title: "College Enquiry Chatbot",
    techs: ["Python", "HTML5", "CSS3", "SQLite"],
    features: [
      "Chat interface for student queries",
      "FAQ database",
      "Dynamic responses",
    ],
  },
];

const allTechs = Array.from(new Set(projects.flatMap((p) => p.techs))).sort();

export default function Projects() {
  const [filter, setFilter] = useState<string | null>(null);
  const filtered = filter
    ? projects.filter((p) => p.techs.includes(filter))
    : projects;

  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-4"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>
        <p className="text-muted-foreground mb-8">A selection of things I've built.</p>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setFilter(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              !filter
                ? "gradient-bg text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
          >
            All
          </button>
          {allTechs.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === t
                  ? "gradient-bg text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-card rounded-xl p-6 card-shadow border border-border hover:card-shadow-hover transition-shadow group"
              >
                <h3 className="font-display font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <ul className="space-y-1.5 mb-4">
                  {p.features.map((f, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.techs.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
                  >
                    <Github size={15} /> Code
                  </a>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
                  >
                    <ExternalLink size={15} /> Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
