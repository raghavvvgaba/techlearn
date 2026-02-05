import React, { useState } from 'react';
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
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4 md:px-8 justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background font-bold italic">
            tls
          </div>
          <span className="font-bold text-lg hidden sm:block">techlearn</span>
        </div>

        {/* Desktop Navigation & Actions */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-2",
                  item === 'Learn' && "text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-primary"
                )}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 border-l pl-8">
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
      {isTabsOpen && (
        <div className="md:hidden border-b bg-background px-4 py-4 space-y-2 animate-in slide-in-from-top duration-200">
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
        </div>
      )}
    </header>
  );
};

export default Navbar;
