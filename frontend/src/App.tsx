import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ThemeProvider } from './components/ThemeContext'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import CourseContent from './components/CourseContent'
import Footer from './components/Footer'
import { getCourses, type Section } from './services/api'

function Dashboard() {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    const fetchSections = async () => {
      try {
        setLoading(true);
        const courses = await getCourses();

        if (courses.length > 0 && courses[0].sections) {
          const sortedSections = courses[0].sections.sort((a, b) => a.order - b.order);
          setSections(sortedSections);
          if (!activeSectionId && sortedSections.length > 0) {
            setActiveSectionId(sortedSections[0]._id);
          }
        }
      } catch (err) {
        setError('Failed to load course content. Please make sure the backend server is running.');
        console.error('Error fetching sections:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, []);

  const activeSection = sections.find(s => s._id === activeSectionId) || sections[0];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Loading course content...</p>
        </motion.div>
      </div>
    );
  }

  const statusMessage = error ?? (!activeSection ? 'No course content available.' : undefined);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col h-screen overflow-hidden"
    >
      <Navbar
        onMenuClick={() => setIsSidebarOpen(true)}
        activeTopic={activeSection?.title}
      />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          sections={sections}
          activeSection={activeSectionId}
          setActiveSection={setActiveSectionId}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          isMobile={isMobile}
        />

        <main className="flex-1 overflow-y-auto custom-scrollbar bg-background">
          <div className="flex flex-col min-h-full">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="flex-1 bg-card/30 m-4 md:m-8 rounded-3xl border border-border/50 overflow-hidden"
            >
               <CourseContent
                section={activeSection}
                onMenuClick={() => setIsSidebarOpen(true)}
                statusMessage={statusMessage}
               />
            </motion.div>
            <Footer />
          </div>
        </main>
      </div>
    </motion.div>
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
