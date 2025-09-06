import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-end">
          <div className="space-x-8">
            <Link to="/" className="text-white hover:text-blue-400 transition-colors">Home</Link>
            <Link to="/about" className="text-white hover:text-blue-400 transition-colors">About</Link>
            <Link to="/projects" className="text-white hover:text-blue-400 transition-colors">Projects</Link>
            <Link to="/skills" className="text-white hover:text-blue-400 transition-colors">Skills</Link>
            <Link to="/contact" className="text-white hover:text-blue-400 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
