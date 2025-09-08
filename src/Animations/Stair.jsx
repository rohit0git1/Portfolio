import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
gsap.registerPlugin(useGSAP);

const Stair = () => {
  const scope = useRef(null);
  
  useGSAP(() => {
    // Reset everything to initial state on each reload
    gsap.set('.stair', { 
      height: 0, 
      y: 0, 
      opacity: 1,
      transformOrigin: 'top center',
      clearProps: "all"
    });
    
    // Ensure content is hidden initially
    gsap.set('.home-content', { 
      opacity: 0,
      clearProps: "opacity"
    });
    
    // Small delay to ensure page is fully loaded and ready
    const tl = gsap.timeline({ delay: 0.1 });
    
    // Smooth entrance animation
    tl.to('.stair', {
      height: '100%',
      stagger: { amount: -0.2 }
    });
    
    // Smooth exit animation
    tl.to('.stair', {
      y: '100%',
      stagger: { amount: -0.2 },
    }, '-=0.18');
    
    // Show content after animation completes
    tl.to('.home-content', {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    });
    
  }, { scope });
  
  return (
    <div ref={scope} className='absolute inset-0 z-10 pointer-events-none flex overflow-hidden'>
      <div className='stair w-1/5 bg-white h-0'></div>
      <div className='stair w-1/5 bg-white h-0'></div>
      <div className='stair w-1/5 bg-white h-0'></div>
      <div className='stair w-1/5 bg-white h-0'></div>
      <div className='stair w-1/5 bg-white h-0'></div>
    </div>
  )
}

export default Stair