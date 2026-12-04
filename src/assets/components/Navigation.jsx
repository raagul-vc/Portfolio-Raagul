import React, { useState, useEffect, useRef } from "react";
import { FiDownload } from "react-icons/fi";
import { FiMenu, FiX } from "react-icons/fi"; // Added menu icons for mobile

import GooeyNav from "./GooeyNav";
import HeartLike from "./HeartLike";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // State for mobile menu

  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'projects',
      'certifications',
      'leadership',
      'contact',
    ];
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-30% 0px -70% 0px", // Adjusted margins for better detection
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1], // Added 0 threshold for better detection
      }
    );

    sections.forEach(sec => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: "home", label: "Home", to: "#home" },
    { id: "about", label: "About", to: "#about" },
    { id: "projects", label: "Projects", to: "#projects" },
    { id: "certifications", label: "Certifications", to: "#certifications" },
    { id: "leadership", label: "Leadership", to: "#leadership" },
    { id: "contact", label: "Contact", to: "#contact" },
  ];

 
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (to) => {
    setMobileMenuOpen(false);
    
    // Scroll to the section
    const id = (to || '').replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/85 backdrop-blur-md border-b border-gray-800/60 py-3.5"
            : "bg-transparent py-4 lg:py-5"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Left: Name and Heart Like for mobile/tablet */}
            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#home");
                }}
                className="text-white text-base sm:text-lg font-bold cursor-pointer whitespace-nowrap"
              >
                Raagul VC
              </a>
              {/* Heart Like Component for mobile/tablet */}
              <div className="lg:hidden">
                <HeartLike />
              </div>
            </div>

            {/* Mobile/tablet controls */}
            <div className="lg:hidden flex items-center gap-2 z-50">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                aria-label="Open quick command menu"
                className="px-2.5 py-1 rounded-lg border border-gray-700/80 bg-white/5 text-xs font-mono text-gray-300 hover:text-green-400 transition cursor-pointer"
              >
                ⌘K
              </button>
              <button
                className="text-white p-1.5"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>

            {/* Right: Desktop Navigation Links - visible on lg (1024px+) */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              <GooeyNav items={navLinks} initialActiveIndex={0} activeId={activeId} />

              {/* Quick Command Palette Trigger */}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                title="Quick Command Menu (Ctrl + K)"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-gray-700/80 bg-white/5 text-xs font-mono text-gray-300 hover:text-green-400 hover:border-green-500/50 transition cursor-pointer"
              >
                <span>⌘K</span>
              </button>

              {/* Resume Button */}
              <a
                href={`${import.meta.env.BASE_URL}resume.pdf?v=20261203`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors"
                download="Raagul_VC_Resume.pdf"
              >
                <FiDownload className="text-lg" />
                <span>Resume</span>
              </a>
              
              {/* Heart Like Component */}
              <HeartLike />
            </div>

            {/* Mobile/tablet full-screen menu */}
            {mobileMenuOpen && (
              <div className="lg:hidden fixed inset-0 bg-black/95 backdrop-blur-md z-40 flex flex-col items-center justify-center px-6">
                <div className="flex flex-col items-center space-y-6">
                  {/* Simple vertical navigation for mobile */}
                  <nav className="flex flex-col items-center space-y-5">
                    {navLinks.map((link) => (
                      <a
                        key={link.id}
                        href={link.to}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.to);
                        }}
                        className={`text-2xl font-medium transition-colors duration-300 ${
                          activeId === link.id 
                            ? "text-green-400" 
                            : "text-white hover:text-green-400"
                        }`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>
                  
                  {/* Resume Button for mobile */}
                  <a
                    href={`${import.meta.env.BASE_URL}resume.pdf?v=20261203`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors text-lg border border-white/20 px-5 py-2 rounded-full"
                    download="Raagul_VC_Resume.pdf"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FiDownload className="text-lg" />
                    <span>Resume</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;