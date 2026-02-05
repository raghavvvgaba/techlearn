import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface Section {
  _id: string;
  title: string;
  order: number;
}

interface SidebarProps {
  sections: Section[];
  activeSection: string | null;
  setActiveSection: (id: string | null) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  isMobile: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  sections,
  activeSection,
  setActiveSection,
  isOpen,
  setIsOpen,
  isMobile
}) => {
  const toggleSidebar = () => setIsOpen(!isOpen);

  if (isMobile) {
    return (
      <>
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop for mobile */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
                onClick={() => setIsOpen(false)}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 z-50 w-72 bg-sidebar border-r lg:hidden flex flex-col"
              >
                <div className="flex items-center justify-between p-4 border-b">
                  <h2 className="text-xl font-bold">Course Topics</h2>
                  <button onClick={() => setIsOpen(false)} className="p-2">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
                  {sections.map((section, index) => (
                    <motion.button
                      key={section._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => {
                        setActiveSection(section._id);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "w-full text-left p-4 rounded-xl border transition-all",
                        activeSection === section._id
                          ? "border-primary bg-primary/10 text-primary shadow-[0_0_20px_rgba(37,99,235,0.15)]"
                          : "border-border/40 hover:bg-muted"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-bold opacity-60 text-sm">{section.order}</span>
                        <span className="font-semibold">{section.title}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 320 : 96 }}
      transition={{ type: 'spring', damping: 20, stiffness: 150 }}
      className="hidden lg:flex flex-col border-r bg-sidebar sticky top-0 h-screen overflow-hidden"
    >
      <div className="flex items-center justify-between p-6 min-h-[80px] border-b border-border/10">
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.h2 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-2xl font-black whitespace-nowrap"
            >
              Course Topics
            </motion.h2>
          )}
        </AnimatePresence>
        <button 
          onClick={toggleSidebar} 
          className={cn("p-2 hover:bg-muted rounded-lg transition-all", !isOpen && "mx-auto")}
        >
          {isOpen ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 pb-12 space-y-4 max-h-[calc(100vh-80px)]">
        {sections.map((section) => (
          <motion.button
            layout
            key={section._id}
            onClick={() => setActiveSection(section._id)}
            className={cn(
              "w-full text-left p-3 rounded-xl border transition-all flex items-center gap-4 group relative",
              activeSection === section._id
                ? "border-primary/50 bg-primary/10 text-primary shadow-[0_0_20px_rgba(37,99,235,0.1)]"
                : "border-transparent hover:bg-muted text-foreground/70"
            )}
          >
            <motion.div 
              layout
              className={cn(
                "flex items-center justify-center min-w-[32px] h-8 rounded-lg border font-bold text-xs transition-colors",
                activeSection === section._id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background"
              )}
            >
              {section.order}
            </motion.div>
            <AnimatePresence mode="wait">
              {isOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-medium truncate"
                >
                  {section.title}
                </motion.span>
              )}
            </AnimatePresence>
            {!isOpen && (
              <div className="absolute left-full ml-4 px-3 py-2 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl font-bold">
                 {section.title}
              </div>
            )}
          </motion.button>
        ))}
        {/* Spacer to ensure last item has breathing room */}
        <div className="h-8" />
      </div>
    </motion.aside>
  );
};

export default Sidebar;
