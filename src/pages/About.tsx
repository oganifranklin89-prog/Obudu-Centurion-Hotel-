import { FadeIn } from '../components/common/FadeIn';

export default function About() {
  return (
    <div className="bg-beige min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542259009477-d625272157b7?auto=format&fit=crop&w=2070&q=80" 
            alt="Obudu Landscape" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <FadeIn>
            <h1 className="font-serif text-5xl md:text-6xl text-white mb-6">Our Story</h1>
            <p className="font-sans text-lg text-white/90 font-light">
              A sanctuary of luxury nestled in the heart of Cross River State.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <FadeIn delay={0.2}>
          <div className="prose prose-lg mx-auto text-ink-light">
            <p className="font-serif text-2xl text-ink leading-relaxed mb-8 text-center italic">
              "To provide an unparalleled hospitality experience that harmonizes world-class luxury with the raw, breathtaking beauty of the Obudu mountains."
            </p>
            <p className="mb-6">
              Obudu Centurion Hotel was established with a singular vision: to create a destination that stands as a beacon of luxury in one of Nigeria's most spectacular natural landscapes. Located just a short distance from the famous Obudu Mountain Resort, our hotel offers a peaceful retreat for tourists, couples, and business travelers alike.
            </p>
            <p className="mb-6">
              Every aspect of our hotel, from the meticulously designed suites to our state-of-the-art amenities, has been crafted to ensure our guests experience nothing short of perfection. We believe that true luxury lies in the details—the warmth of our welcome, the crispness of our linens, and the exquisite flavors created by our culinary team.
            </p>
            <p>
              Whether you are here to explore the scenic mountain views, conduct high-level business retreats, or simply escape the hustle and bustle of city life, Obudu Centurion Hotel is your home away from home. We invite you to discover the serene elegance that defines us.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Image Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <FadeIn>
             <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80" alt="Hotel Exterior" className="w-full h-[400px] object-cover" />
           </FadeIn>
           <FadeIn delay={0.2}>
             <img src="https://images.unsplash.com/photo-1505691938895-1758d7bef511?auto=format&fit=crop&w=1000&q=80" alt="Hotel Lobby" className="w-full h-[400px] object-cover" />
           </FadeIn>
        </div>
      </div>
    </div>
  );
}
