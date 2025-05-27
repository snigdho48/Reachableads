import React, { useState } from "react";
import { ChevronDown, Menu, X, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  // Smooth scroll function
  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      // Close mobile menu if open
      setIsMenuOpen(false);
    }
  };

  // Handle navigation clicks
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    smoothScrollTo(targetId);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className='bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 backdrop-blur-sm bg-white/90 dark:bg-gray-900/90'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <motion.div
            className='flex-shrink-0'
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}          >            <button onClick={(e) => {
              e.preventDefault();
              smoothScrollTo('home');
            }} className='flex items-center'>
              <img
                src='https://ext.same-assets.com/3287740233/3861808789.png'
                alt='Reachable'
                className='h-8 w-auto dark:invert'
              />
            </button>
          </motion.div>          {/* Desktop Navigation */}
          <nav className='hidden md:flex items-center space-x-8'>
            <button
              onClick={(e) => handleNavClick(e, 'home')}
              className='text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors cursor-pointer'
            >
              Home
            </button>

            <div className='relative group'>
              <button 
                onClick={(e) => handleNavClick(e, 'services')}
                className='flex items-center text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors cursor-pointer'
              >
                Services
                <ChevronDown className='ml-1 h-4 w-4' />
              </button>
              <div className='absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border dark:border-gray-700'>
                <div className='py-2'>
                  <button
                    onClick={(e) => handleNavClick(e, 'services')}
                    className='block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  >
                    Reachable SSP
                  </button>
                  <button
                    onClick={(e) => handleNavClick(e, 'services')}
                    className='block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  >
                    Reachable DSP
                  </button>
                  <button
                    onClick={(e) => handleNavClick(e, 'services')}
                    className='block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  >
                    Reachable Banners
                  </button>
                </div>
              </div>
            </div>            <button
              onClick={(e) => handleNavClick(e, 'features')}
              className='text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors cursor-pointer'
            >
              Features
            </button>

            <button
              onClick={(e) => handleNavClick(e, 'why-choose-us')}
              className='text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors cursor-pointer'
            >
              Why Choose Us
            </button>

            <div className='relative group'>
              <button className='flex items-center text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors'>
                Case Studies
                <ChevronDown className='ml-1 h-4 w-4' />
              </button>
              <div className='absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border dark:border-gray-700'>
                <div className='py-2'>
                  <a
                    href='#'
                    className='block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  >
                    Coming soon
                  </a>
                </div>
              </div>
            </div>            <button
              onClick={(e) => handleNavClick(e, 'contact')}
              className='text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors cursor-pointer'
            >
              Contact
              <span className='ml-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 text-xs px-2 py-1 rounded'>
                NEW
              </span>
            </button>

            <div className='relative group'>
              <button className='flex items-center text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors'>
                Tools
                <ChevronDown className='ml-1 h-4 w-4' />
              </button>
              <div className='absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border dark:border-gray-700'>
                <div className='py-2'>
                  <a
                    href='#'
                    className='block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  >
                    CTR Calculator
                  </a>
                  <a
                    href='#'
                    className='block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  >
                    CPC Calculator
                  </a>
                  <a
                    href='#'
                    className='block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  >
                    CPM Calculator
                  </a>
                </div>
              </div>
            </div>

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className='p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors'
              aria-label='Toggle Dark Mode'
            >
              {isDark ? (
                <Sun className='h-5 w-5' />
              ) : (
                <Moon className='h-5 w-5' />
              )}
            </motion.button>
          </nav>

          {/* Mobile menu button and theme toggle */}
          <div className='md:hidden flex items-center space-x-2'>
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className='p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              aria-label='Toggle Dark Mode'
            >
              {isDark ? (
                <Sun className='h-5 w-5' />
              ) : (
                <Moon className='h-5 w-5' />
              )}
            </motion.button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className='text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
              aria-label='Toggle Menu'
            >
              {isMenuOpen ? (
                <X className='h-6 w-6' />
              ) : (
                <Menu className='h-6 w-6' />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className='md:hidden overflow-hidden border-t border-gray-100 dark:border-gray-800'        >
          <div className='px-2 pt-2 pb-3 space-y-1'>
            <button
              onClick={(e) => handleNavClick(e, 'home')}
              className='block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
            >
              Home
            </button>
            <button
              onClick={(e) => handleNavClick(e, 'services')}
              className='block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
            >
              Services
            </button>
            <button
              onClick={(e) => handleNavClick(e, 'features')}
              className='block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
            >
              Features
            </button>
            <button
              onClick={(e) => handleNavClick(e, 'why-choose-us')}
              className='block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
            >
              Why Choose Us
            </button>
            <button
              onClick={(e) => handleNavClick(e, 'innovation')}
              className='block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
            >
              Innovation
            </button>
            <button
              onClick={(e) => handleNavClick(e, 'trusted-brands')}
              className='block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
            >
              Trusted Brands
            </button>
            <button
              onClick={(e) => handleNavClick(e, 'contact')}
              className='block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
            >
              Contact
            </button>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
