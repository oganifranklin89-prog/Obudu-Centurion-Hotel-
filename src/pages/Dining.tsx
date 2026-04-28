import { FadeIn } from '../components/common/FadeIn';

export default function Dining() {
  return (
    <div className="bg-beige min-h-screen pt-24 pb-20">
      <div className="bg-primary text-white py-20 px-4 text-center">
        <FadeIn>
           <span className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4 block">Culinary Excellence</span>
           <h1 className="font-serif text-5xl md:text-6xl mb-4">Exceptional Dining</h1>
           <p className="font-sans text-sm md:text-base text-beige/80 max-w-2xl mx-auto font-light">
             Experience a symphony of flavors curated by our master chefs, featuring both local Nigerian delicacies and international cuisine.
           </p>
        </FadeIn>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Main Restaurant */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
          <FadeIn className="w-full md:w-1/2">
            <div className="aspect-[4/5] overflow-hidden">
               <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80" alt="Centurion Peak Restaurant" className="w-full h-full object-cover" />
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="w-full md:w-1/2">
            <div className="pl-0 md:pl-8">
              <h2 className="font-serif text-4xl text-ink mb-6">Centurion Peak Restaurant</h2>
              <p className="font-sans text-sm text-ink-light leading-relaxed mb-8">
                Our signature restaurant offers an elegant setting for breakfast, lunch, and dinner. Enjoy panoramic views of the Obudu ranges while savoring dishes prepared with the freshest locally sourced ingredients. 
              </p>
              <div className="bg-white p-6 border border-ink/5">
                <h4 className="font-sans text-xs uppercase tracking-widest text-primary mb-4">Opening Hours</h4>
                <ul className="space-y-2 text-sm text-ink-light">
                  <li className="flex justify-between"><span>Breakfast</span> <span>6:30 AM - 10:30 AM</span></li>
                  <li className="flex justify-between"><span>Lunch</span> <span>12:30 PM - 3:30 PM</span></li>
                  <li className="flex justify-between"><span>Dinner</span> <span>7:00 PM - 10:30 PM</span></li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* The Lounge */}
        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <FadeIn className="w-full md:w-1/2">
            <div className="aspect-[4/5] overflow-hidden">
               <img src="https://images.unsplash.com/photo-1542282811-943ef1a67779?auto=format&fit=crop&w=1000&q=80" alt="The Altitude Bar" className="w-full h-full object-cover" />
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="w-full md:w-1/2">
            <div className="pr-0 md:pr-8">
              <h2 className="font-serif text-4xl text-ink mb-6">The Altitude Bar</h2>
              <p className="font-sans text-sm text-ink-light leading-relaxed mb-8">
                Unwind after a day of exploration at The Altitude Bar. Featuring an extensive selection of fine wines, premium spirits, and signature cocktails crafted by our expert mixologists. The perfect spot for evening relaxation and networking.
              </p>
              <div className="bg-white p-6 border border-ink/5">
                <h4 className="font-sans text-xs uppercase tracking-widest text-primary mb-4">Opening Hours</h4>
                <ul className="space-y-2 text-sm text-ink-light">
                  <li className="flex justify-between"><span>Daily</span> <span>4:00 PM - 1:00 AM</span></li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
