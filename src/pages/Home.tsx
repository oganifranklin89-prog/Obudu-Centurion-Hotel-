import { Link } from 'react-router-dom';
import { Star, Wifi, Shield, Mountain, Utensils, ArrowRight } from 'lucide-react';
import { FadeIn } from '../components/common/FadeIn';

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1542259009477-d625272157b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  rooms: [
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
  ],
  experience: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
  gallery: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1582604662096-cb28ae4215d4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1505691938895-1758d7bef511?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
  ]
};

export default function Home() {
  return (
    <div className="bg-beige min-h-screen">
      {/* 1. HERO SECTION & BOOKING ASIDE (EDITORIAL GRID) */}
      <main className="max-w-[1400px] w-full mx-auto p-6 md:p-10 grid grid-cols-1 md:grid-cols-[1fr_340px] gap-10">
        <section className="relative rounded-lg overflow-hidden flex flex-col justify-end p-8 md:p-12 min-h-[500px]">
          <div className="absolute inset-0 z-0">
            <img 
              src={IMAGES.hero} 
              alt="Obudu Landscape" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/20"></div>
          </div>
          
          <div className="relative z-10 text-left max-w-2xl">
            <FadeIn>
              <h1 className="font-serif text-[40px] md:text-[56px] text-white tracking-normal leading-[1.1] font-normal mb-4">
                Experience Luxury in the<br className="hidden md:block"/> Heart of Obudu
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="font-sans text-lg text-white/90 mb-6 font-normal">
                Where mountain serenity meets world-class comfort. Your premium escape in Cross River State awaits.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-4">
                <div className="flex gap-4 bg-white/10 backdrop-blur-md p-3 rounded text-white items-center">
                  <img src={IMAGES.rooms[1]} alt="Executive Suite" className="w-[60px] h-[60px] rounded object-cover" />
                  <div>
                    <h4 className="font-serif text-[14px] m-0">Centurion Executive Suite</h4>
                    <p className="font-sans text-[12px] opacity-80 m-0 mt-1">From ₦250,000 / Night</p>
                  </div>
                </div>
                <div className="flex gap-4 bg-white/10 backdrop-blur-md p-3 rounded text-white items-center">
                  <img src={IMAGES.rooms[0]} alt="Deluxe Room" className="w-[60px] h-[60px] rounded object-cover" />
                  <div>
                    <h4 className="font-serif text-[14px] m-0">Deluxe Mountain View</h4>
                    <p className="font-sans text-[12px] opacity-80 m-0 mt-1">From ₦120,000 / Night</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <aside className="bg-white p-8 rounded shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-border-light flex flex-col h-full font-sans">
          <h3 className="font-serif text-[22px] m-0 mb-6 border-b-2 border-gold inline-block pb-2 w-fit text-ink">Reserve Your Stay</h3>
          
          <div className="mb-4">
            <label className="block text-[10px] uppercase tracking-[1px] text-ink-light mb-1.5 font-bold">Arrival Date</label>
            <input type="date" className="w-full p-3 border border-border-light rounded-sm text-sm text-ink outline-none focus:border-ink transition-colors" />
          </div>
          <div className="mb-4">
            <label className="block text-[10px] uppercase tracking-[1px] text-ink-light mb-1.5 font-bold">Departure Date</label>
            <input type="date" className="w-full p-3 border border-border-light rounded-sm text-sm text-ink outline-none focus:border-ink transition-colors" />
          </div>
          <div className="mb-4">
            <label className="block text-[10px] uppercase tracking-[1px] text-ink-light mb-1.5 font-bold">Guest Count</label>
            <select className="w-full p-3 border border-border-light rounded-sm text-sm text-ink outline-none focus:border-ink transition-colors bg-white">
              <option>2 Adults, 0 Children</option>
              <option>1 Adult, 0 Children</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-[10px] uppercase tracking-[1px] text-ink-light mb-1.5 font-bold">Preferred Suite</label>
            <select className="w-full p-3 border border-border-light rounded-sm text-sm text-ink outline-none focus:border-ink transition-colors bg-white">
              <option>Centurion Executive Suite</option>
              <option>Deluxe Mountain View</option>
              <option>Standard Comfort Room</option>
            </select>
          </div>
          <button className="btn-primary mt-2">Check Availability</button>
          <div className="text-[11px] text-accent-red mt-3 font-semibold text-center">🔥 Only 2 rooms left for these dates</div>
          <div className="mt-5 text-[12px] text-ink-light text-center">Best Rate Guaranteed • No Hidden Fees</div>
        </aside>
      </main>

      {/* 2. TRUST INDICATORS (TRUST BAR) */}
      <section className="bg-beige-dark border-t border-ink/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 grid grid-cols-2 md:grid-cols-4 gap-5">
           <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
             <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">★</div>
             <div className="text-xs font-semibold uppercase tracking-[0.5px] text-ink">Top Rated in Obudu</div>
           </div>
           <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
             <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">⚡</div>
             <div className="text-xs font-semibold uppercase tracking-[0.5px] text-ink">24/7 Uninterrupted Power</div>
           </div>
           <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
             <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">🍽️</div>
             <div className="text-xs font-semibold uppercase tracking-[0.5px] text-ink">Fine Dining Experience</div>
           </div>
           <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
             <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">🛡️</div>
             <div className="text-xs font-semibold uppercase tracking-[0.5px] text-ink">Secure Mountain Resort</div>
           </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-24 bg-beige-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-serif text-4xl text-primary mb-4">Why Choose Us</h2>
              <div className="w-16 h-px bg-gold mx-auto"></div>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[{
              icon: Mountain, title: "Scenic Mountain Views", desc: "Wake up to breathtaking views of the Obudu ranges right from your balcony."
            }, {
              icon: Wifi, title: "24/7 Power & WiFi", desc: "Stay connected and comfortable with our uninterrupted power and internet."
            }, {
              icon: Utensils, title: "Fine Dining", desc: "Indulge in exquisite local and continental cuisines prepared by expert chefs."
            }, {
              icon: Shield, title: "Secure & Peaceful", desc: "A guarded, serene environment ensuring your ultimate peace of mind."
            }].map((feature, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white p-8 group hover:-translate-y-2 transition-transform duration-300 h-full">
                  <div className="w-12 h-12 bg-beige flex items-center justify-center rounded-full text-primary mb-6 group-hover:bg-primary group-hover:text-gold transition-colors">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl mb-3 text-ink">{feature.title}</h3>
                  <p className="font-sans text-sm text-ink-light leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED ROOMS */}
      <section className="py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <FadeIn>
              <h2 className="font-serif text-4xl text-primary mb-4">Featured Rooms</h2>
              <div className="w-16 h-px bg-gold"></div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Link to="/rooms" className="hidden md:flex items-center text-xs uppercase tracking-[0.1em] text-primary hover:text-gold transition-colors font-medium">
                View All Rooms <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[{
              name: "Deluxe Mountain View", price: "₦120,000", image: IMAGES.rooms[0]
            }, {
              name: "Centurion Executive Suite", price: "₦250,000", image: IMAGES.rooms[1]
            }, {
              name: "Standard Comfort Room", price: "₦85,000", image: IMAGES.rooms[2]
            }].map((room, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group bg-white h-full pb-6">
                  <div className="relative overflow-hidden aspect-[4/3] mb-6">
                    <img 
                      src={room.image} 
                      alt={room.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="px-6 text-center">
                    <h3 className="font-serif text-2xl text-ink mb-2">{room.name}</h3>
                    <p className="font-sans text-sm text-gold tracking-widest uppercase mb-6">{room.price} / Night</p>
                    <Link to="/booking" className="inline-block text-xs uppercase tracking-[0.15em] text-primary border-b border-primary pb-1 hover:text-gold hover:border-gold transition-colors">
                      Book Now
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-12 text-center md:hidden">
            <Link to="/rooms" className="btn-outline">
              View All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* 5. EXPERIENCE SECTION */}
      <section className="py-0 flex flex-col md:flex-row min-h-[600px]">
        <div className="w-full md:w-1/2 bg-primary text-white p-12 md:p-24 flex flex-col justify-center">
          <FadeIn>
            <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold mb-4 block">The Obudu Experience</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Connect with<br/>Nature's Finest</h2>
            <p className="font-sans text-sm text-beige/80 leading-relaxed mb-10 max-w-md font-light">
              Beyond the walls of our luxury suites lies the majestic Obudu Mountain Resort area. Immerse yourself in breathtaking tourism, pure relaxation, and unmatched natural beauty. Our location is strategically chosen to give you the perfect blend of isolation and exploration.
            </p>
            <Link to="/about" className="btn-outline-white w-fit">
              Discover More
            </Link>
          </FadeIn>
        </div>
        <div className="w-full md:w-1/2 relative min-h-[400px]">
          <img src={IMAGES.experience} alt="Dining Experience" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </section>

      {/* 6. GALLERY PREVIEW */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-serif text-4xl text-primary mb-4">A Glimpse of Perfection</h2>
              <div className="w-16 h-px bg-gold mx-auto"></div>
            </FadeIn>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {IMAGES.gallery.map((img, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="aspect-square overflow-hidden group">
                  <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center">
            <Link to="/gallery" className="btn-outline">View Full Gallery</Link>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-24 bg-beige-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="text-gold mb-8 flex justify-center">
              <Star className="fill-current w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-relaxed italic mb-8">
              "An oasis of luxury in Obudu. The attention to detail, the warm staff, and the serene environment made our honeymoon absolutely perfect. Highly recommended for anyone visiting Cross River State."
            </h2>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-primary font-medium">
              — Sarah & David, UK
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION */}
      <section className="py-32 relative flex items-center justify-center overflow-hidden bg-primary text-center">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src={IMAGES.hero} 
            alt="Background" 
            className="w-full h-full object-cover filter grayscale"
          />
        </div>
        <div className="relative z-10 px-4 max-w-2xl mx-auto">
          <FadeIn>
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-6">Ready for your escape?</h2>
            <p className="font-sans text-lg text-beige/80 mb-10 font-light">
              Secure your stay at Obudu Centurion Hotel today and step into a world of unparalleled luxury and comfort.
            </p>
            <Link to="/booking" className="btn-gold text-sm tracking-[0.2em]">
              Reserve Now
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
