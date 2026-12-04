import React from 'react';
import SocialMediaIcons from './SocialMediaIcons';
import ShinyText from './ShinyText.jsx';

const Home = () => (
  <section id="home" className="bg-transparent text-white min-h-screen flex flex-col items-center pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-12 px-4">
    {/* Centered quote directly below top navigation links */}
    <blockquote className="inline-block w-fit max-w-full mx-auto mt-2 mb-8 sm:mb-12 md:mb-16 px-2">
      <p className="text-sm sm:text-base md:text-lg italic text-gray-300 tracking-wide text-center sm:whitespace-nowrap">
        &ldquo;Arise, awake, and stop not till the goal is reached.&rdquo;
      </p>
      <footer className="text-xs sm:text-sm font-semibold text-green-400 mt-2.5 text-center sm:text-right">
        &mdash; Swami Vivekananda
      </footer>
    </blockquote>

    {/* Main Hero Block */}
    <div className="flex-grow flex items-center justify-center w-full">
      <div className="flex flex-col items-start justify-start w-full md:w-3/4 lg:w-1/2 px-2 sm:px-6 md:px-8 md:ml-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
          Hello <span role="img" aria-label="wave">👋</span>, I'm
        </h1>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-white">
          Raagul VC
        </h2>
        <ShinyText
          text="AI & Full-Stack"
          className="text-lg sm:text-xl md:text-2xl font-semibold mb-6 md:mb-8"
          speed={3}
        />
        <div className="flex flex-wrap items-center gap-3 mb-6 md:mb-8">
          <button
            className="bg-green-500 text-black font-semibold text-sm sm:text-base py-2 px-5 sm:px-6 rounded-full w-max hover:bg-green-400 transition-colors duration-300 cursor-pointer"
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Contact
          </button>
          <button
            className="border border-green-500/60 text-green-400 font-semibold text-sm sm:text-base py-2 px-5 sm:px-6 rounded-full w-max hover:bg-green-500/10 hover:border-green-400 transition-colors duration-300 cursor-pointer"
            onClick={() => {
              const projectsSection = document.getElementById('projects');
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            View Projects &rarr;
          </button>
        </div>
        <SocialMediaIcons showInstagram={false} className="w-full" />
      </div>
    </div>
  </section>
);

export default Home;
