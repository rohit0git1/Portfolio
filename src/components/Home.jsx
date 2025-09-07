import React from 'react';
import SplineAnimation from './SplineAnimation';

const Home = () => {
  return (
    <div className="relative min-h-screen">
      {/* Spline Animation Background */}
      <div className="absolute inset-0">
        <SplineAnimation />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 pointer-events-none">
        <div className="text-center pointer-events-none">
          
          
        </div>
      </div>
    </div>
  );
};


export default Home;