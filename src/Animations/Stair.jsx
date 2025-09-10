import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
gsap.registerPlugin(useGSAP);

const Stair = ({ onAnimationComplete }) => {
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
    
    // Small delay to ensure page is fully loaded and ready
    const tl = gsap.timeline({ delay: 0.1 });
    
    // Smooth entrance animation
    tl.to('.stair', {
      height: '100%',
      z:10000,
      stagger: { amount: -0.2 }
    });
    
    // Smooth exit animation
    tl.to('.stair', {
      y: '100%',
      z:100000,
      stagger: { amount: -0.2 },
    }, '-=0.18');
    
    // Call the onAnimationComplete callback after animations complete
    tl.call(onAnimationComplete, null, '-=0.1');
    
  }, { scope });
  
  return (
    <div ref={scope} className='absolute inset-0 z-100000 pointer-events-none flex overflow-hidden'>
      <div className='stair w-1/5 bg-[#ffe8fe] h-0'></div>
      <div className='stair w-1/5 bg-[#ffe8fe] h-0'></div>
      <div className='stair w-1/5 bg-[#ffe8fe] h-0'></div>
      <div className='stair w-1/5 bg-[#ffe8fe] h-0'></div>
      <div className='stair w-1/5 bg-[#ffe8fe] h-0'></div>
    </div>
  )
}

export default Stair