import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const openUrl = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      { id: 'nav-home', group: 'Navigate', label: 'Go to Home', hint: '#home', run: () => scrollToSection('home') },
      { id: 'nav-about', group: 'Navigate', label: 'Go to About & Skills', hint: '#about', run: () => scrollToSection('about') },
      { id: 'nav-projects', group: 'Navigate', label: 'Go to Projects', hint: '#projects', run: () => scrollToSection('projects') },
      { id: 'nav-cert', group: 'Navigate', label: 'Go to Certifications', hint: '#certifications', run: () => scrollToSection('certifications') },
      { id: 'nav-lead', group: 'Navigate', label: 'Go to Leadership', hint: '#leadership', run: () => scrollToSection('leadership') },
      { id: 'nav-contact', group: 'Navigate', label: 'Go to Contact', hint: '#contact', run: () => scrollToSection('contact') },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address (iraagul006@gmail.com)',
        hint: 'Clipboard',
        run: async () => {
          try {
            await navigator.clipboard.writeText('iraagul006@gmail.com');
            setToast('Copied iraagul006@gmail.com');
            setTimeout(() => setToast(''), 2200);
          } catch {
            window.location.href = 'mailto:iraagul006@gmail.com';
          }
        }
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        run: () => openUrl(`${import.meta.env.BASE_URL}resume.pdf?v=20261203`)
      },
      { id: 'proj-agrinexa', group: 'Projects', label: 'Open AgriNexa Repository', hint: 'GitHub', run: () => openUrl('https://github.com/raagul-vc/agrinexa') },
      { id: 'proj-radar-live', group: 'Projects', label: 'Open AI Tech Radar Live Space', hint: 'Hugging Face', run: () => openUrl('https://huggingface.co/spaces/raagul-vc/ai-tech-radar') },
      { id: 'proj-buildsight', group: 'Projects', label: 'Open BuildSight AI Repository', hint: 'GitHub', run: () => openUrl('https://github.com/raagul-vc/civilsight-ai') },
      { id: 'proj-fitness', group: 'Projects', label: 'Open Fitness Tracker Repository', hint: 'GitHub', run: () => openUrl('https://github.com/raagul-vc/Fitness-Tracker') },
      { id: 'soc-github', group: 'Links', label: 'GitHub Profile (@raagul-vc)', hint: 'External', run: () => openUrl('https://github.com/raagul-vc') },
      { id: 'soc-linkedin', group: 'Links', label: 'LinkedIn Profile (Raagul VC)', hint: 'External', run: () => openUrl('https://www.linkedin.com/in/raagul-vc') },
      { id: 'soc-wa', group: 'Links', label: 'Message on WhatsApp', hint: 'External', run: () => openUrl('https://wa.me/919042510746') },
      { id: 'soc-ig', group: 'Links', label: 'Instagram (@iraagul._)', hint: 'External', run: () => openUrl('https://www.instagram.com/iraagul._/') }
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const execute = (action) => {
    setOpen(false);
    action.run();
  };

  const handleInputKeyDown = (e) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(filtered[selectedIndex] || filtered[0]);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-[#0a0f17] border border-green-500/40 shadow-[0_0_40px_rgba(74,222,128,0.2)] overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-800">
                <span className="text-green-400 font-mono text-sm font-bold">&gt;_</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to section, copy email, open project..."
                  className="w-full bg-transparent text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-xs font-mono text-gray-400 border border-gray-700 rounded px-2 py-0.5 hover:text-white cursor-pointer"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-gray-500">
                    No matching commands
                  </div>
                ) : (
                  filtered.map((item, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => execute(item)}
                        className={`w-full px-4 py-2.5 flex items-center justify-between text-left transition cursor-pointer ${
                          active
                            ? 'bg-green-500/15 text-white border-l-2 border-green-400'
                            : 'text-gray-300 hover:bg-white/5'
                        }`}
                      >
                        <div>
                          <span className="text-xs font-mono text-green-400/80 mr-2.5">
                            [{item.group}]
                          </span>
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <span className="text-xs font-mono text-gray-500">{item.hint}</span>
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <div className="fixed bottom-6 right-6 z-[70] bg-green-500 text-black font-semibold text-sm px-4 py-2.5 rounded-lg shadow-lg">
          {toast}
        </div>
      )}
    </>
  );
};

export default CommandPalette;
