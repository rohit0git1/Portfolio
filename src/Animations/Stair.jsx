import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
gsap.registerPlugin(useGSAP);

const Stair = ({ onAnimationComplete }) => {
  const scope = useRef(null);
  
  useGSAP(() => {
    // Reset everything to initial state on each reload
    gsap.set('.stair', { 
      scaleY: 0, 
      scaleX: 1.01,
      y: 0, 
      opacity: 1,
      transformOrigin: 'top center',
      boxShadow: '0 0 0 1px #fffce0',
      willChange: 'transform'
    });
    
    // Create timeline with proper timing
    const tl = gsap.timeline({
      delay: 0.1,
      onComplete: onAnimationComplete // Call completion callback when timeline finishes
    });
    
    // Smooth entrance animation (scaleY is a transform - no layout thrash)
    tl.to('.stair', {
      scaleY: 1,
      duration: 0.5,
      ease: 'power2.inOut',
      stagger: { 
        amount: 0.2,
        from: 'start'
      }
    });
    
    // Smooth exit animation
    tl.to('.stair', {
      y: '100%',
      duration: 0.5,
      ease: 'power2.inOut',
      stagger: { 
        amount: 0.2,
        from: 'end'
      }
    }, '+=0.2'); // Small delay before exit animation starts

    // Hide the overlay so no residual edge line remains at the section boundary
    tl.to(scope.current, { autoAlpha: 0, duration: 0.2 }, '+=0.05');
    
  }, { scope });
  
  return (
    <div ref={scope} className='absolute inset-0 z-100000 pointer-events-none flex overflow-hidden'>
      <div className='stair w-1/5 bg-[#fffce0]'></div>
      <div className='stair w-1/5 bg-[#fffce0]'></div>
      <div className='stair w-1/5 bg-[#fffce0]'></div>
      <div className='stair w-1/5 bg-[#fffce0]'></div>
      <div className='stair w-1/5 bg-[#fffce0]'></div>
    </div>
  )
}

export default Stair