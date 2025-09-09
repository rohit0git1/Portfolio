import React, { useState, useEffect } from 'react';
import SplineAnimation from '../../Animations/SplineAnimation';
import Stair from '../../Animations/stair';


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
        <div className="home-content relative z-20 flex flex-col items-center justify-center min-h-screen p-4 pointer-events-none">
          <h1 className='worksans text-xl font-bold pointer-events-auto'>Rohit Rajak</h1>
        </div>
      )}
    </div>
    </>
  );
};

export default Home;