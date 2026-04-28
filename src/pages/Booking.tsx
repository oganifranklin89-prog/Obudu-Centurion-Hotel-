import React, { useState } from 'react';
import { ShieldCheck, Star, Users, CheckCircle2 } from 'lucide-react';
import { FadeIn } from '../components/common/FadeIn';

export default function Booking() {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'Deluxe Mountain View',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking process
    alert("Proceeding to secure payment portal...");
  };

  return (
    <div className="bg-beige min-h-screen pt-24 pb-20">
      
      {/* Header */}
      <div className="text-center px-4 py-12">
        <FadeIn>
           <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">Complete Your Reservation</h1>
           <p className="font-sans text-sm text-ink-light max-w-lg mx-auto">
             Book direct for our best rate guarantee and exclusive perks.
           </p>
        </FadeIn>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-12">
        
        {/* Booking Form */}
        <div className="w-full lg:w-2/3">
          <FadeIn delay={0.1}>
            <div className="bg-white p-8 md:p-12 shadow-sm border border-gold/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gold"></div>
              
              <h2 className="font-serif text-2xl mb-8 border-b border-ink/5 pb-4">Stay Details</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-ink-light mb-2">Check-in Date</label>
                    <input 
                      type="date" 
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                      className="w-full border border-ink/20 p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-ink-light mb-2">Check-out Date</label>
                    <input 
                      type="date" 
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                      className="w-full border border-ink/20 p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-ink-light mb-2">Guests</label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full border border-ink/20 p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none bg-white transition-colors"
                    >
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">3 Adults</option>
                      <option value="4">2 Adults, 2 Children</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-ink-light mb-2">Room Type</label>
                    <select 
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full border border-ink/20 p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-serif appearance-none bg-white transition-colors"
                    >
                      <option value="Standard Comfort Room">Standard Comfort Room - ₦85,000</option>
                      <option value="Deluxe Mountain View">Deluxe Mountain View - ₦120,000</option>
                      <option value="Twin Family Suite">Twin Family Suite - ₦180,000</option>
                      <option value="Centurion Executive Suite">Centurion Executive Suite - ₦250,000</option>
                    </select>
                  </div>
                </div>

                <div className="pt-8">
                  <button type="submit" className="w-full btn-gold py-5 text-sm">
                    Continue to Payment
                  </button>
                  <p className="text-center font-sans text-[10px] text-ink-light mt-4 uppercase tracking-widest">
                    You won't be charged yet
                  </p>
                </div>
              </form>
            </div>
          </FadeIn>
        </div>

        {/* Sidebar / Trust Indicators */}
        <div className="w-full lg:w-1/3 space-y-8">
          <FadeIn delay={0.2}>
            {/* Urgency Trigger */}
            <div className="bg-primary/5 border border-primary/20 p-6 flex flex-col items-center text-center">
               <div className="text-gold mb-3">
                 <Users className="w-6 h-6 animate-pulse" />
               </div>
               <p className="font-serif text-lg text-primary mb-1">High Demand</p>
               <p className="font-sans text-xs text-ink-light uppercase tracking-wider">Booked 12 times in the last 24 hours</p>
            </div>

            {/* Reassurance */}
            <div className="bg-white p-6 border border-ink/5 mt-8 space-y-6">
              <h3 className="font-serif text-xl border-b border-ink/5 pb-4">Why Book Direct?</h3>
              
              <ul className="space-y-4">
                {[
                  "Best Rate Guarantee", 
                  "No Hidden Fees", 
                  "Complimentary Breakfast", 
                  "Priority Room Upgrade (Subject to availability)"
                ].map((perk, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                    <span className="font-sans text-sm text-ink/80">{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex items-center justify-center space-x-6 text-ink-light">
               <div className="flex flex-col items-center">
                 <ShieldCheck className="w-8 h-8 mb-2 text-primary" />
                 <span className="text-[10px] uppercase tracking-widest">Secure Checkout</span>
               </div>
               <div className="flex flex-col items-center">
                 <Star className="w-8 h-8 mb-2 text-gold" />
                 <span className="text-[10px] uppercase tracking-widest">5-Star Rating</span>
               </div>
            </div>
          </FadeIn>
        </div>
      </div>
      
      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-ink/10 z-40 transform translate-y-0 transition-transform">
         <button onClick={handleSubmit} className="w-full btn-gold py-4 shadow-lg flex justify-between items-center px-6">
            <span>Book Now</span>
            <span className="font-serif normal-case tracking-normal">Secure your room</span>
         </button>
      </div>

    </div>
  );
}
