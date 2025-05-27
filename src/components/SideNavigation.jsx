import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Settings, 
  Star, 
  Users, 
  Lightbulb, 
  Award, 
  Mail,
  Menu,
  X,
  ChevronUp
} from "lucide-react";

const SideNavigation = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Navigation sections with icons and labels
  const navigationSections = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'services', label: 'Services', icon: Settings },
    { id: 'features', label: 'Features', icon: Star },
    { id: 'why-choose-us', label: 'Why Choose Us', icon: Users },
    { id: 'innovation', label: 'Innovation', icon: Lightbulb },
    { id: 'trusted-brands', label: 'Trusted Brands', icon: Award },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  // Smooth scroll function
  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  // Handle navigation clicks
  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    smoothScrollTo(sectionId);
    setIsExpanded(false); // Collapse after navigation
  };

  // Show/hide based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 300); // Show after scrolling 300px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section based on scroll position
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3, // Section needs to be 30% visible
        rootMargin: '-100px 0px -100px 0px', // Account for header
      }
    );

    // Observe all sections
    navigationSections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Mobile: Simple floating action button */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={scrollToTop}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Desktop: Full navigation menu */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40">
        {/* Toggle button */}
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mb-2"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          aria-label="Toggle navigation menu"
        >
          <AnimatePresence mode="wait">
            {isExpanded ? (
              <motion.div
                key="close"
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -180, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="w-6 h-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Navigation menu */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-2 min-w-[200px]"
            >
              <div className="space-y-1">
                {navigationSections.map(({ id, label, icon: Icon }, index) => (
                  <motion.button
                    key={id}
                    onClick={() => handleNavClick(id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeSection === id
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                    {activeSection === id && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="w-2 h-2 bg-white rounded-full ml-auto"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Scroll progress indicator */}
              <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 mb-2">
                  <span>Progress</span>
                  <span>{Math.round(((navigationSections.findIndex(s => s.id === activeSection) + 1) / navigationSections.length) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1">
                  <motion.div
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-1 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ 
                      width: `${((navigationSections.findIndex(s => s.id === activeSection) + 1) / navigationSections.length) * 100}%` 
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Scroll to top button */}
              <motion.button
                onClick={() => {
                  scrollToTop();
                  setIsExpanded(false);
                }}
                className="w-full mt-2 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ChevronUp className="w-4 h-4" />
                <span>Back to Top</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Simple dots navigation (when collapsed) */}
        {!isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-2"
          >
            <div className="flex flex-col space-y-2">
              {navigationSections.map(({ id, label }) => (
                <motion.button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    activeSection === id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 scale-125'
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  title={label}
                  aria-label={`Navigate to ${label}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default SideNavigation;
