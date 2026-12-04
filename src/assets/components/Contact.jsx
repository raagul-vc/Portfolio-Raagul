import React, { useState } from "react";
import { motion } from "framer-motion";
import ShinyText from './ShinyText.jsx';

const EMAIL = "iraagul006@gmail.com";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "fbc861ab-70c8-4c85-880f-b757c6fda18e";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [statusNote, setStatusNote] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    setIsSending(true);
    setStatusNote("");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          replyto: email,
          subject: `New Portfolio Message from ${name}`,
          from_name: "Raagul VC Portfolio",
          message,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        setStatusNote("Your message has been delivered directly to my inbox.");
        setIsSubmitted(true);
        form.reset();
      } else {
        throw new Error(data.message || "Web3Forms delivery error");
      }
    } catch {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatusNote("Opened your email client to send your message directly.");
      setIsSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-transparent text-white py-16 md:py-28 relative"
    >
      <div className="container mx-auto px-4 max-w-6xl relative z-10">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10 md:mb-14 text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-[#22d3ee] to-[#4ade80] text-center"
        >
          <ShinyText 
            text="Contact Me" 
            className="inline"
            speed={3}
          />
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 justify-center items-stretch">

          {/* LEFT — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 lg:w-1/2"
          >
            <div className="bg-transparent border border-green-500/60 rounded-2xl backdrop-blur-md shadow-lg h-full p-5 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white">
                <ShinyText 
                  text="Get in Touch" 
                  className="inline"
                  speed={4}
                />
              </h3>

              <div className="space-y-6">

                {/* Email + 1-Click Copy */}
                <div className="flex items-start gap-4">
                  <svg
                    className="h-6 w-6 text-green-400 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div className="flex-grow">
                    <h4 className="text-lg font-semibold">
                      <ShinyText 
                        text="Email" 
                        className="inline"
                        speed={4}
                      />
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-0.5">
                      <a
                        href={`mailto:${EMAIL}`}
                        className="text-sm sm:text-base text-gray-300 hover:text-green-400 transition break-all"
                      >
                        <ShinyText 
                          text={EMAIL} 
                          className="inline"
                          speed={5}
                        />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="text-xs px-2.5 py-1 rounded-md border border-green-500/40 text-green-400 hover:bg-green-500/15 transition cursor-pointer"
                      >
                        {copied ? "Copied ✓" : "Copy"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <svg
                    className="h-6 w-6 text-green-400 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />
                  </svg>
                  <div>
                    <h4 className="text-lg font-semibold">
                      <ShinyText 
                        text="Phone" 
                        className="inline"
                        speed={4}
                      />
                    </h4>
                    <a
                      href="tel:+919042510746"
                      className="text-gray-300 hover:text-green-400 transition"
                    >
                      <ShinyText 
                        text="+91 90425 10746" 
                        className="inline"
                        speed={5}
                      />
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <svg
                    className="h-6 w-6 text-green-400 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.66 16.66L13.41 20.9a2 2 0 01-2.83 0l-4.24-4.24a8 8 0 1111.32 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <h4 className="text-lg font-semibold">
                      <ShinyText 
                        text="Location" 
                        className="inline"
                        speed={4}
                      />
                    </h4>
                    <div className="text-gray-300">
                      <ShinyText 
                        text="Tiruppur, Tamil Nadu, India" 
                        className="inline"
                        speed={5}
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* RIGHT — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 lg:w-1/2"
          >
            <div className="bg-transparent border border-green-500/60 rounded-2xl backdrop-blur-md shadow-lg h-full p-5 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center">
                <ShinyText 
                  text="Send a Message" 
                  className="inline"
                  speed={4}
                />
              </h3>

              {isSubmitted ? (
                <div className="bg-green-900/40 border border-green-500 rounded-lg p-6 text-center space-y-4">
                  <h4 className="text-xl font-semibold text-white">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-gray-300 text-sm md:text-base">
                    {statusNote || `Thank you for reaching out. I'll reply at ${EMAIL} soon.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-4 py-2 rounded-lg border border-green-500/50 text-green-300 hover:bg-green-500/15 text-sm font-medium transition cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 transition"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Your email"
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 transition"
                  />

                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Your message"
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg resize-none focus:outline-none focus:border-green-500 transition"
                  />

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-black font-bold py-3 rounded-lg cursor-pointer hover:brightness-110 transition disabled:opacity-60"
                  >
                    {isSending ? "Sending..." : "Send Message"}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
