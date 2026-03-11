import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold">Mon Portfolio</Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="hover:text-accent transition-colors">Accueil</Link>
            <Link to="/about" className="hover:text-accent transition-colors">À propos</Link>
            <Link to="/projects" className="hover:text-accent transition-colors">Projets</Link>
            <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary-foreground focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-primary">
            <Link to="/" className="block px-3 py-2 hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>Accueil</Link>
            <Link to="/about" className="block px-3 py-2 hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>À propos</Link>
            <Link to="/projects" className="block px-3 py-2 hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>Projets</Link>
            <Link to="/contact" className="block px-3 py-2 hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;