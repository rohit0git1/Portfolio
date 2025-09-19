import React, { useEffect, useRef } from "react";
import profileImage from "../../photo/IMG_20230831_014600_060.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollFloat from "../../Animations/ScrollFloat";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const imageRef = useRef(null);
  const sectionRef = useRef(null);
  const lineRefs = useRef([]);

  // Helper function to add refs for text lines
  const addToLineRefs = (el) => {
    if (el && !lineRefs.current.includes(el)) {
      lineRefs.current.push(el);
    }
  };

  useEffect(() => {
    const imageElement = imageRef.current;
    const sectionElement = sectionRef.current;
    const lineElements = lineRefs.current;

    // Set initial states
    gsap.set(lineElements, {
      opacity: 0,
      y: 50,
    });

    // Set initial state for poster unroll effect
    gsap.set(imageElement, {
      transformOrigin: "top center",
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)", // Completely hidden at start
      scaleY: 0,
    });

    // Create scroll trigger for poster unroll effect
    ScrollTrigger.create({
      trigger: sectionElement,
      start: "top 90%", // When top of section hits 80% of viewport
      end: "bottom 100%", // When bottom of section hits 20% of viewport
      scrub: 1.5, // Smooth scrubbing with slight delay for cinematic feel
      onUpdate: (self) => {
        // Calculate progress (0 to 1)
        const progress = self.progress;

        // Calculate how many lines should be visible based on scroll progress
        const totalLines = lineElements.length;
        const visibleLines = Math.floor(progress * (totalLines + 2)); // +2 to account for extra animation time

        // Animate each line individually
        lineElements.forEach((line, index) => {
          // Calculate when this line should start appearing
          const lineStart = index / totalLines;
          const lineEnd = (index + 1) / totalLines;

          // Calculate line progress (0 to 1) based on scroll progress
          let lineProgress = 0;
          if (progress > lineStart) {
            lineProgress = Math.min(
              1,
              (progress - lineStart) / (lineEnd - lineStart)
            );
          }

          gsap.to(line, {
            opacity: lineProgress,
            y: 50 * (1 - lineProgress),
            duration: 0.1,
            ease: "none",
          });
        });

        // Poster unroll effect with easing for realistic feel
        const unrollProgress = Math.min(1, progress * 1.2); // Slightly exceed 1 for smooth completion
        gsap.to(imageElement, {
          clipPath: `polygon(0% 0%, 100% 0%, 100% ${unrollProgress * 100}%, 0% ${unrollProgress * 100}%)`,
          scaleY: unrollProgress,
          duration: 0.1,
          ease: "power2.out", // Subtle easing for cinematic feel
        });
      },
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div 
      ref={sectionRef}
      className="w-full h-screen bg-black flex px-9 py-20 gap-5 place-content-center items-center"
    >
      <div className="max-w-4xl worksans">
        <h1 className="text-4xl font-bold text-[#d4ff00] worksans mb-16">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            About Me
          </ScrollFloat>
        </h1>
        <div className="text-3xl text-[#fffce0] flex flex-col gap-3 font-light">
          <p ref={addToLineRefs} className="block">
            I'm Rohit Rajak, a motivated and curious developer with a strong
            focus on frontend development. I enjoy transforming ideas into
            interactive, responsive, and visually appealing web applications
            using React.js, JavaScript, and Tailwind CSS.
          </p>
          <p ref={addToLineRefs} className="block">
            Beyond coding, what drives me is the challenge of solving problems
            and continuously learning. I've recently started exploring backend
            development, aiming to grow into a well-rounded full-stack developer
            who can build complete, scalable solutions.
          </p>
          <p ref={addToLineRefs} className="block">
            I believe in writing clean code, designing with users in mind, and
            staying adaptable in an ever-evolving tech world. My goal is to keep
            improving every day and contribute to projects that create
            meaningful digital experiences.
          </p>
        </div>
      </div>
      <div className="w-1/3 flex items-center justify-center rounded mt-40">
        <img
          ref={imageRef}
          src={profileImage}
          alt="Rohit Rajak"
          className="w-full h-auto max-h-[70vh] object-cover rounded"
        />
      </div>
    </div>
  );
};

export default About;