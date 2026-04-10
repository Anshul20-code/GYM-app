import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = ['Home', 'About', 'Pricing', 'Contact'];

  return (
    <nav className="fixed w-full top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-2xl font-bold text-white uppercase tracking-wider">
          <span className="text-cyan-500 text-3xl">P</span>owerFit
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6 text-sm font-medium text-slate-300">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-cyan-400 transition-colors">
                {link}
              </a>
            ))}
          </div>
          <button className="btn-primary text-sm py-2 px-6">Join Now</button>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`} 
              className="text-slate-300 hover:text-cyan-400 transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
          <button className="btn-primary mt-4 w-full">Join Now</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
