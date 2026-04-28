import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wifi, Tv, Coffee, Wind, Bath, SquareSquare, ChevronDown } from 'lucide-react';
import { FadeIn } from '../components/common/FadeIn';

const ROOMS = [
  {
    id: 1,
    name: "Deluxe Mountain View",
    type: "Deluxe",
    price: 120000,
    priceStr: "₦120,000",
    size: "45 sqm",
    bed: "King Bed",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
    features: ["Mountain View", "Balcony", "En-suite Bathroom"],
    amenities: [Wifi, Tv, Wind, Coffee]
  },
  {
    id: 2,
    name: "Centurion Executive Suite",
    type: "Suite",
    price: 250000,
    priceStr: "₦250,000",
    size: "80 sqm",
    bed: "King Bed",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    features: ["Separate Living Area", "Premium Minibar", "Jacuzzi"],
    amenities: [Wifi, Tv, Wind, Coffee, Bath, SquareSquare]
  },
  {
    id: 3,
    name: "Standard Comfort Room",
    type: "Standard",
    price: 85000,
    priceStr: "₦85,000",
    size: "30 sqm",
    bed: "Queen Bed",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    features: ["City View", "Work Desk", "Rain Shower"],
    amenities: [Wifi, Tv, Wind]
  },
  {
    id: 4,
    name: "Twin Family Suite",
    type: "Suite",
    price: 180000,
    priceStr: "₦180,000",
    size: "65 sqm",
    bed: "2 Double Beds",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    features: ["Family Friendly", "Connecting Doors", "Console Games on request"],
    amenities: [Wifi, Tv, Wind, Coffee, Bath]
  }
];

export default function Rooms() {
  const [filterType, setFilterType] = useState('All');
  
  const filteredRooms = filterType === 'All' 
    ? ROOMS 
    : ROOMS.filter(r => r.type === filterType);

  return (
    <div className="bg-beige min-h-screen pt-24">
      {/* Header */}
      <div className="bg-primary text-white py-20 px-4 text-center">
        <FadeIn>
          <h1 className="font-serif text-5xl md:text-6xl mb-4">Rooms & Suites</h1>
          <p className="font-sans text-sm md:text-base text-beige/80 max-w-2xl mx-auto font-light">
            Each room is thoughtfully designed to offer maximum comfort, draped in luxurious amenities with spectacular views of the Obudu landscape.
          </p>
        </FadeIn>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-4 mb-16 px-4">
            {['All', 'Standard', 'Deluxe', 'Suite'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-6 py-2 border text-xs tracking-widest uppercase transition-colors duration-300 ${
                  filterType === type 
                    ? 'border-primary bg-primary text-white' 
                    : 'border-primary/20 text-primary hover:border-primary'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Room Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {filteredRooms.map((room, idx) => (
            <FadeIn key={room.id} delay={idx * 0.1}>
              <div className="bg-white group overflow-hidden flex flex-col md:flex-row h-full">
                <div className="w-full md:w-1/2 relative overflow-hidden aspect-[4/3] md:aspect-auto">
                  <img src={room.image} alt={room.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                </div>
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-2xl text-ink mb-1">{room.name}</h2>
                    <p className="font-sans text-xs text-primary tracking-wider uppercase mb-6">{room.size} | {room.bed}</p>
                    
                    <ul className="text-sm text-ink-light space-y-2 mb-6 font-light">
                      {room.features.map((feature, i) => (
                        <li key={i} className="flex items-center before:content-[''] before:w-1 before:h-1 before:bg-gold before:rounded-full before:mr-2">
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="flex gap-4 text-primary/60 mb-8 pb-8 border-b border-ink/5">
                      {room.amenities.map((Icon, i) => (
                        <Icon key={i} className="w-5 h-5" />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col xl:flex-row items-center justify-between gap-4">
                    <div className="text-center xl:text-left">
                      <span className="font-sans text-sm text-ink-light uppercase tracking-widest block mb-1">From</span>
                      <span className="font-serif text-2xl text-ink">{room.priceStr}</span>
                    </div>
                    <Link to="/booking" className="btn-primary w-full xl:w-auto text-center py-3 px-6 text-[10px]">
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
