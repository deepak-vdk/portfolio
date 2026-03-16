import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "Sri Venkateswara College Of Engineering And Technology",
    period: "2024 – 2026",
    cgpa: "7.71",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Sri Venkateswara College Of Engineering And Technology",
    period: "2020 – 2024",
    cgpa: "7.97",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } }),
};

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-4"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground max-w-2xl mb-12 leading-relaxed"
        >
          Computer Science graduate with experience in frontend and backend development. Skilled in
          Angular, React, .NET Core, and SQL. Passionate about building scalable applications,
          solving real-world problems, and continuously learning modern technologies.
        </motion.p>

        <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
          <GraduationCap size={22} className="text-primary" /> Education
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {education.map((e, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-card rounded-xl p-6 card-shadow hover:card-shadow-hover transition-shadow border border-border"
            >
              <h4 className="font-display font-semibold mb-1">{e.degree}</h4>
              <p className="text-sm text-muted-foreground mb-2">{e.school}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-primary font-medium">{e.period}</span>
                <span className="text-muted-foreground">CGPA: {e.cgpa}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
