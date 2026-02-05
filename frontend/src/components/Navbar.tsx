import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeContext';
import { Sun, Moon, Settings, MoreVertical, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  // Props kept for future extension but currently unused in view
  onMenuClick?: () => void;
  activeTopic?: string;
}

const Navbar: React.FC<NavbarProps> = () => {
  const { theme, toggleTheme } = useTheme();
  const [isTabsOpen, setIsTabsOpen] = useState(false);

  const navItems = ['Learn', 'Build', 'Dashboard', 'Log In'];

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="flex h-16 items-center px-4 md:px-8 justify-between">
        <div className="flex items-center gap-2">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background font-bold italic"
          >
            tls
          </motion.div>
          <span className="font-bold text-lg hidden sm:block">techlearn</span>
        </div>

        {/* Desktop Navigation & Actions */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-2",
                  item === 'Learn' && "text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-primary"
                )}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center gap-2 border-l pl-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Mobile Actions Only */}
        <div className="flex md:hidden items-center gap-1">
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => setIsTabsOpen(!isTabsOpen)}
            className="p-2 hover:bg-muted rounded-lg ml-1"
            aria-label="Toggle menu"
          >
            {isTabsOpen ? <X className="w-5 h-5" /> : <MoreVertical className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Tabs Menu */}
      <AnimatePresence>
        {isTabsOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b bg-background px-4 py-4 space-y-2 overflow-hidden"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="block px-4 py-3 rounded-lg hover:bg-muted text-sm font-medium"
                onClick={() => setIsTabsOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
