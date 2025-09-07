import React, { useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';

export default function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (event) => {
      // Allow page scroll even when hovering over the Spline canvas
      window.scrollBy({ top: event.deltaY, left: 0, behavior: 'auto' });
      event.preventDefault();
      event.stopPropagation();
    };

    // Capture phase to intercept before Spline prevents default
    container.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    return () => {
      container.removeEventListener('wheel', handleWheel, { passive: false, capture: true });
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      <Spline scene="https://prod.spline.design/JWkMuf85SqIPtM9E/scene.splinecode" />
    </div>
  );
}
