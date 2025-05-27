import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import FloatingElement from "./FloatingElement";
import LazyImage from "./LazyImage";

const Hero = () => {
  const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.5 + i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const tags = [
    "Local SSP",
    "DSP",
    "CTR",
    "CPM",
    "ROI",
    "Html5",
    "Programmatic",
    "Targeting",
    "Advertising",
    "API",
    "Publisher",
    "AI",
    "Big Data",
    "Static",
  ];
  return (
    <section
      id='home'
      className='relative bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-800 min-h-screen flex items-center overflow-hidden transition-colors duration-300'
      role="banner"
      aria-labelledby="hero-heading"
    >      {/* Background decorative elements with floating animations */}
      <div className='absolute inset-0' aria-hidden="true">
        <FloatingElement
          duration={8}
          delay={0}
          distance={15}
          className='absolute top-20 left-10'
        >
          <LazyImage
            src='https://ext.same-assets.com/3287740233/3835265206.svg'
            alt=''
            className='w-8 h-8 opacity-60 dark:opacity-40'
            loading="lazy"
          />
        </FloatingElement>

        <FloatingElement
          duration={6}
          delay={1}
          distance={12}
          className='absolute top-40 right-20'
        >
          <LazyImage
            src='https://ext.same-assets.com/3287740233/1514894093.svg'
            alt=''
            className='w-6 h-6 opacity-60 dark:opacity-40'
            loading="lazy"
          />
        </FloatingElement>

        <FloatingElement
          duration={10}
          delay={2}
          distance={18}
          className='absolute bottom-40 left-20'        >
          <LazyImage
            src='https://ext.same-assets.com/3287740233/3355317866.svg'
            alt=''
            className='w-10 h-10 opacity-60 dark:opacity-40'
            loading="lazy"
          />
        </FloatingElement>

        <FloatingElement
          duration={7}
          delay={0.5}
          distance={14}
          className='absolute bottom-20 right-10'
        >
          <img
            src='https://ext.same-assets.com/3287740233/1909782157.svg'
            alt=''
            className='w-8 h-8 opacity-60 dark:opacity-40'
          />
        </FloatingElement>

        {/* Additional floating elements for more dynamic feel */}
        <FloatingElement
          duration={9}
          delay={3}
          distance={10}
          className='absolute top-1/3 left-1/4'
        >
          <div className='w-3 h-3 bg-purple-300 dark:bg-purple-600 rounded-full opacity-40' />
        </FloatingElement>

        <FloatingElement
          duration={11}
          delay={4}
          distance={16}
          className='absolute bottom-1/3 right-1/4'
        >
          <div className='w-4 h-4 bg-pink-300 dark:bg-pink-600 rounded-full opacity-30' />
        </FloatingElement>
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='text-center'>
          {/* Floating tags with stagger animation */}
          <ScrollReveal direction='up' delay={0.2}>
            <div className='mb-8 flex flex-wrap justify-center gap-3 text-sm'>
              {tags.map((tag, index) => (
                <motion.span
                  key={tag}
                  custom={index}
                  initial='hidden'
                  animate='visible'
                  variants={tagVariants}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(147, 51, 234, 0.1)",
                    transition: { duration: 0.2 },
                  }}
                  className='bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-3 py-1 rounded-full text-gray-600 dark:text-gray-300 shadow-sm cursor-pointer'
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </ScrollReveal>          {/* Main headline with enhanced animation */}
          <ScrollReveal direction='up' delay={0.4}>
            <motion.h1
              id="hero-heading"
              className='text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight'
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <span className='text-gray-800 dark:text-gray-100'>
                Unlock your{" "}
              </span>
              <motion.span
                className='text-gray-800 dark:text-gray-100'
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                BRAND's
              </motion.span>
              <span className='text-gray-800 dark:text-gray-100'>true</span>
              <br />
              <span className='text-gray-800 dark:text-gray-100'>
                potential with{" "}
              </span>
              <motion.span
                className='bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent'
                whileHover={{
                  scale: 1.05,
                  filter: "hue-rotate(45deg)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Reachable
              </motion.span>
            </motion.h1>
          </ScrollReveal>

          {/* Decorative zigzag with animation */}
          <ScrollReveal direction='up' delay={0.6}>
            <div className='flex justify-center mb-12'>
              <motion.img
                src='https://ext.same-assets.com/3287740233/1367661487.svg'
                alt=''
                className='w-20 h-6'
                animate={{
                  scaleX: [1, 1.1, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </ScrollReveal>

          {/* Navigation dots with hover effects */}
          <ScrollReveal direction='up' delay={0.8}>
            <div className='flex justify-center space-x-6 text-sm text-gray-600 dark:text-gray-400'>
              {["Home", "Services", "Works", "Testimonials"].map(
                (item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className='hover:text-purple-600 dark:hover:text-purple-400 transition-colors relative'
                    whileHover={{ scale: 1.1 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                  >
                    {item}
                    <motion.div
                      className='absolute -bottom-1 left-0 w-full h-0.5 bg-purple-600 dark:bg-purple-400'
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                )
              )}
            </div>
          </ScrollReveal>

          {/* Scroll indicator */}
          <ScrollReveal direction='up' delay={1}>
            <motion.div
              className='absolute bottom-8 left-1/2 transform -translate-x-1/2'
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className='w-6 h-10 border-2 border-gray-400 dark:border-gray-500 rounded-full flex justify-center'>
                <motion.div
                  className='w-1 h-3 bg-gray-400 dark:bg-gray-500 rounded-full mt-2'
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
