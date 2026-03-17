import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";

const roles = ["Software Developer", "Frontend Engineer", "Full-Stack Builder"];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (displayed.length < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="section-container w-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-primary font-medium mb-4 text-sm tracking-wide uppercase">
            Hello, I'm
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold mb-4 leading-tight">
            Deepak Kumar
          </h1>
          <div className="h-10 mb-6">
            <span className="text-2xl sm:text-3xl font-display font-medium gradient-text">
              {displayed}
            </span>
            <span className="inline-block w-0.5 h-7 bg-primary animate-pulse ml-1 align-middle" />
          </div>
          <p className="text-muted-foreground text-lg max-w-xl mb-10 leading-relaxed">
            Computer Science Graduate building modern web applications with Angular, React, and .NET.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="gradient-bg px-6 py-3 rounded-lg text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              View Projects <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-border bg-card text-foreground font-medium text-sm hover:bg-secondary transition-colors flex items-center gap-2"
            >
              <Mail size={16} /> Contact Me
            </a>
            <a
              href="./resume.pdf"              target="_blank"
              className="px-6 py-3 rounded-lg border border-border bg-card text-foreground font-medium text-sm hover:bg-secondary transition-colors flex items-center gap-2"
            >
              <Download size={16} /> Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
