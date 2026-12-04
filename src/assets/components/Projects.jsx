import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlareHover from './GlareHover';
import ShinyText from './ShinyText.jsx';

const makeFallbackBanner = (title) => {
  const safeTitle = encodeURIComponent(title);
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%2305110d'/%3E%3Cstop offset='50%25' stop-color='%230b1f1a'/%3E%3Cstop offset='100%25' stop-color='%23091622'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23g)'/%3E%3Ctext x='50%25' y='52%25' dominant-baseline='middle' text-anchor='middle' fill='%234ade80' font-family='Inter,sans-serif' font-size='34' font-weight='800'%3E${safeTitle}%3C/text%3E%3C/svg%3E`;
};

const projects = [
  {
    id: 1,
    title: "AgriNexa",
    description: "AI-powered oil palm plantation intelligence platform covering Pollination Intelligence (Faster R-CNN MobileNetV3 inflorescence detection, IoU video tracking, field census, 7-day weather context, block map, expert review) and Self-Learning Intelligence (yield analytics, causal next-month forecast, Beaufils DRIS scoring, verified field feedback retraining).",
    github: "https://github.com/raagul-vc/agrinexa",
    technologies: ["Python", "FastAPI", "PyTorch", "Faster R-CNN", "React", "TypeScript", "SQLite"],
    image: `${import.meta.env.BASE_URL}images/project-agrinexa.svg`,
    category: "AI",
    year: "2026",
    architecture: "Field Capture (Photo/Video) → FastAPI Core → Faster R-CNN MobileNetV3 + IoU Tracker → SQLite & Open-Meteo Weather → React + TS Block Dashboard & Retrain Loop",
    highlights: [
      "Module 1 (Pollination Intelligence): Inflorescence detection & counting across photos/20–60s field videos, weevil/tag census, 7-day weather context, and expert label review.",
      "Module 2 (Self-Learning Intelligence): Block yield & age-peer analytics, causal next-month yield forecasting, Beaufils DRIS leaf nutrient scoring, and verified feedback retraining.",
      "Strict prototype grounding: every displayed metric comes from evaluated model detections or measured field records."
    ]
  },
  {
    id: 2,
    title: "AI Tech Radar",
    description: "Engineered an end-to-end automated intelligence pipeline to collect, summarize, and distribute live AI insights across GitHub trending repositories, ArXiv research papers, and Hacker News using the Gemini API, PostgreSQL, GitHub Actions, Telegram Bot API, and a live Hugging Face Space dashboard.",
    github: "https://github.com/raagul-vc/ai-tech-radar",
    liveUrl: "https://huggingface.co/spaces/raagul-vc/ai-tech-radar",
    technologies: ["Python", "Gemini API", "PostgreSQL", "GitHub REST API", "ArXiv RSS", "GitHub Actions", "Telegram Bot API"],
    image: `${import.meta.env.BASE_URL}images/project-radar.svg`,
    category: "AI",
    year: "2026",
    architecture: "GitHub Actions Cron → ArXiv RSS + GitHub API + Hacker News API → Gemini Summarizer → PostgreSQL Storage → Telegram Bot & Live Hugging Face Space",
    highlights: [
      "Automated daily ingestion tracking ArXiv AI papers, 30-day GitHub repository star velocity, and top Hacker News discussions.",
      "Gemini API summarization pipeline storing structured insights in PostgreSQL with scheduled GitHub Actions orchestration.",
      "Real-time distribution via Telegram Bot alerts and a public interactive Hugging Face Space dashboard."
    ]
  },
  {
    id: 3,
    title: "BuildSight AI",
    description: "Integrated cyber-physical construction intelligence platform featuring real-time worker safety & PPE analytics (YOLO11-Nano, ByteTrack, YuNet/SFace Re-ID), 9-stage monotonic progress monitoring (EfficientNet-B0 + HMM Viterbi), quantile schedule delay forecasting (Dual-Head GBDT + PyTorch LSTM + SHAP), and a 2-hop OSHA GraphRAG assistant.",
    github: "https://github.com/raagul-vc/civilsight-ai",
    technologies: ["Python", "YOLO11", "PyTorch", "EfficientNet-B0", "FastAPI", "React", "TypeScript", "MongoDB"],
    image: `${import.meta.env.BASE_URL}images/project-buildsight.svg`,
    category: "AI",
    year: "2026",
    architecture: "1080p CCTV/Drone Stream → YOLO11 + ByteTrack + SFace Re-ID → EfficientNet-B0 + HMM Viterbi (9-Stage SPI) → Dual-Head GBDT + LSTM + 2-Hop OSHA GraphRAG → FastAPI & React Portal",
    highlights: [
      "Module 1 (Safety & Re-ID): Fine-tuned YOLO11-Nano PPE detection with spatial-anatomical containment, HSV gating, ByteTrack, and YuNet/SFace 128D worker re-identification (98.4% compliance accuracy).",
      "Module 2 (9-Stage Progress): EfficientNet-B0 + 10-pass MC-Dropout + Monotonic HMM Viterbi sequence decoder eliminating stage flicker (88.9% test accuracy, κ = 0.88).",
      "Module 3 (Delay & GraphRAG): Dual-Head GBDT P10/P50/P90 quantile delay forecasting (MAE 0.77 days, R² 0.9182), SHAP attributions, and 2-hop NetworkX OSHA compliance retrieval."
    ]
  },
  {
    id: 4,
    title: "Fitness Tracker",
    description: "Full-stack web application that helps users track workouts, calculate BMI, and monitor daily calories. Includes secure user authentication and a clean, responsive user interface for managing fitness activities easily.",
    github: "https://github.com/raagul-vc/Fitness-Tracker",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    image: `${import.meta.env.BASE_URL}images/project-fitness.svg`,
    category: "Full Stack",
    year: "2025",
    architecture: "React.js Responsive UI → Express.js & Node.js REST API (Auth & Validation) → MongoDB Persistence (Workouts, BMI & Calorie Logs)",
    highlights: [
      "Secure user signup and login flow backed by Express.js REST APIs and MongoDB.",
      "Interactive workout logging, BMI calculator, and daily calorie monitoring dashboard.",
      "Clean, responsive component layout designed for fast daily routine tracking across devices."
    ]
  }
];

const filterTabs = ["All", "AI", "Full Stack"];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(project => project.category === filter);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="min-h-screen bg-transparent text-white py-16 md:py-28 relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 md:mb-14 text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-[#22d3ee] to-[#4ade80] leading-tight tracking-tight drop-shadow-lg text-center"
          style={{
            textShadow: "0 0 15px rgba(74, 222, 128, 0.3)"
          }}
        >
          <ShinyText 
            text="My Projects" 
            className="inline"
            speed={3}
          />
        </motion.h2>
        
        {/* Clean Filter Pills: All / AI / Full Stack */}
        <div className="flex justify-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-black/60 border border-gray-800 backdrop-blur-md shadow-lg">
            {filterTabs.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm md:text-base font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-green-500 to-cyan-500 text-black shadow-[0_0_18px_rgba(74,222,128,0.45)]"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Projects Grid */}
        <div className="grid gap-6 sm:gap-7 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={`${filter}-${project.id}`}
              initial={{ 
                opacity: 0, 
                y: 28
              }}
              whileInView={{ 
                opacity: 1, 
                y: 0 
              }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 16,
                duration: 0.5
              }}
              whileHover={{ y: -8 }}
              className="h-full flex flex-col"
            >
              <GlareHover
                width="100%"
                height="100%"
                background="transparent"
                borderRadius="16px"
                borderColor="rgba(74, 222, 128, 0.6)"
                glareColor="#4ade80"
                glareOpacity={0.5}
                glareSize={200}
                transitionDuration={400}
                className="border border-green-500/60 rounded-2xl backdrop-blur-md shadow-lg hover:shadow-green-500/40 transition-all duration-300 flex-grow flex flex-col group"
                style={{
                  boxShadow: "0 0 25px rgba(74, 222, 128, 0.4)",
                }}
              >
                <div className="p-4 sm:p-5 md:p-6 flex flex-col h-full w-full min-w-0">
                  {/* Project Banner Image */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="mb-4 md:mb-5 rounded-xl overflow-hidden w-full aspect-[1200/560] flex-shrink-0 shadow-lg bg-[#050911] border border-gray-800/80 cursor-pointer"
                  >
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = makeFallbackBanner(project.title);
                      }}
                    />
                  </div>
                  
                  {/* Project Category Badge */}
                  <div className="mb-2 md:mb-3">
                    <span className={`inline-block px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-sans font-bold rounded-full bg-transparent border transition-all duration-300 ${
                      project.category === "AI" 
                        ? "border-purple-500/50 text-purple-200 hover:border-purple-400 hover:text-purple-400 hover:drop-shadow-[0_0_8px_rgba(192,132,252,0.4)]" 
                        : "border-blue-500/50 text-blue-200 hover:border-blue-400 hover:text-blue-400 hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]"
                    }`}>
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-sans font-extrabold mb-2 md:mb-3 text-white tracking-tight transition-all duration-300 hover:text-green-400 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.4)]">
                    <ShinyText 
                      text={project.title} 
                      className="inline"
                      speed={4}
                    />
                  </h3>
                  
                  <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4 md:mb-5">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="px-2 py-1 md:px-3 md:py-1.5 bg-transparent rounded-lg text-xs font-sans font-bold text-gray-200 border border-gray-500/50 hover:border-green-400/70 transition-all duration-300 hover:text-green-400 hover:drop-shadow-[0_0_6px_rgba(74,222,128,0.3)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mb-4 md:mb-6 text-gray-300 leading-relaxed flex-grow font-sans font-medium text-sm md:text-base">
                    <ShinyText 
                      text={project.description} 
                      className="inline"
                      speed={5}
                      disabled={false}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between items-center gap-3 mt-6 pt-4 border-t border-gray-700/50">
                    <span className="text-sm text-gray-500">{project.year}</span>
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-gray-200 hover:text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg border border-gray-700 hover:border-green-400/60 bg-white/5 transition cursor-pointer"
                      >
                        Architecture
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:text-cyan-300 text-sm sm:text-base font-medium flex items-center"
                        >
                          Live Demo
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      )}
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-500 hover:text-green-400 text-sm sm:text-base font-medium flex items-center"
                      >
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-5 w-5 mr-1.5" 
                          viewBox="0 0 20 20" 
                          fill="currentColor"
                        >
                          <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                        </svg>
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </GlareHover>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Architecture & Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#090d14] border border-green-500/40 shadow-[0_0_40px_rgba(74,222,128,0.2)] p-4 sm:p-6 md:p-8 text-white"
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
                <div>
                  <span className="inline-block px-3 py-1 text-xs font-bold rounded-full border border-green-500/40 text-green-400 mb-2">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="rounded-xl overflow-hidden bg-[#050911] border border-gray-800 mb-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-72 object-contain mx-auto"
                />
              </div>

              <div className="mb-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                  System Pipeline
                </h4>
                <p className="text-xs sm:text-sm font-mono text-gray-200 bg-black/60 border border-gray-800 rounded-lg p-3 leading-relaxed break-words">
                  {selectedProject.architecture}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-green-400 mb-2">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm md:text-base text-gray-300">
                      <span className="text-green-400 mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold text-gray-200 bg-white/5 border border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-gray-800">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/25 text-sm font-semibold transition"
                  >
                    Open Live Demo ↗
                  </a>
                )}
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-green-500 text-black hover:bg-green-400 text-sm font-bold transition"
                >
                  View Repository on GitHub ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
