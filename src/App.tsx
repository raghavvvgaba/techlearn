import { useState, useEffect } from 'react'
import { ThemeProvider } from './components/ThemeContext'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import CourseContent from './components/CourseContent'
import Footer from './components/Footer'

const SECTIONS = [
  { id: 1, title: 'Introduction To Python' },
  { id: 2, title: 'General Functions' },
  { id: 3, title: 'Operators' },
  { id: 4, title: 'Control Statements' },
  { id: 5, title: 'Data Types and Methods' },
  { id: 6, title: 'Types of Loops' },
  { id: 7, title: 'Functions' },
  { id: 8, title: 'Class and Constructor' },
  { id: 9, title: "OOP's - Inheritance" },
  { id: 10, title: "OOP's - Polymorphism" },
  { id: 11, title: "OOP's - Encapsulation" },
]

function Dashboard() {
  const [activeSectionId, setActiveSectionId] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const activeSection = SECTIONS.find(s => s.id === activeSectionId) || SECTIONS[0];

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar 
        onMenuClick={() => setIsSidebarOpen(true)} 
        activeTopic={activeSection.title}
      />
      
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          sections={SECTIONS}
          activeSection={activeSectionId}
          setActiveSection={setActiveSectionId}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          isMobile={isMobile}
        />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-background">
          <div className="flex flex-col min-h-full">
            <div className="flex-1 bg-card/30 m-4 md:m-8 rounded-3xl border border-border/50 overflow-hidden">
               <CourseContent 
                section={activeSection} 
                onMenuClick={() => setIsSidebarOpen(true)}
               />
            </div>
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}

export default App