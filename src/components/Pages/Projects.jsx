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
          <div
            className="card top-left bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg"
          >
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-white mb-2">Project 1</h3>
              <p className="text-gray-300">Top left project description</p>
            </div>
          </div>
          
          {/* Top Right Project */}
          <div
            className="card top-right bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg"
          >
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-white mb-2">Project 2</h3>
              <p className="text-gray-300">Top right project description</p>
            </div>
          </div>
          
          {/* Bottom Left Project */}
          <div
            className="card bottom-left bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg"
          >
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-white mb-2">Project 3</h3>
              <p className="text-gray-300">Bottom left project description</p>
            </div>
          </div>
          
          {/* Bottom Right Project */}
          <div
            className="card bottom-right bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 h-64 w-[45%] flex items-center justify-center transition-all duration-500 hover:border-[#d4ff00] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] shadow-lg"
          >
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-white mb-2">Project 4</h3>
              <p className="text-gray-300">Bottom right project description</p>
            </div>
          </div>
        </div>
      </div>
      <CardReveal />
    </div>
  );
};

export default Projects;
