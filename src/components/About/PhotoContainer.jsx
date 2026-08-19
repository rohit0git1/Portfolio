import profileImage from "../../photo/IMG_20230831_014600_060.jpg";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PaperSurface from "./PaperSurface";
import PaperRollEdge from "./PaperRollEdge";

const PhotoContainer = ({
  wrapperRef,
  coverRef,
  lipRef,
  curlShadowRef,
  rollRef,
  rollShadowRef,
}) => {
  return (
    <div className="relative w-full" style={{ perspective: "1200px" }}>
      <div className="relative overflow-hidden rounded-xl">
        {/* preserve-3d + perspective() establishes the 3D camera for the paper layers */}
        <div
          className="relative"
          style={{ transformStyle: "preserve-3d", transform: "perspective(1200px)" }}
        >
          {/* The photo stays completely static behind the paper */}
          <img
            src={profileImage}
            alt="Rohit Rajak"
            onLoad={() => ScrollTrigger.refresh()}
            className="w-full h-auto max-h-[70vh] object-cover block"
          />

          {/* Paper wrapper travels down 0 → 100%, exposing the photo from the top */}
          <div
            ref={wrapperRef}
            className="absolute inset-0"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            <PaperSurface
              coverRef={coverRef}
              lipRef={lipRef}
              curlShadowRef={curlShadowRef}
            />
            <PaperRollEdge rollRef={rollRef} rollShadowRef={rollShadowRef} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoContainer;