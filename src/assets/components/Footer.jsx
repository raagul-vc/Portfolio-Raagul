import React from 'react';
import SocialMediaIcons from './SocialMediaIcons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111315]/90 backdrop-blur-md text-gray-300 py-6 md:py-8 px-4 md:px-8 border-t border-green-500/20">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
          {/* Left Side - Social Icons */}
          <div className="flex justify-center md:justify-start w-full md:w-auto">
            <SocialMediaIcons className="justify-center md:justify-start text-sm md:text-base" />
          </div>

          {/* Center - Fresh Tagline */}
          <div className="text-center text-sm md:text-base text-gray-400">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 font-semibold tracking-wide">
              Code &middot; Vision &middot; Impact
            </span>
          </div>

          {/* Right Side - Signature & Back to Top */}
          <div className="flex items-center justify-center md:justify-end gap-4 w-full md:w-auto">
            <span className="text-gray-300 font-medium text-sm md:text-base">
              &copy; {new Date().getFullYear()} Raagul VC
            </span>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="text-xs px-3 py-1 rounded-full border border-green-500/40 text-green-400 hover:bg-green-500/10 transition cursor-pointer"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
