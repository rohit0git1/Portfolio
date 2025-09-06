import React from 'react';
import SplineAnimation from './SplineAnimation';

const Home = () => {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Spline Animation Background */}
      <div className="fixed inset-0">
        <SplineAnimation />
      </div>

      {/* Content Container with pointer-events-none */}
      
    </div>
  );
};

export default Home;