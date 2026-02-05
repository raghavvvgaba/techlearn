import React from 'react';

import { Menu } from 'lucide-react';

interface Section {
  id: number;
  title: string;
}

interface CourseContentProps {
  section: Section;
  onMenuClick?: () => void;
}

const CourseContent: React.FC<CourseContentProps> = ({ section, onMenuClick }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md px-4 md:px-12 py-6 md:py-10 border-b border-border/50">
        {/* Mobile sidebar toggle positioned above heading */}
        <div className="lg:hidden mb-4">
          <button 
            onClick={onMenuClick}
            className="p-2 bg-primary/10 text-primary rounded-lg border border-primary/20 hover:bg-primary/20 transition-colors flex items-center gap-2"
          >
            <Menu className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Topics</span>
          </button>
        </div>
        
        <div className="flex items-center justify-between">
          <h1 className="text-3xl md:text-6xl font-black text-primary">
            {section.title}
          </h1>
          
          <div className="hidden lg:block">
            <span className="text-xs font-bold opacity-30 uppercase tracking-[0.3em]">Topic {section.id.toString().padStart(2, '0')}</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 py-8 md:py-12 px-4 md:px-12 space-y-12 overflow-y-auto custom-scrollbar">
        <section>
          <h2 className="text-2xl font-bold mb-6 text-primary/90">History</h2>
          <p className="text-lg leading-relaxed opacity-80">
            Python is a high-level, interpreted, interactive, and object-oriented scripting language. 
            It was developed by Guido van Rossum in the late 1980s and early 1990s at the National 
            Research Institute for Mathematics and Computer Science in the Netherlands. 
            Python is derived from several languages like C, C++, SmallTalk, Algol-68, and other 
            scripting languages. It is general-purpose, versatile, concise, easy to read, and 
            can be used in web development, software development, and scientific applications.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 text-primary/90">Features</h2>
          <ul className="space-y-4 list-disc pl-6 text-lg opacity-80">
            <li>Easy to read, learn, and maintain.</li>
            <li>Comes with a standard library that is portable and cross-platform compatible.</li>
            <li>Strong support for modules and packages.</li>
            <li>Provides extensive support for major databases like MySQL and Oracle.</li>
            <li>Suitable for developing Windows-based applications.</li>
            <li>Supports functional, structured, and object-oriented programming paradigms.</li>
            <li>Offers automatic garbage collection.</li>
            <li>Supports dynamic type checking and conversion.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 text-primary/90">Setting Up Python</h2>
          <p className="text-lg opacity-80 mb-4">
            1. Download the latest version of Python from: 
            <a href="https://www.python.org/downloads/" className="text-primary hover:underline ml-2">
              https://www.python.org/downloads/
            </a>
          </p>
          <div className="bg-muted p-6 rounded-xl border border-border/50 font-mono text-sm overflow-x-auto">
            <code>
              # Check if python is installed<br />
              python --version<br /><br />
              # Or on some systems<br />
              python3 --version
            </code>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CourseContent;
