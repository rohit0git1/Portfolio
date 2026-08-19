const rollGradient =
  "linear-gradient(180deg, #fafaf6 0%, #ffffff 18%, #e6e6df 48%, #c2c2b8 78%, #98988e 100%)";

const PaperRollEdge = ({ rollRef, rollShadowRef }) => {
  return (
    <>
      {/* Soft contact shadow cast by the roll onto the paper below - follows the roll and fades away */}
      <div
        ref={rollShadowRef}
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: "14px",
          height: "48px",
          background:
            "radial-gradient(55% 100% at 50% 0%, rgba(0,0,0,0.30), rgba(0,0,0,0) 72%)",
          filter: "blur(5px)",
        }}
      />

      {/* The cylindrical leading edge of the paper - collapses and fades once fully unrolled */}
      <div
        ref={rollRef}
        className="absolute left-0 right-0"
        style={{
          top: "0px",
          height: "16px",
          transformOrigin: "50% 50%",
          borderRadius: "999px",
          background: rollGradient,
          boxShadow:
            "0 10px 20px rgba(0,0,0,0.35), inset 0 2px 3px rgba(255,255,255,0.9), inset 0 -4px 8px rgba(0,0,0,0.18)",
          willChange: "transform, opacity",
        }}
      />
    </>
  );
};

export default PaperRollEdge;