import React, { useState, useEffect, lazy, Suspense } from "react";
import Stair from "../../Animations/Stair";
import RotatingText from "../../Animations/RotatingText";

// Code-split the heavy Spline WebGL runtime so it never blocks the intro animation on page load
const SplineAnimation = lazy(() => import("../../Animations/SplineAnimation"));
const Home = () => {
  const [animationComplete, setAnimationComplete] = useState(false);

  const handleAnimationComplete = () => {
    setAnimationComplete(true);
  };

  // Fallback in case the animation events don't fire properly
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 2500); // Adjust this time based on your animation duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
    <div className="absolute z-10 h-10 w-40 bg-black bottom-5 right-5 pointer-event-none"></div>
      <div className="relative min-h-screen overflow-hidden">
        {/* Spline Animation Background - mounts only after the intro so its 4MB runtime
            never competes with the stair animation on the main thread */}
        <div className="absolute inset-0 z-0">
          {animationComplete ? (
            <Suspense fallback={<div className="w-full h-full bg-black" />}>
              <SplineAnimation />
            </Suspense>
          ) : (
            <div className="w-full h-full bg-black" />
          )}
        </div>

        {/* Stair Animation Container - unmounted once the intro finishes */}
        {!animationComplete && (
          <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
            <Stair onAnimationComplete={handleAnimationComplete} />
          </div>
        )}

        {/* Content Container - only show when animations are complete */}
        
        {animationComplete && (
        
          <div className="home-content relative z-20 flex flex-col min-h-screen p-4 pointer-events-none gap-4 top-40">
            <h1 className="inter italic text-3xl pointer-events-none relative left-25">
              Hi,
            </h1>
            <h1 className="worksans text-5xl font-bold pointer-events-none relative left-36 flex gap-5">
              <span className="inter relative font-light">I’m </span>
              <span className="inter text-[#d4ff00] relative italic">
                {" "}
                Rohit Rajak
              </span>
            </h1>
            <h1 className="worksans text-7xl font-light left-35 relative pointer-events-none">
              A <span className="text-7xl">Web Developer</span>
            </h1>
            <h1 className="worksans font-light text-7xl flex gap-8 left-34 relative pointer-events-none">
              <span>Crafting</span>
              <RotatingText
                texts={["Interactive", "Immersive", "Innovative"]}
                mainClassName="text-7xl text-[#ff6a00] overflow-hidden justify-center rounded-lg font-normal pointer-events-none"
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
