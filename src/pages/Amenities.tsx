import { Dumbbell, Waves, Wind, Car, Wine, Coffee, Wifi } from 'lucide-react';
import { FadeIn } from '../components/common/FadeIn';

export default function Amenities() {
  const amenitiesList = [
    {
      title: "Infinity Pool",
      description: "Take a dip in our temperature-controlled infinity pool overlooking the breathtaking Obudu mountains.",
      icon: Waves,
      image: "https://images.unsplash.com/photo-1582604662096-cb28ae4215d4?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Centurion Spa",
      description: "Rejuvenate your body and soul with our signature massage therapies and holistic wellness treatments.",
      icon: Wind,
      image: "https://images.unsplash.com/photo-1544161515-4abfbce57d8d?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Fitness Center",
      description: "Maintain your routine in our state-of-the-art gym equipped with modern cardiovascular and strength training equipment.",
      icon: Dumbbell,
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Executive Lounge",
      description: "An exclusive space for our premium guests to relax, network, and enjoy complimentary refreshments.",
      icon: Wine,
      image: "https://images.unsplash.com/photo-1505691938895-1758d7bef511?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="bg-beige min-h-screen pt-24 pb-20">
      <div className="bg-primary text-white py-20 px-4 text-center">
        <FadeIn>
          <span className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4 block">World-Class Facilities</span>
          <h1 className="font-serif text-5xl md:text-6xl mb-4">Amenities & Services</h1>
          <p className="font-sans text-sm md:text-base text-beige/80 max-w-2xl mx-auto font-light">
            Indulge in our curated selection of premium amenities designed to make your stay unforgettable.
          </p>
        </FadeIn>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {amenitiesList.map((amenity, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="group">
                <div className="overflow-hidden mb-6 aspect-[4/3] rounded-sm">
                  <img src={amenity.image} alt={amenity.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white flex items-center justify-center text-primary shrink-0 mr-6 border border-ink/5 group-hover:bg-primary group-hover:text-gold transition-colors">
                    <amenity.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-ink mb-3">{amenity.title}</h3>
                    <p className="font-sans text-sm text-ink-light leading-relaxed">{amenity.description}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Additional Services */}
        <FadeIn delay={0.2}>
          <div className="mt-24 bg-white p-12 border border-ink/5">
            <h3 className="font-serif text-3xl text-center mb-12">Complimentary Services</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { icon: Wifi, label: "High-Speed WiFi" },
                { icon: Coffee, label: "Daily Breakfast" },
                { icon: Car, label: "Valet Parking" },
                { icon: Wind, label: "Air Conditioning" }
              ].map((service, i) => (
                <div key={i} className="flex flex-col items-center">
                  <service.icon className="w-8 h-8 text-gold mb-4" />
                  <span className="font-sans text-sm text-ink">{service.label}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
