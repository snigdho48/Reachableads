import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./contexts/ThemeContext";
import SEO from "./components/SEO";
import Analytics from "./components/Analytics";
import LoadingSpinner from "./components/LoadingSpinner";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import KeyFeatures from "./components/KeyFeatures";
import WhyChooseUs from "./components/WhyChooseUs";
import Innovation from "./components/Innovation";
import TrustedBrands from "./components/TrustedBrands";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SideNavigation from "./components/SideNavigation";
import "./utils/performanceMonitor";
import "./utils/seoValidator";

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Reachable Ads",
    "url": "https://reachableads.com",
    "logo": "https://ext.same-assets.com/3287740233/3861808789.png",
    "description": "Premier programmatic advertising platform offering DSP and SSP solutions for maximum ad revenue optimization",
    "foundingDate": "2020",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-REACH-ADS",
      "contactType": "customer service",
      "email": "info@reachableads.com"
    },
    "sameAs": [
      "https://twitter.com/reachableads",
      "https://linkedin.com/company/reachableads"
    ],
    "service": [
      {
        "@type": "Service",
        "name": "Demand Side Platform (DSP)",
        "description": "Programmatic advertising platform for advertisers to buy digital ad inventory"
      },
      {
        "@type": "Service", 
        "name": "Supply Side Platform (SSP)",
        "description": "Platform for publishers to sell their ad inventory programmatically"
      },
      {
        "@type": "Service",
        "name": "Rich Media Design",
        "description": "HTML5 banner creation and interactive ad design services"
      }
    ]
  };

  return (
    <AnimatePresence mode='wait'>
      {isLoading ? (
        <LoadingSpinner key='loading' />
      ) : (
        <>
          <SEO structuredData={structuredData} />
          <Analytics trackingId={process.env.REACT_APP_GA_TRACKING_ID || "G-XXXXXXXXXX"} />
          <motion.div
            key='main-content'
            initial='initial'
            animate='animate'
            exit='exit'
            variants={pageVariants}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className='min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300'
          >
            <Header />
            <main>
              <Hero />
              <Products />
              <KeyFeatures />
              <WhyChooseUs />
              <Innovation />
              <TrustedBrands />
              <Contact />
            </main>
            <Footer />
            <SideNavigation />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
