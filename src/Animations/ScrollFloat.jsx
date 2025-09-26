import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollFloat = ({
  children,
  scrollContainerRef,
  containerClassName = '',
  textClassName = '',
  animationDuration = 1,
  ease = 'back.inOut(2)',
  scrollStart = 'center bottom+=50%',
  scrollEnd = 'bottom bottom-=40%',
  stagger = 0.03,
  as = 'div'
}) => {
  const containerRef = useRef(null);

  const Element = as;

  const splitText = useMemo(() => {
    // Handle both string and JSX children
    if (typeof children === 'string') {
      return children.split('').map((char, index) => (
        <span className="inline-block word" key={index}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ));
    }
    // If children is JSX (like an h1), return it as is
    return children;
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller = scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;

    // Only animate if the children is a string
    if (typeof children === 'string') {
      const charElements = el.querySelectorAll('.inline-block');
      
      gsap.fromTo(
        charElements,
        {
          willChange: 'opacity, transform',
          opacity: 0,
          yPercent: 120,
          scaleY: 2.3,
          scaleX: 0.7,
          transformOrigin: '50% 0%'
        },
        {
          duration: animationDuration,
          ease: ease,
          opacity: 1,
          yPercent: 0,
          scaleY: 1,
          scaleX: 1,
          stagger: stagger,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: scrollStart,
            end: scrollEnd,
            scrub: true
          }
        }
      );
    }
  }, [children, scrollContainerRef, animationDuration, ease, scrollStart, scrollEnd, stagger]);

  return (
    <Element ref={containerRef} className={`my-5 overflow-hidden ${containerClassName}`}>
      <span className={`inline-block text-[clamp(1.6rem,4vw,3rem)] font-medium leading-[1.5] text-[#d4ff00] ${textClassName}`}>{splitText}</span>
    </Element>
  );
};

export default ScrollFloat;
