import React, { useState, useEffect } from "react";
import SplineAnimation from "../../Animations/SplineAnimation";
import Stair from "../../Animations/stair";
import RotatingText from "../../Animations/RotatingText";
import { div } from "framer-motion/client";
const Home = () => {
  const [animationComplete, setAnimationComplete] = useState(false);

  const handleAnimationComplete = () => {
    setAnimationComplete(true);
  };

  // Fallback in case the animation events don't fire properly
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 3000); // Adjust this time based on your animation duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
    <div className="absolute z-10 h-10 w-40 bg-black bottom-5 right-5 pointer-event-none"></div>
      <div className="relative min-h-screen overflow-hidden">
        {/* Spline Animation Background */}
        <div className="absolute inset-0 z-0">
          <SplineAnimation />
        </div>

        {/* Stair Animation Container - contained within Home section */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          <Stair onAnimationComplete={handleAnimationComplete} />
        </div>

        {/* Content Container - only show when animations are complete */}
        
        {animationComplete && (
        
          <div className="home-content relative z-20 flex flex-col min-h-screen p-4 pointer-events-none gap-4 top-40">
            <h1 className="inter italic text-3xl pointer-events-none relative left-25">
              Hi,
            </h1>
            <h1 className="worksans text-5xl font-bold pointer-events-none relative left-36">
              <span className="inter relative">I’m </span>
              <span className="inter text-[#d4ff00] relative italic">
                {" "}
                Rohit Rajak
              </span>
            </h1>
            <h1 className="worksans text-6xl font-light left-35 relative pointer-events-none">
              A <span className="text-6xl">Web Developer</span>
            </h1>
            <h1 className="worksans font-light text-7xl flex gap-8 left-34 relative pointer-events-none">
              <span>Crafting</span>
              <RotatingText
                texts={["Interactive", "Immersive", "Innovative"]}
                mainClassName=" text-[#ff6a00] overflow-hidden justify-center rounded-lg font-normal pointer-events-none"
                staggerFrom={"first"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden "
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2000}
              />
            </h1>
            <span className="worksans font-light text-7xl left-34 relative pointer-events-auto pointer-events-none">
              Digital Experiences.
            </span>
          
          </div>
          
        )}
      </div>
    </>
  );
};

export default Home;
