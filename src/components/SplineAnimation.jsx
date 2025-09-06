import Spline from '@splinetool/react-spline';
import { useState, useRef, useEffect } from 'react';

const SplineAnimation = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const splineRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  function onLoad(splineApp) {
    splineRef.current = splineApp;
    setIsLoaded(true);
  }

  function handleMouseMove(e) {
    if (!splineRef.current) return;
    
    // Calculate mouse position relative to center (-1 to 1)
    const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    mouseRef.current = { x: mouseX, y: mouseY };
  }

  // Animation loop for smooth movement
  useEffect(() => {
    let animationFrame;
    
    const animate = () => {
      if (splineRef.current) {
        const scene = splineRef.current.findObjectByName('Scene');
        if (scene) {
          // Smooth rotation with lerp
          scene.rotation.y += (mouseRef.current.x * 0.5 - scene.rotation.y) * 0.1;
          scene.rotation.x += (mouseRef.current.y * 0.3 - scene.rotation.x) * 0.1;
          
          // Optional: Add gentle floating motion
          scene.position.y = Math.sin(Date.now() * 0.001) * 0.1;
        }
      }
      animationFrame = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div 
      className="w-full h-full"
      onMouseMove={handleMouseMove}
    >
      <Spline
        scene="https://prod.spline.design/60YKf1oFyTHAamzi/scene.splinecode"
        onLoad={onLoad}
      />
    </div>
  );
};

export default SplineAnimation;