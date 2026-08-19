import ScrollFloat from "../../Animations/ScrollFloat";
import CardReveal from "../../Animations/CardReveal";

const Projects = () => {
  return (
    <div 
      id="project"
      className="w-full h-screen bg-black flex items-center"
    >
      <div className="container px-15">
        <h1 className="text-4xl font-bold text-[#d4ff00] worksans mb-10">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            Projects
          </ScrollFloat>
        </h1>
        <div className="card-grid flex flex-wrap justify-center gap-8">
          {/* Top Left Project */}
          <a 
            className="card top-left relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg bg-[url('/projectsphoto/screenshot-os-vanilla-js.png')] bg-cover bg-center overflow-hidden"
            href="http://os-with-vanila-js.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center transition-opacity duration-300 opacity-0 hover:opacity-100 z-10 rounded-2xl p-4">
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-white mb-2">OS with Vanilla JS</h3>
                <p className="text-gray-300 mb-3">A fully functional OS interface built with vanilla JavaScript, HTML, and CSS.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">JavaScript</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">CSS</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">HTML</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">UI/UX</span>
                </div>
              </div>
            </div>
            <div className="text-center z-0 transition-opacity duration-300 hover:opacity-0 bg-black bg-opacity-40 rounded-2xl p-2">
              <h3 className="text-2xl font-semibold text-white mb-2">OS with Vanilla JS</h3>
              <div className="flex flex-wrap justify-center gap-1">
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">JS</span>
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">CSS</span>
              </div>
            </div>
          </a>
          
          {/* Top Right Project */}
          <a 
            className="card top-right relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg bg-[url('/projectsphoto/screenshot-portfolio.png')] bg-cover bg-center overflow-hidden"
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center transition-opacity duration-300 opacity-0 hover:opacity-100 z-10 rounded-2xl p-4">
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-white mb-2">Portfolio</h3>
                <p className="text-gray-300 mb-3">My personal portfolio showcasing various projects and skills.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">React</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">Tailwind</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">JavaScript</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">Vite</span>
                </div>
              </div>
            </div>
            <div className="text-center z-0 transition-opacity duration-300 hover:opacity-0 bg-black bg-opacity-40 rounded-2xl p-2">
              <h3 className="text-2xl font-semibold text-white mb-2">Portfolio</h3>
              <div className="flex flex-wrap justify-center gap-1">
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">React</span>
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">Tailwind</span>
              </div>
            </div>
          </a>
          
          {/* Bottom Left Project */}
          <div
            className="card bottom-left relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center transition-opacity duration-300 opacity-0 hover:opacity-100 z-10 rounded-2xl p-4">
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-white mb-2">Project 3</h3>
                <p className="text-gray-300 mb-3">Bottom left project description with more details about this amazing project.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">TypeScript</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">Node.js</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">MongoDB</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">Express</span>
                </div>
              </div>
            </div>
            <div className="text-center z-0 transition-opacity duration-300 hover:opacity-0 bg-black bg-opacity-40 rounded-2xl p-2">
              <h3 className="text-2xl font-semibold text-white mb-2">Project 3</h3>
              <p className="text-gray-300 mb-2">Bottom left project description</p>
              <div className="flex flex-wrap justify-center gap-1">
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">TS</span>
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">Node</span>
              </div>
            </div>
          </div>
          
          {/* Bottom Right Project */}
          <div
            className="card bottom-right relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center transition-opacity duration-300 opacity-0 hover:opacity-100 z-10 rounded-2xl p-4">
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-white mb-2">Project 4</h3>
                <p className="text-gray-300 mb-3">Bottom right project description with more details about this amazing project.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">Python</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">Django</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">PostgreSQL</span>
                  <span className="bg-[#d4ff00] text-black text-xs font-bold px-3 py-1 rounded-full">API</span>
                </div>
              </div>
            </div>
            <div className="text-center z-0 transition-opacity duration-300 hover:opacity-0 bg-black bg-opacity-40 rounded-2xl p-2">
              <h3 className="text-2xl font-semibold text-white mb-2">Project 4</h3>
              <p className="text-gray-300 mb-2">Bottom right project description</p>
              <div className="flex flex-wrap justify-center gap-1">
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">Python</span>
                <span className="bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded-full">Django</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CardReveal />
    </div>
  );
};

export default Projects;