const Navigation = ({ onNavClick, refs }) => {
  const { homeRef, aboutRef, projectsRef, skillsRef, contactRef } = refs;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-end">
          <div className="space-x-8">
            <button 
              onClick={() => onNavClick(homeRef)}
              className="text-white hover:text-blue-400 transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => onNavClick(aboutRef)}
              className="text-white hover:text-blue-400 transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => onNavClick(projectsRef)}
              className="text-white hover:text-blue-400 transition-colors"
            >
              Projects
            </button>
            <button 
              onClick={() => onNavClick(skillsRef)}
              className="text-white hover:text-blue-400 transition-colors"
            >
              Skills
            </button>
            <button 
              onClick={() => onNavClick(contactRef)}
              className="text-white hover:text-blue-400 transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
