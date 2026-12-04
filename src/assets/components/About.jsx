import React from 'react';
import { motion } from 'framer-motion';
import LogoLoop from './LogoLoop.jsx';
import ShinyText from './ShinyText.jsx';

const About = () => {
  const descriptionContainer = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.15 }
    }
  };

  const fadeSlideItem = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeInOut' }
    }
  };

  const rawLogos = [
    { icon: <i className="devicon-python-plain colored text-4xl"></i>, label: 'Python' },
    { icon: <i className="devicon-pytorch-original colored text-4xl"></i>, label: 'PyTorch' },
    { icon: <i className="devicon-tensorflow-original colored text-4xl"></i>, label: 'TensorFlow' },
    { icon: <i className="devicon-opencv-plain colored text-4xl"></i>, label: 'OpenCV' },
    { icon: <span className="text-4xl">🤗</span>, label: 'Hugging Face' },
    { icon: <i className="devicon-fastapi-plain colored text-4xl"></i>, label: 'FastAPI' },
    { icon: <i className="devicon-react-original colored text-4xl"></i>, label: 'React' },
    { icon: <i className="devicon-typescript-plain colored text-4xl"></i>, label: 'TypeScript' },
    { icon: <i className="devicon-postgresql-plain colored text-4xl"></i>, label: 'PostgreSQL' },
    { icon: <i className="devicon-mongodb-plain colored text-4xl"></i>, label: 'MongoDB' },
    { icon: <i className="devicon-java-plain colored text-4xl"></i>, label: 'Java' },
    { icon: <i className="devicon-github-original text-4xl text-white"></i>, label: 'GitHub' }
  ];

  const logos = rawLogos.map(({ icon, label }) => ({
    node: (
      <div className="flex flex-col items-center justify-center gap-2 px-2 py-1 leading-normal">
        {icon}
        <span className="text-xs font-medium text-gray-300 whitespace-nowrap tracking-wide">
          {label}
        </span>
      </div>
    ),
    alt: label,
    ariaLabel: label
  }));

  const skillCategories = [
    {
      title: "AI, Vision & ML",
      items: [
        "PyTorch",
        "TensorFlow",
        "Faster R-CNN",
        "YOLO11",
        "OpenCV",
        "Hugging Face",
        "scikit-learn",
        "Generative AI",
        "Gemini API"
      ]
    },
    {
      title: "Backend, APIs & Data",
      items: [
        "Python",
        "FastAPI",
        "Flask",
        "Node.js",
        "SQLAlchemy",
        "Pydantic",
        "PostgreSQL",
        "MongoDB",
        "SQL / SQLite"
      ]
    },
    {
      title: "Frontend & Engineering",
      items: [
        "React",
        "TypeScript",
        "JavaScript",
        "Java",
        "Tailwind CSS",
        "REST APIs",
        "GitHub Actions",
        "Pytest",
        "Playwright"
      ]
    }
  ];

  return (
    <section id="about" className="min-h-screen bg-transparent text-white py-16 sm:py-20 md:py-28 relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* About me heading with modern typography */}
          <h2 className="font-inter font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10 md:mb-16 text-center md:text-left text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-[#22d3ee] to-[#4ade80] leading-tight tracking-tight drop-shadow-lg">
            About Me
          </h2>

          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
            {/* Left side - Profile Image */}
            <div className="w-full md:w-1/3">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="rounded-full overflow-hidden w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 mx-auto bg-gradient-to-b from-[#4ade80] to-transparent p-1"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/profile.jpeg`}
                  alt="Raagul VC - AI & Full-Stack"
                  className="w-full h-full object-cover object-[50%_35%] rounded-full bg-gray-800"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23111827'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%234ade80' font-family='Inter,sans-serif' font-size='64' font-weight='800'%3ERV%3C/text%3E%3C/svg%3E";
                  }}
                />
              </motion.div>
            </div>

            {/* Right side - Content */}
            <div className="w-full md:w-2/3 space-y-6 md:space-y-8">
              <motion.div
                variants={descriptionContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.2 }}
              >
                <motion.div
                  variants={fadeSlideItem}
                  className="font-inter font-medium text-base sm:text-lg md:text-xl leading-relaxed tracking-wide text-gray-200 mb-5 md:mb-6"
                >
                  <ShinyText
                    text="Hi there! I'm Raagul VC, an AI  Developer, focused on building production Computer Vision, Object Detection, and end-to-end AI web platforms from dataset engineering to deployment."
                    className="inline"
                    speed={4}
                    disabled={false}
                  />
                </motion.div>

                <motion.div
                  variants={fadeSlideItem}
                  className="font-inter font-medium text-base sm:text-lg md:text-xl leading-relaxed tracking-wide text-gray-200"
                >
                  <ShinyText
                    text="I work across PyTorch, TensorFlow, Faster R-CNN, YOLO, OpenCV, and Generative AI pipelines alongside FastAPI, React, TypeScript, and automated CI workflows to ship reliable end-to-end AI systems."
                    className="inline"
                    speed={4}
                    disabled={false}
                  />
                </motion.div>
              </motion.div>

              {/* Skills section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-4 md:pt-8"
              >
                <h3 className="font-inter font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-6 md:mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] via-[#4ade80] to-[#22d3ee] leading-tight tracking-wide drop-shadow-md">
                  Here are my main skills:
                </h3>
                <LogoLoop
                  logos={logos}
                  speed={60}
                  direction="left"
                  logoHeight={40}
                  gap={32}
                  pauseOnHover={true}
                  scaleOnHover={true}
                  className="justify-center"
                />

                {/* Categorized Skills in Words */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {skillCategories.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-xl border border-green-500/30 bg-black/50 backdrop-blur-sm p-4"
                    >
                      <h4 className="text-sm font-bold text-green-400 mb-3 tracking-wide">
                        {group.title}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-md text-xs font-medium text-gray-200 bg-white/5 border border-gray-700/70"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
