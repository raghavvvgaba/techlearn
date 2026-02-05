import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] text-white py-16 px-4 md:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-12 mb-20">
        <div>
          <h3 className="font-bold mb-6 text-sm uppercase tracking-widest opacity-80">Connect</h3>
          <ul className="space-y-4 text-sm opacity-60">
            <li><a href="#" className="hover:opacity-100 transition-opacity">YouTube</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">WhatsApp</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-6 text-sm uppercase tracking-widest opacity-80">Explore</h3>
          <ul className="space-y-4 text-sm opacity-60">
            <li><a href="#" className="hover:opacity-100 transition-opacity">Free Courses</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Careers</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">About Us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-6 text-sm uppercase tracking-widest opacity-80">Company</h3>
          <ul className="space-y-4 text-sm opacity-60">
            <li><a href="#" className="hover:opacity-100 transition-opacity">Terms and Conditions</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto relative h-32 md:h-48 flex items-end overflow-hidden">
         <h2 className="text-[12vw] md:text-[8vw] font-black leading-none select-none pointer-events-none opacity-20 -mb-4 whitespace-nowrap">
            techlearn<span className="font-light italic font-serif">Solutions</span>
         </h2>
      </div>
    </footer>
  );
};

export default Footer;
