import { FadeIn } from '../components/common/FadeIn';

const galleryImages = [
  "https://images.unsplash.com/photo-1542259009477-d625272157b7?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1582604662096-cb28ae4215d4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1505691938895-1758d7bef511?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1544161515-4abfbce57d8d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
];

export default function Gallery() {
  return (
    <div className="bg-beige min-h-screen pt-24 pb-20">
      <div className="text-center px-4 py-20">
        <FadeIn>
           <h1 className="font-serif text-5xl md:text-6xl text-primary mb-4">Gallery</h1>
           <div className="w-16 h-px bg-gold mx-auto mb-8"></div>
           <p className="font-sans text-sm text-ink-light max-w-lg mx-auto">
             A visual journey through the luxurious spaces and breathtaking environs of Obudu Centurion Hotel.
           </p>
        </FadeIn>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 ml:grid-cols-3 gap-4">
          {galleryImages.map((image, idx) => (
            <FadeIn key={idx} delay={idx * 0.05}>
              <div className="aspect-square overflow-hidden group">
                <img 
                  src={image} 
                  alt={`Gallery ${idx + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
