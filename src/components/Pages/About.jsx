import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhotoContainer from "../About/PhotoContainer";
import AboutContent from "../About/AboutContent";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const wrapperRef = useRef(null);
  const coverRef = useRef(null);
  const lipRef = useRef(null);
  const curlShadowRef = useRef(null);
  const rollRef = useRef(null);
  const rollShadowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reveal = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
trigger: textRef.current,
          start: "top bottom",
          end: () => {
            const sectionTop = sectionRef.current.getBoundingClientRect().top;
            const textTop = textRef.current.getBoundingClientRect().top;
            return `top top+=${Math.round(textTop - sectionTop)}px`;
          },
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Initial states
      gsap.set(wrapperRef.current, { yPercent: 0 });
      gsap.set(lipRef.current, {
        rotateX: 12,
        translateZ: 8,
        transformOrigin: "top center",
      });
      gsap.set(curlShadowRef.current, { opacity: 1 });
      gsap.set(rollRef.current, { scaleX: 1, scaleY: 1, opacity: 1 });
      gsap.set(rollShadowRef.current, { opacity: 1 });

      // 0% -> 100%: the paper wrapper travels down, exposing the photo from the top
      reveal.to(wrapperRef.current, { yPercent: 100, duration: 1 }, 0);

      // 0% -> 80%: the paper flattens as it unrolls
      reveal
        .to(lipRef.current, { rotateX: 0, translateZ: 0, duration: 0.8 }, 0)
        .to(curlShadowRef.current, { opacity: 0, duration: 0.8 }, 0);

      // 80% -> 100%: the roll flattens into nothing and its shadow fades away
      reveal
        .to(
          rollRef.current,
          {
            scaleY: 0.05,
            scaleX: 1.02,
            opacity: 0,
            transformOrigin: "50% 50%",
            duration: 0.2,
            ease: "power2.in",
          },
          0.8
        )
        .to(rollShadowRef.current, { opacity: 0, duration: 0.2 }, 0.8);

      // About content fades in together with the paper unroll (0% -> 100%)
      reveal.fromTo(
        ".about-content-item",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.05 },
        0.05
      );
    }, sectionRef);

    // Re-measure trigger positions once webfonts finish loading (they shift layout)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="w-full h-screen bg-black flex flex-col md:flex-row px-5 md:px-9 pt-16 pb-20 gap-5 place-content-center items-center overflow-hidden"
    >
      <AboutContent contentRef={textRef} />
      <div className="w-full md:w-1/3 flex items-center justify-center md:mt-26">
        <PhotoContainer
          wrapperRef={wrapperRef}
          coverRef={coverRef}
          lipRef={lipRef}
          curlShadowRef={curlShadowRef}
          rollRef={rollRef}
          rollShadowRef={rollShadowRef}
        />
      </div>
    </div>
  );
};

export default About;