import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Rooms & Suites', path: '/rooms' },
  { name: 'Dining', path: '/dining' },
  { name: 'Amenities', path: '/amenities' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navClass = cn(
    'sticky top-0 z-50 bg-beige border-b border-ink/10 text-ink transition-all duration-300 px-4 md:px-12 py-2 md:py-6'
  );

  return (
    <nav className={navClass}>
      <div className="max-w-[1400px] w-full mx-auto">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex flex-col items-center">
              <span className="font-serif text-2xl tracking-[2px] uppercase font-bold text-ink">Obudu Centurion</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="font-sans text-[11px] uppercase tracking-[1px] font-semibold text-ink hover:text-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link to="/booking" className="font-sans text-[11px] uppercase tracking-[1px] font-semibold text-gold hover:text-gold-light transition-colors">
              Book Now
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 -mr-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-beige text-ink absolute top-24 left-0 w-full shadow-lg border-t border-ink/10">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-4 text-center font-sans text-sm tracking-widest uppercase border-b border-ink/5"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6">
              <Link to="/booking" className="btn-primary w-full text-center block">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
