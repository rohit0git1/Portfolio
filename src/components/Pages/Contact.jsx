import ScrollFloat from "../../Animations/ScrollFloat";
// eslint-disable-next-line no-unused-vars -- false positive: used as motion.div / motion.a in JSX below
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const Contact = () => {
  const resumeButtonRef = useRef(null);

  useEffect(() => {
    const spanElement = resumeButtonRef.current;
    if (!spanElement) return;

    // Get the parent anchor element
    const button = spanElement.parentElement;
    if (!button) return;

    // Create overlay element for water effect
    const overlay = spanElement.querySelector('.water-overlay');
    if (!overlay) return;

    // Mouse enter event
    const handleMouseEnter = () => {
      overlay.style.clipPath = "polygon(0 0, 100% 0, 100% 100%, 0 100%)";
      button.style.color = "#000000";
      button.style.fontWeight = "500";
    };

    // Mouse leave event
    const handleMouseLeave = () => {
      overlay.style.clipPath = "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)";
      button.style.color = "#ffffff";
      button.style.fontWeight = "normal";
    };

    button.addEventListener("mouseenter", handleMouseEnter);
    button.addEventListener("mouseleave", handleMouseLeave);

    // Cleanup
    return () => {
      button.removeEventListener("mouseenter", handleMouseEnter);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="w-full h-screen bg-black flex flex-col">
      <div className="container px-10 py-10 sm:px-10 flex-grow">
        <h1 className="text-5xl font-bold text-[#d4ff00] worksans mb-6 sm:mb-10">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            Contact
          </ScrollFloat>
        </h1>

        <div className="flex pt-20">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-white max-w-3xl mx-auto"
          >
            <p className="text-3xl text-[#d4ff00] font-normal italic mb-6 sm:mb-8 text-center justify-center">
              Learn Today, Build Today Because Tomorrow Never Comes
            </p>
            <p className="text-xl sm:text-2xl text-[#fffce0] font-light mb-6 sm:mb-8 text-center justify-center">
              I'm passionate about creating digital experiences that make a difference. Whether you have a project in mind, want to collaborate, or just want to say hello, I'd love to hear from you. Let's connect and discuss how we can bring your ideas to life.
            </p>

            {/* Email */}
            <div className="flex justify-center items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-[#d4ff00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:rajakrohit660@gmail.com" className="text-lg sm:text-xl hover:text-[#d4ff00] transition-colors text-center">rajakrohit660@gmail.com</a>
            </div>

            {/* Social Media Links */}
            <div className="flex justify-center space-x-6 sm:space-x-8">
              <motion.a
                href="https://www.linkedin.com/in/rohit-rajak-712592328"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#d4ff00] transition-colors"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.1, delay: 0.1 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </motion.a>

              <motion.a
                href="https://github.com/rohitrajak2004"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#d4ff00] transition-colors"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.1, delay: 0.1 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </motion.a>

              <motion.a
                href="https://x.com/rajakrohit660?t=jKv4tQX21HQpzCWLPoi6tA&s=09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#d4ff00] transition-colors"
                whileHover={{ scale: 1.2, y: -5}}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.1, delay: 0.1 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </motion.a>
            </div>

            {/* Resume Button */}
            <div className="flex justify-center mt-4 sm:mt-5">
              <motion.a
                href="https://drive.google.com/file/d/1pt679PmAjfRFhyfNTnkzCVvAaXEjqNF-/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="space rounded-full text-white relative overflow-hidden transition-colors mt-5 inline-block"
                style={{ position: 'relative', zIndex: 1 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span 
                  ref={resumeButtonRef}
                  className="relative z-10 block rounded-full"
                >
                  <span className="relative z-10 px-3 text-base sm:text-lg">RESUME</span>
                  <span 
                    className="water-overlay" 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: '#c0f500',
                      borderRadius: '9999px', // Fully rounded
                      clipPath: 'polygon(0 0, 0 0, 0 0, 0 0)',
                      transition: 'clip-path 0.1s ease',
                      zIndex: -1,
                    }}
                  ></span>
                </span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
      <h4 className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center w-full px-4">
        Made with ❤️ by Rohit Rajak
      </h4>
     </div>
  );
}

export default Contact;