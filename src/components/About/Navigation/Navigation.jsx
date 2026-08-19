import { useEffect, useRef } from "react";
import gsap from "gsap";
import Shuffle from "../../../Animations/Shuffel";

const Navigation = ({ onNavClick, refs }) => {
  const { homeRef, aboutRef, projectsRef, skillsRef, contactRef } = refs;
  const buttonRefs = useRef([]);

  useEffect(() => {
    buttonRefs.current.forEach((button) => {
      if (!button) return;

      // Create overlay element for water effect
      const overlay = document.createElement("span");
      overlay.className = "water-overlay";
      overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #c0f502;
        clip-path: polygon(0 0, 0 0, 0 0, 0 0);
        transition: clip-path 0.1s ease;
        z-index: -1;
      `;
      button.appendChild(overlay);

      // Mouse enter event
      const handleMouseEnter = () => {
        gsap.to(overlay, {
          duration: 0.1,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          ease: "power3.out",
        });
        // Change text color to black during animation
        gsap.to(button, {
          duration: 0.1,
          color: "#000000",
          ease: "power3.out",
          fontWeight: 500,
        });
      };

      // Mouse leave event
      const handleMouseLeave = () => {
        gsap.to(overlay, {
          duration: 0.2,
          clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
          ease: "power1.in",
        });
        // Change text color back to default when animation closes
        gsap.to(button, {
          duration: 0.2,
          color: "#ffffff",
          ease: "power1.in",
        });
      };

      button.addEventListener("mouseenter", handleMouseEnter);
      button.addEventListener("mouseleave", handleMouseLeave);

      // Cleanup
      return () => {
        button.removeEventListener("mouseenter", handleMouseEnter);
        button.removeEventListener("mouseleave", handleMouseLeave);
      };
    });
  }, []);

  return (
    <nav className="z-50 fixed top-0 left-0 right-0 ">
      <div className="container mx-auto px-10 py-4 backdrop-blur-sm">
        <div className="flex items-center justify-between ">
          <div className="text-3xl space mt-1">
            <Shuffle
              text="Portfolio"
              shuffleDirection="right"
              duration={0.35}
              animationMode="evenodd"
              shuffleTimes={1}
              ease="power3.out"
              stagger={0.03}
              threshold={0.1}
              triggerOnce={false}
              triggerOnHover={true}
              respectReducedMotion={true}
              className="text-4x cursor-pointer worksan"
            />
          </div>
          <div className="">
            <div className="space-x-3 flex items-center">
              <button
                ref={(el) => (buttonRefs.current[0] = el)}
                onClick={() => onNavClick(homeRef)}
                className="space text-blue-950 rounded-full text-white relative overflow-hidden transition-colors py-1 px-3.5 "
              >
                HOME
              </button>
              <button
                ref={(el) => (buttonRefs.current[1] = el)}
                onClick={() => onNavClick(aboutRef)}
                className="space rounded-full text-white relative overflow-hidden transition-colors py-1 px-3.5"
              >
                ABOUT
              </button>
              <button
                ref={(el) => (buttonRefs.current[2] = el)}
                onClick={() => onNavClick(projectsRef)}
                className="space rounded-full text-white relative overflow-hidden transition-colors py-1 px-3.5"
              >
                PROJECT
              </button>
              <button
                ref={(el) => (buttonRefs.current[3] = el)}
                onClick={() => onNavClick(skillsRef)}
                className="space rounded-full text-white relative overflow-hidden transition-colors py-1 px-3.5"
              >
                SKILLS
              </button>
              <button
                ref={(el) => (buttonRefs.current[4] = el)}
                onClick={() => onNavClick(contactRef)}
                className="space rounded-full text-white relative overflow-hidden transition-colors py-1 px-3.5"
              >
                CONTACT
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
