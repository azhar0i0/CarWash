import {
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from "lucide-react";

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative w-full bg-zinc-950 pt-20 pb-8 font-sans overflow-hidden z-0">
      
      {/* Subtle Background Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#df4a32]/5 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Top CTA & Newsletter Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between border-b border-zinc-800 pb-16 mb-16 gap-10">
          <div className="max-w-xl flex flex-col select-none">
            <h2 className="text-white font-black italic text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.9]">
              Ready For The <br />
              <span className="text-[#df4a32]">Ultimate</span> Shine?
            </h2>
            <p className="mt-4 text-zinc-400 font-medium text-sm max-w-md">
              Join our newsletter for exclusive offers, car care tips, and priority booking updates.
            </p>
          </div>

          <div className="w-full lg:w-auto flex-1 max-w-md">
            <div className="relative flex items-center w-full">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm rounded-full py-4 pl-6 pr-32 outline-none focus:border-[#df4a32] transition-colors duration-300 placeholder:text-zinc-600"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#df4a32] text-white text-sm font-bold px-6 rounded-full hover:bg-[#c63f29] transition-all duration-300 flex items-center gap-2 group">
                Subscribe
                <ArrowRight size={16} strokeWidth={3} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & About (Spans 4 cols) */}
          <div className="lg:col-span-4 flex flex-col">
            <a href="#" className="text-white font-black text-3xl tracking-tighter uppercase flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-[#df4a32] rounded-sm rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              Breezy
            </a>
            <p className="text-zinc-400 text-sm font-medium leading-relaxed mb-8 pr-4">
              Experience the sleek and sophisticated essence of contemporary design with our meticulously crafted vehicle washing services.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-[#df4a32] hover:border-[#df4a32] hover:text-white transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (Spans 2 cols) */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-white font-extrabold uppercase tracking-wide mb-6">Company</h4>
            <ul className="flex flex-col gap-4">
              {['About Us', 'Our Services', 'Pricing Plans', 'Testimonials', 'Blog & News'].map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="text-zinc-400 text-sm font-medium hover:text-[#df4a32] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-0 h-[2px] bg-[#df4a32] transition-all duration-300 group-hover:w-3"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Spans 3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-white font-extrabold uppercase tracking-wide mb-6">Our Services</h4>
            <ul className="flex flex-col gap-4">
              {['Basic Hand Wash', 'Elite Foam Conditioning', 'Interior Deep Detailing', 'Express Hot Wax', 'Engine Bay Cleaning'].map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="text-zinc-400 text-sm font-medium hover:text-[#df4a32] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-0 h-[2px] bg-[#df4a32] transition-all duration-300 group-hover:w-3"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info (Spans 3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-white font-extrabold uppercase tracking-wide mb-6">Contact Us</h4>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex-shrink-0 flex items-center justify-center text-[#df4a32]">
                  <MapPin size={18} strokeWidth={2} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white text-sm font-bold mb-1">Location</span>
                  <span className="text-zinc-400 text-sm font-medium leading-relaxed">123 Sparkle Avenue,<br/>Auto District, NY 10001</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex-shrink-0 flex items-center justify-center text-[#df4a32]">
                  <Phone size={18} strokeWidth={2} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white text-sm font-bold mb-1">Call Us</span>
                  <a href="tel:+1234567890" className="text-zinc-400 text-sm font-medium hover:text-[#df4a32] transition-colors">+1 (234) 567-890</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex-shrink-0 flex items-center justify-center text-[#df4a32]">
                  <Mail size={18} strokeWidth={2} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white text-sm font-bold mb-1">Email Us</span>
                  <a href="mailto:hello@breezy.com" className="text-zinc-400 text-sm font-medium hover:text-[#df4a32] transition-colors">hello@breezy.com</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-zinc-800 pt-8 mt-8 text-xs font-medium text-zinc-500">
          <p>© {new Date().getFullYear()} Breezy Car Wash. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}