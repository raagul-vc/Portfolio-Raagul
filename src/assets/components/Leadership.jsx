import React from 'react';
import { motion } from 'framer-motion';
import PixelCard from './PixelCard';

const Leadership = () => {
  const leadershipRoles = [
    {
      id: 1,
      title: "CSI Club",
      position: "Executive Member",
      organization: "Kongu Engineering College",
      period: "2025-2026",
      badgeText: "CSI",
      badgeGradient: "from-emerald-500 to-cyan-600",
      description: "Serving as an Executive Member of the Computer Society of India (CSI) student chapter, contributing to technical sessions, coding events, and student peer learning.",
      achievements: [
        "Collaborate with the core team to organize technical workshops and coding contests",
        "Coordinate event logistics, speaker sessions, and participant outreach",
        "Encourage active student participation in problem-solving and developer activities"
      ]
    },
    {
      id: 2,
      title: "Quiz Club",
      position: "Executive Member",
      organization: "Kongu Engineering College",
      period: "2024-2025",
      badgeText: "QC",
      badgeGradient: "from-blue-500 to-purple-600",
      description: "Served as an Executive Member of the college Quiz Club, helping plan, curate, and host inter-departmental and campus-wide quizzing competitions.",
      achievements: [
        "Curated quiz questions across technology, general knowledge, and analytical themes",
        "Assisted in organizing, moderating, and managing smooth event rounds",
        "Built strong teamwork, stage coordination, and time-management skills"
      ]
    }
  ];

  const generateLogo = (role) => (
    <div className={`bg-gradient-to-br ${role.badgeGradient} w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-xl shadow-lg border-2 border-white/30 backdrop-blur-sm flex-shrink-0`}>
      {role.badgeText}
    </div>
  );

  return (
    <section id="leadership" className="min-h-screen bg-transparent text-white py-16 md:py-28 relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl mb-10 md:mb-14 text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-[#22d3ee] to-[#4ade80] leading-tight tracking-tight drop-shadow-lg text-center"
          style={{
            textShadow: "0 0 15px rgba(74, 222, 128, 0.3)"
          }}
        >
          Leadership Experience
        </motion.h2>
        
        <div className="flex flex-col lg:flex-row justify-center gap-6">
          {leadershipRoles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full lg:w-5/12 group"
            >
              <PixelCard variant="blue" className="border border-green-500/60 rounded-2xl backdrop-blur-md shadow-lg hover:shadow-green-500/40 transition-all duration-300 h-full group-hover:shadow-xl group-hover:shadow-green-500/30">
                <div className="p-4 sm:p-5 md:p-6 flex flex-col h-full relative z-10">
                  <div className="flex items-start mb-4">
                    {generateLogo(role)}
                    <div className="ml-3 sm:ml-4 flex-grow min-w-0">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                        <div>
                          <h3 className="text-xl md:text-2xl font-sans font-extrabold mb-0.5 text-white tracking-tight transition-all duration-300 hover:text-green-400 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.4)]">
                            {role.title}
                          </h3>
                          <p className="text-sm font-semibold text-green-400">{role.position}</p>
                          <p className="text-sm text-gray-400">{role.organization}</p>
                        </div>
                        <span className="text-gray-300 bg-gray-800/70 px-3 py-1 rounded-full text-xs md:text-sm font-medium whitespace-nowrap self-start">
                          {role.period}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="mb-4 text-gray-300 leading-relaxed font-sans font-medium text-sm md:text-base flex-grow">
                    {role.description}
                  </p>
                  
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-white mb-2">Key Highlights:</h4>
                    <ul className="space-y-1">
                      {role.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-green-400 mr-2 text-sm">✓</span>
                          <span className="text-gray-300 text-sm md:text-base">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </PixelCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
