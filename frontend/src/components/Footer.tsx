import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeContext';

const Footer: React.FC = () => {
  const { theme } = useTheme();

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-background text-foreground py-16 px-4 md:px-8 border-t border-border/50"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-12 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="font-bold mb-6 text-sm uppercase tracking-widest opacity-80">Connect</h3>
          <ul className="space-y-4 text-sm opacity-60">
            <li><a href="#" className="hover:opacity-100 transition-opacity">YouTube</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">WhatsApp</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Instagram</a></li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-bold mb-6 text-sm uppercase tracking-widest opacity-80">Explore</h3>
          <ul className="space-y-4 text-sm opacity-60">
            <li><a href="#" className="hover:opacity-100 transition-opacity">Free Courses</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Careers</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">About Us</a></li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-bold mb-6 text-sm uppercase tracking-widest opacity-80">Company</h3>
          <ul className="space-y-4 text-sm opacity-60">
            <li><a href="#" className="hover:opacity-100 transition-opacity">Terms and Conditions</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Contact</a></li>
          </ul>
        </motion.div>
      </div>
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-7xl mx-auto relative h-32 md:h-48 flex items-end overflow-hidden"
      >
         <motion.h2 
            variants={{
              hidden: { y: "100%" },
              visible: { y: 0 }
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[12vw] md:text-[8vw] font-black leading-none select-none pointer-events-none text-foreground mb-0 whitespace-nowrap z-0"
         >
            techlearn<span className="font-light italic font-serif">Solutions</span>
         </motion.h2>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
