const paperGradient =
  "linear-gradient(180deg, #f8f8f4 0%, #f1f1ec 55%, #eceae4 100%)";

const PaperSurface = ({ coverRef, lipRef, curlShadowRef }) => {
  return (
    <>
      {/* Flat cover sheet - hides the photo below the roll */}
      <div
        ref={coverRef}
        className="absolute inset-0"
        style={{ background: paperGradient }}
      />

      {/* Curved lip just below the roll - bends toward the viewer and flattens as the paper unrolls */}
      <div
        ref={lipRef}
        className="absolute left-0 right-0"
        style={{
          top: "16px",
          height: "48px",
          transformOrigin: "top center",
          background: paperGradient,
          willChange: "transform",
        }}
      />

      {/* Soft shading at the bend - suggests the paper curving around the roll, fades as paper flattens */}
      <div
        ref={curlShadowRef}
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: "16px",
          height: "64px",
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.30), rgba(0,0,0,0.10) 55%, rgba(0,0,0,0) 100%)",
        }}
      />
    </>
  );
};

export default PaperSurface;