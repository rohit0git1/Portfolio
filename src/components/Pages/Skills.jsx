import ScrollFloat from "../../Animations/ScrollFloat";
import CustomLogoLoop from "../../Animations/CustomLogoLoop";

// Designing skills
const designingLogos = [
  { src: "/Skill-Icons/figma.png", alt: "Figma", title: "Figma" },
  { src: "/Skill-Icons/premierpro.png", alt: "Premiere Pro", title: "Premiere Pro" },
  { src: "/Skill-Icons/canva-icon.png", alt: "Canva", title: "Canva" },
];

// Frontend technologies
const frontendLogos = [
  { src: "/Skill-Icons/html.png", alt: "HTML", title: "HTML" },
  { src: "/Skill-Icons/css3.png", alt: "CSS3", title: "CSS3" },
  { src: "/Skill-Icons/react.png", alt: "React", title: "React" },
  { src: "/Skill-Icons/Redux.png", alt: "Redux", title: "Redux" },
  { src: "/Skill-Icons/javascript.png", alt: "JavaScript", title: "JavaScript" },
  { src: "/Skill-Icons/scss.png", alt: "SCSS", title: "SCSS" },
  { src: "/Skill-Icons/tailwind.png", alt: "Tailwind", title: "Tailwind" },
];

// Backend technologies
const backendLogos = [
  { src: "/Skill-Icons/Node.js.png", alt: "Node.js", title: "Node.js" },
  { src: "/Skill-Icons/mongoDb.png", alt: "MongoDB", title: "MongoDB" },
  { src: "/Skill-Icons/express.svg", alt: "Express", title: "Express" },
  { src: "/Skill-Icons/Postman.png", alt: "Postman", title: "Postman" },
  { src: "/Skill-Icons/git.png", alt: "Git", title: "Git" },
  { src: "/Skill-Icons/github.svg", alt: "GitHub", title: "GitHub" },
];

const Skills = () => {
  return (
    <div className="w-full bg-black text-white py-10">
      <div className="container px-10">
        <div className="mb-16">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            as="h1"
            textClassName="text-5xl font-bold text-[#d4ff00] text-center mb-4"
          >
            Skills & Technologies
          </ScrollFloat>
        </div>

        {/* Designing Section */}
        <div className="mb-1">
          <h2 className="text-3xl font-bold text-[#d4ff00] mb-8 text-center">Designing</h2>
          <div style={{ height: '150px', position: 'relative', overflow: 'hidden' }} className="mb-8">
            <CustomLogoLoop
              logos={designingLogos}
              speed={100}
              direction="left"  // Left direction
              logoHeight={60}
              gap={80}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#000000"
              ariaLabel="Designing skills"
              scrollBased={true}
            />
          </div>
        </div>

        {/* Frontend Technologies Section */}
        <div className="mb-5">
          <h2 className="text-3xl font-bold text-[#d4ff00] mb-8 text-center">Frontend Technologies</h2>
          <div style={{ height: '150px', position: 'relative', overflow: 'hidden' }} className="mb-8">
            <CustomLogoLoop
              logos={frontendLogos}
              speed={90}
              direction="right"  // Right direction (opposite to designing)
              logoHeight={60}
              gap={80}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#000000"
              ariaLabel="Frontend technologies"
              scrollBased={true}
            />
          </div>
        </div>

        {/* Backend Technologies Section */}
        <div className="mb-5">
          <h2 className="text-3xl font-bold text-[#d4ff00] mb-8 text-center">Backend Technologies</h2>
          <div style={{ height: '150px', position: 'relative', overflow: 'hidden' }} className="mb-8">
            <CustomLogoLoop
              logos={backendLogos}
              speed={90}
              direction="left"  // Left direction (opposite to frontend)
              logoHeight={60}
              gap={80}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#000000"
              ariaLabel="Backend technologies"
              scrollBased={true}
            />
          </div>
        </div>

        {/* Database Section */}
        {/* <div className="mb-5">
          <h2 className="text-3xl font-bold text-[#d4ff00] mb-8 text-center">Database Technologies</h2>
          <div style={{ height: '150px', position: 'relative', overflow: 'hidden' }} className="mb-8">
            <CustomLogoLoop
              logos={databaseLogos}
              speed={110}
              direction="right"  // Right direction (opposite to backend)
              logoHeight={60}
              gap={50}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#000000"
              ariaLabel="Database technologies"
              scrollBased={true}
            />
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default Skills;