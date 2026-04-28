import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-beige pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex flex-col mb-6">
              <span className="font-serif text-3xl tracking-widest uppercase">Obudu</span>
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold">Centurion Hotel</span>
            </Link>
            <p className="font-sans text-sm text-beige/80 leading-relaxed mb-6">
              Experience the pinnacle of luxury in the heart of Obudu, Cross River State. A perfect blend of nature's tranquility and modern comfort.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 border border-beige/30 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 border border-beige/30 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 border border-beige/30 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Rooms & Suites', 'Dining Experience', 'Amenities & Spa', 'Gallery', 'Our Story'].map((link) => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase().split(' ')[0]}`} className="font-sans text-sm text-beige/80 hover:text-gold transition-colors uppercase tracking-wider text-[11px]">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Contact</h4>
            <ul className="space-y-4 font-sans text-sm text-beige/80">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-gold shrink-0" />
                <span>Obudu Mountain Resort Road,<br/>Obudu, Cross River State,<br/>Nigeria</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-gold shrink-0" />
                <span>+234 800 000 0000</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-gold shrink-0" />
                <span>reservations@obuducenturion.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Newsletter</h4>
            <p className="font-sans text-sm text-beige/80 mb-4">
              Subscribe to receive exclusive offers and news.
            </p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-transparent border-b border-beige/30 py-2 px-0 focus:outline-none focus:border-gold font-sans text-sm text-beige placeholder:text-beige/50"
              />
              <button type="submit" className="w-fit text-xs font-sans uppercase tracking-[0.15em] text-gold hover:text-white transition-colors py-2 flex items-center">
                Subscribe <span className="ml-2">→</span>
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-beige/10 flex flex-col md:flex-row justify-between items-center">
          <p className="font-sans text-xs text-beige/60 uppercase tracking-widest mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Obudu Centurion Hotel. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-xs font-sans text-beige/60 uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
