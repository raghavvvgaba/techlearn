import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu } from 'lucide-react';
import { useTheme } from './ThemeContext';

interface SectionContent {
  history: string;
  features: string[];
  setup: {
    instructions: string;
    codeExamples: string[];
    links: string[];
  };
}

interface Section {
  _id: string;
  title: string;
  order: number;
  content: SectionContent;
}

interface CourseContentProps {
  section?: Section;
  onMenuClick?: () => void;
  statusMessage?: string;
}

const CourseContent: React.FC<CourseContentProps> = ({ section, onMenuClick, statusMessage }) => {
  const { theme } = useTheme();
  const content = section?.content;

  const renderHighlightedCode = (code: string) => {
    const tokenRegex =
      /(?<comment>\/\/.*|\/\*[\s\S]*?\*\/)|(?<string>`[^`]*`|'[^'\\]*(?:\\.[^'\\]*)*'|"[^"\\]*(?:\\.[^"\\]*)*")|(?<keyword>\b(?:const|let|var|function|return|import|from|export|if|else|for|while|do|switch|case|break|continue|class|new|try|catch|finally|throw|await|async|yield|default|extends|super|this|typeof|instanceof)\b)|(?<number>\b\d+(?:\.\d+)?\b)/g;

    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    for (const match of code.matchAll(tokenRegex)) {
      const matchIndex = match.index ?? 0;
      if (matchIndex > lastIndex) {
        parts.push(code.slice(lastIndex, matchIndex));
      }

      const value = match[0];
      const groups = match.groups || {};
      let className = 'code-token';

      if (groups.comment) className += ' comment';
      else if (groups.string) className += ' string';
      else if (groups.keyword) className += ' keyword';
      else if (groups.number) className += ' number';

      parts.push(
        <span key={`${matchIndex}-${value}`} className={className}>
          {value}
        </span>
      );

      lastIndex = matchIndex + value.length;
    }

    if (lastIndex < code.length) {
      parts.push(code.slice(lastIndex));
    }

    return parts;
  };

  const headingText = statusMessage ?? section?.title;
  const hideContent = Boolean(statusMessage) || !section;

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
            {headingText || 'Content'}
          </h1>

          {!hideContent && section && (
            <div className="hidden lg:block">
              <span className="text-xs font-bold opacity-30 uppercase tracking-[0.3em]">Topic {section.order.toString().padStart(2, '0')}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 py-8 md:py-12 px-4 md:px-12 space-y-12 overflow-y-auto custom-scrollbar">
        <div key={section?._id || 'empty'}>
          {!hideContent && content?.history && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-primary/90">History</h2>
              <p className="text-lg leading-relaxed opacity-80">
                {content?.history}
              </p>
            </section>
          )}

          {!hideContent && content?.features && content.features.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-primary/90">Features</h2>
              <ul className="space-y-4 list-disc pl-6 text-lg opacity-80">
                {content.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </section>
          )}

          {!hideContent && content?.setup && (content.setup.instructions || content.setup.codeExamples?.length > 0 || content.setup.links?.length > 0) && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-primary/90">Setting Up</h2>

              {content.setup.instructions && (
                <p className="text-lg opacity-80 mb-4 whitespace-pre-line">
                  {content.setup.instructions}
                </p>
              )}

              {content.setup.codeExamples && content.setup.codeExamples.length > 0 && (
                <div className="space-y-4">
                  {content.setup.codeExamples.map((code, index) => (
                    <div
                      key={index}
                      className={`code-block ${theme === 'dark' ? 'code-block--dark' : 'code-block--light'} bg-muted/70 p-6 rounded-xl border border-border/50 overflow-x-auto`}
                    >
                      <pre className="m-0 text-sm leading-relaxed">
                        <code className="font-mono whitespace-pre">
                          {renderHighlightedCode(code)}
                        </code>
                      </pre>
                    </div>
                  ))}
                </div>
              )}

              {content.setup.links && content.setup.links.length > 0 && (
                <div className="mt-4 space-y-2">
                  {content.setup.links.map((link, index) => (
                    <p key={index} className="text-lg opacity-80">
                      <a href={link} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                        {link}
                      </a>
                    </p>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseContent;
