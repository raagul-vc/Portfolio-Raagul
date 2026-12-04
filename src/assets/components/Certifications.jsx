import React from 'react';
import { motion } from 'framer-motion';
import ShinyText from './ShinyText.jsx';

const certifications = [
  {
    id: 1,
    name: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle University",
    date: "Issued: February 16, 2026",
    skills: ["Java SE 17", "Object-Oriented Design", "Streams & Concurrency"],
    image: `${import.meta.env.BASE_URL}images/cert-java-se17.png`,
    url: `${import.meta.env.BASE_URL}certifications/oracle-java-se17.pdf`
  },
  {
    id: 2,
    name: "Oracle APEX Cloud Developer Certified Professional",
    issuer: "Oracle University",
    date: "Issued: May 08, 2025",
    skills: ["Oracle APEX", "Cloud Applications", "PL/SQL & Database Integration"],
    image: `${import.meta.env.BASE_URL}images/cert-apex-cloud.png`,
    url: `${import.meta.env.BASE_URL}certifications/oracle-apex-cloud.pdf`
  }
];

const Certifications = () => {
  const gridClass =
    certifications.length === 1
      ? "flex justify-center"
      : certifications.length === 2
        ? "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto"
        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8";

  return (
    <section id="certifications" className="min-h-screen bg-transparent text-white py-16 md:py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10 md:mb-14 text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-[#22d3ee] to-[#4ade80] leading-tight tracking-tight drop-shadow-lg text-center"
          style={{
            textShadow: "0 0 15px rgba(74, 222, 128, 0.3)"
          }}
        >
          <ShinyText 
            text="My Certifications" 
            className="inline"
            speed={3}
          />
        </motion.h2>
        
        <div className={gridClass}>
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={certifications.length === 1 ? "w-full max-w-lg" : "w-full"}
            >
              {/* Solid matte black certification card with sharp edges and darker glow effect */}
              <div className="relative h-full group">
                <div className="absolute -inset-0.5 bg-green-500 rounded-none blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="bg-black border border-gray-800 rounded-none p-4 sm:p-6 md:p-8 h-full flex flex-col relative">
                  {/* Full-fit Oracle Certificate Preview */}
                  <div className="mb-6 rounded-md overflow-hidden border border-gray-800 w-full aspect-[1731/1178]">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Certification header */}
                  <div className="mb-6">
                    <h3 className="font-sans font-bold text-white text-xl sm:text-2xl mb-2 sm:mb-3">
                      <ShinyText 
                        text={cert.name} 
                        className="inline"
                        speed={4}
                      />
                    </h3>
                    <div className="text-gray-400 text-base sm:text-lg">
                      <ShinyText 
                        text={cert.issuer} 
                        className="inline"
                        speed={4}
                      />
                    </div>
                  </div>
                  
                  {/* Skills section */}
                  <div className="mb-6 sm:mb-8">
                    <h4 className="font-sans font-semibold text-gray-300 text-base sm:text-lg mb-3">
                      <ShinyText 
                        text="Skills" 
                        className="inline"
                        speed={4}
                      />
                    </h4>
                    <div className="text-gray-200 text-base sm:text-lg">
                      <ShinyText 
                        text={cert.skills.join(', ')} 
                        className="inline"
                        speed={5}
                      />
                    </div>
                  </div>
                  
                  {/* Date and action link */}
                  <div className="mt-auto flex flex-wrap justify-between items-center gap-3 pt-5 sm:pt-8 border-t border-gray-800">
                    <div className="flex items-center text-gray-500 text-sm sm:text-base md:text-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 mr-2 sm:mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>
                        <ShinyText 
                          text={cert.date.replace('Issued: ', '')} 
                          className="inline"
                          speed={5}
                        />
                      </span>
                    </div>
                    <a 
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-500 hover:text-green-400 text-sm sm:text-base md:text-lg font-medium flex items-center"
                    >
                      View Certificate
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 ml-1.5 sm:ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
