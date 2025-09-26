import ScrollFloat from "../../Animations/ScrollFloat";
import CustomLogoLoop from "../../Animations/CustomLogoLoop";

// Designing skills
const designingLogos = [
  { src: "/Skill-Icons/icons8-figma-48.png", alt: "Figma", title: "Figma" },
  { src: "/Skill-Icons/icons8-adobe-premiere-pro-48.png", alt: "Premiere Pro", title: "Premiere Pro" },
  { src: "/Skill-Icons/canva-icon.png", alt: "Canva", title: "Canva" },
];

// Frontend technologies
const frontendLogos = [
  { src: "/Skill-Icons/icons8-html-5-48.png", alt: "HTML5", title: "HTML5" },
  { src: "/Skill-Icons/4202020_css3_html_logo_social_social media_icon.png", alt: "CSS", title: "CSS" },
  { src: "/Skill-Icons/icons8-javascript-48.png", alt: "JavaScript", title: "JavaScript" },
  { src: "/Skill-Icons/1174949_js_react js_logo_react_react native_icon.png", alt: "React", title: "React" },
  { src: "/Skill-Icons/icons8-tailwind-css-48.png", alt: "Tailwind CSS", title: "Tailwind CSS" },
];

// Backend technologies
const backendLogos = [
  { src: "/Skill-Icons/icons8-nodejs-48.png", alt: "Node.js", title: "Node.js" },
  { src: "/Skill-Icons/icons8-express-js-48.png", alt: "Express", title: "Express" },
  { src: "/Skill-Icons/icons8-git-48.png", alt: "Git", title: "Git" },
  { src: "/Skill-Icons/icons8-vs-code-48.png", alt: "VS Code", title: "VS Code" },
  { src: "/Skill-Icons/211904_social_github_icon.png", alt: "GitHub", title: "GitHub" },
  { src: "/Skill-Icons/1297046_code_compilator_css_design_sass_icon.png", alt: "Sass", title: "Sass" },
];

// Database technologies
const databaseLogos = [
  { src: "/Skill-Icons/icons8-git-48.png", alt: "Git", title: "Git" },
  { src: "/Skill-Icons/icons8-vs-code-48.png", alt: "VS Code", title: "VS Code" },
];

const Skills = () => {
  return (
    <div className="w-full bg-black text-white py-20">
      <div className="container mx-auto px-4">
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
              speed={120}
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
        {/* <div className="mb-5">
          <h2 className="text-3xl font-bold text-[#d4ff00] mb-8 text-center">Backend Technologies</h2>
          <div style={{ height: '150px', position: 'relative', overflow: 'hidden' }} className="mb-8">
            <CustomLogoLoop
              logos={backendLogos}
              speed={90}
              direction="left"  // Left direction (opposite to frontend)
              logoHeight={60}
              gap={50}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#000000"
              ariaLabel="Backend technologies"
              scrollBased={true}
            />
          </div>
        </div> */}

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