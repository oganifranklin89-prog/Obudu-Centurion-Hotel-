import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { FadeIn } from '../components/common/FadeIn';

export default function Contact() {
  return (
    <div className="bg-beige min-h-screen pt-24 pb-20">
      <div className="text-center px-4 py-20">
        <FadeIn>
           <h1 className="font-serif text-5xl md:text-6xl text-primary mb-4">Contact Us</h1>
           <div className="w-16 h-px bg-gold mx-auto mb-8"></div>
           <p className="font-sans text-sm text-ink-light max-w-lg mx-auto">
             Get in touch with us for reservations, special requests, or any inquiries. We are here to assist you.
           </p>
        </FadeIn>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16">
        {/* Contact Info */}
        <div className="w-full lg:w-1/3">
          <FadeIn delay={0.1}>
            <div className="bg-white p-10 border border-ink/5 space-y-10">
              <div>
                <h3 className="font-serif text-2xl text-ink mb-6">Location</h3>
                <div className="flex items-start text-ink-light">
                  <MapPin className="w-6 h-6 text-primary shrink-0 mr-4" />
                  <p className="font-sans text-sm leading-relaxed">
                    Obudu Mountain Resort Road,<br/>
                    Obudu, Cross River State,<br/>
                    Nigeria
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-ink mb-6">Contact Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-ink-light">
                    <Phone className="w-5 h-5 text-primary shrink-0 mr-4" />
                    <p className="font-sans text-sm">+234 800 000 0000</p>
                  </div>
                  <div className="flex items-center text-ink-light">
                    <Mail className="w-5 h-5 text-primary shrink-0 mr-4" />
                    <p className="font-sans text-sm">reservations@obuducenturion.com</p>
                  </div>
                  <div className="flex items-center text-ink-light">
                    <MessageCircle className="w-5 h-5 text-primary shrink-0 mr-4" />
                    <p className="font-sans text-sm">WhatsApp: +234 800 000 0000</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Contact Form & Map */}
        <div className="w-full lg:w-2/3 flex flex-col gap-10">
          <FadeIn delay={0.2}>
            <div className="bg-white p-10 border border-ink/5">
              <h3 className="font-serif text-2xl text-ink mb-8">Send us a message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full border-b border-ink/20 py-3 text-sm focus:outline-none focus:border-primary transition-colors bg-transparent placeholder:text-ink-light"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full border-b border-ink/20 py-3 text-sm focus:outline-none focus:border-primary transition-colors bg-transparent placeholder:text-ink-light"
                    />
                  </div>
                </div>
                <div>
                  <input 
                    type="text" 
                    placeholder="Subject" 
                    className="w-full border-b border-ink/20 py-3 text-sm focus:outline-none focus:border-primary transition-colors bg-transparent placeholder:text-ink-light"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Your Message" 
                    rows={4}
                    className="w-full border-b border-ink/20 py-3 text-sm focus:outline-none focus:border-primary transition-colors bg-transparent placeholder:text-ink-light"
                  ></textarea>
                </div>
                <button className="btn-gold">
                  Send Message
                </button>
              </form>
            </div>
          </FadeIn>

          {/* Map (Placeholder using generic location in Nigeria for visual effect) */}
          <FadeIn delay={0.3}>
            <div className="w-full h-[400px] border border-ink/5 overflow-hidden">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d126620.187313083!2d9.0191!3d6.5815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105b630018a3ea23%3A0xc3191f63e6cd3e54!2sObudu%2C%20Cross%20River!5e0!3m2!1sen!2sng!4v1714486548130!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
               ></iframe>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
