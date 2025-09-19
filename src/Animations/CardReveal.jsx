import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const CardReveal = () => {
  useEffect(() => {
    // Select all elements with class .card
    const cards = gsap.utils.toArray(".card");
    const cardGrid = document.querySelector(".card-grid");

    // Check if elements exist
    if (!cards.length || !cardGrid) return;

    // Set initial states for all cards
    gsap.set(cards, {
      opacity: 0,
      scale: 0.7,
      y: 100,
      rotationY: -90, // 3D rotation on X-axis for flipping effect
      transformPerspective: 1000,
      transformOrigin: "center bottom"
    });

    // Create scroll-triggered animation for cards
    gsap.to(cards, {
      scrollTrigger: {
        trigger: cardGrid,
        start: "top 95%", // Start when top of .card-grid reaches 80% of viewport
        end: "bottom 98%", // End when bottom of .card-grid reaches 20% of viewport
        scrub: 0.2, // Responsive animation
        invalidateOnRefresh: true
      },
      opacity: 1,
      scale: 1,
      y: 0,
      rotationY: 0, // Rotate back to normal position
      duration: 0.1,
      ease: "power2.out",
      stagger: 0.15 // Staggered animation
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return null; // This component doesn't render anything itself
};

export default CardReveal;