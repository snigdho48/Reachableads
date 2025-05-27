import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const KeyFeatures = () => {
  return (
    <section
      id='features'
      className='py-20 bg-white dark:bg-gray-900 transition-colors duration-300'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section header */}
        <ScrollReveal direction='up' delay={0.1}>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6'>
              Key Features
            </h2>
            <p className='text-gray-600 dark:text-gray-400 max-w-4xl mx-auto text-lg leading-relaxed'>
              As ad network service provider our services that connects
              advertisers who want to display their ads online with publishers
              who have websites or apps that can host those ads.
            </p>
          </div>
        </ScrollReveal>

        {/* Feature highlight */}
        <div className='flex flex-col lg:flex-row items-center gap-12'>
          {/* Icon and content */}
          <ScrollReveal direction='left' delay={0.2} className='lg:w-1/2'>
            <div className='mb-8'>
              <motion.img
                src='https://ext.same-assets.com/3287740233/2838098675.svg'
                alt='Brand Safety Icon'
                className='w-16 h-16 mb-6'
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <motion.h3
              className='text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4'
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Brand Safety
            </motion.h3>

            <motion.p
              className='text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8'
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              platform includes robust brand safety measures to ensure ads are
              delivered in a safe environment.
            </motion.p>

            <div className='flex space-x-4'>
              <motion.a
                href='/brand-safety'
                className='text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium inline-flex items-center group relative'
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                Learn more
                <motion.svg
                  className='ml-2 w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </motion.svg>
                {/* Underline animation */}
                <motion.div
                  className='absolute bottom-0 left-0 w-full h-0.5 bg-purple-600 dark:bg-purple-400'
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ originX: 0 }}
                />
              </motion.a>
            </div>
          </ScrollReveal>

          {/* Feature image */}
          <ScrollReveal direction='right' delay={0.3} className='lg:w-1/2'>
            <div className='relative'>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className='relative overflow-hidden rounded-lg'
              >
                <div className='absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-pink-600/10 opacity-0 hover:opacity-100 transition-opacity duration-300' />
                <img
                  src='https://ext.same-assets.com/3287740233/1485657563.png'
                  alt='Brand Safety Dashboard'
                  className='w-full h-auto rounded-lg shadow-lg border border-gray-200 dark:border-gray-700'
                />
              </motion.div>

              {/* Floating decoration */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className='absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60'
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
