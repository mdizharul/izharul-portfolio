import React from "react";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleDark = () => setDark((d) => !d);

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        dark
          ? "bg-gradient-to-br from-slate-950 via-slate-900 to-[#020c1b] text-slate-100"
          : "bg-gradient-to-br from-slate-50 via-sky-50 to-indigo-50 text-slate-900"
      }`}
    >
      {/* Animated background orbs */}
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <Navbar dark={dark} toggleDark={toggleDark} />

      <main className="flex-grow">
        <Hero dark={dark} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="relative z-10 py-8 text-center border-t border-white/10 dark:border-slate-800/60">
        <p className="text-sm text-slate-500 dark:text-slate-500">
          &copy; {new Date().getFullYear()} MD Izharul Ansari &mdash; Built with
          React + Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
