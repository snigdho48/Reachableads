import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import FloatingElement from "./FloatingElement";

const Innovation = () => {
  const features = [
    "Frequency Capping per hour (IP-based)",
    "Frequency Capping per hour (Device ID-based)",
    "Frequency Capping per 24 hours (Device ID-based)",
    "Max clicks per user id",
  ];
  return (
    <section id='innovation' className='py-20 bg-white dark:bg-gray-900 transition-colors duration-300'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Technology section */}
        <div className='mb-20'>
          <div className='flex flex-col lg:flex-row items-center gap-12'>
            {/* Images */}
            <ScrollReveal direction='left' delay={0.1} className='lg:w-1/2'>
              <div className='grid grid-cols-2 gap-4'>
                {[
                  "https://ext.same-assets.com/3287740233/1324033748.jpeg",
                  "https://ext.same-assets.com/3287740233/768455027.jpeg",
                  "https://ext.same-assets.com/3287740233/1324033748.jpeg",
                  "https://ext.same-assets.com/3287740233/1324033748.jpeg",
                ].map((src, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    className='relative overflow-hidden rounded-lg group'
                  >
                    <div className='absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                    <img
                      src={src}
                      alt='Technology'
                      className='w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-gray-700'
                    />
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Content */}
            <ScrollReveal direction='right' delay={0.3} className='lg:w-1/2'>
              <motion.p
                className='text-purple-600 dark:text-purple-400 font-medium mb-2'
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Our vision
              </motion.p>

              <motion.h2
                className='text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Here Technology Meets Innovation
              </motion.h2>

              <motion.p
                className='text-gray-600 dark:text-gray-400 leading-relaxed text-lg'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                Reachable is an advertising network offering display advertising
                solutions through its SSP and DSP. The SSP facilitates targeted
                ads on local publishers, while the DSP provides access to
                international publishers and apps. This enables businesses to
                reach Bangladeshi audiences as well as expand their brand
                presence globally and achieve marketing goals with creative
                support and operational assistance.
              </motion.p>
            </ScrollReveal>
          </div>
        </div>

        {/* Decorative wave */}
        <ScrollReveal direction='up' delay={0.2}>
          <div className='flex justify-center mb-20'>
            <FloatingElement duration={8} distance={5}>
              <img
                src='https://ext.same-assets.com/3287740233/4252861238.svg'
                alt='Decorative wave'
                className='w-32 h-8 opacity-70 dark:opacity-50'
              />
            </FloatingElement>
          </div>
        </ScrollReveal>

        {/* Ad Frequency Control section */}
        <div className='mb-20'>
          <div className='flex flex-col lg:flex-row items-center gap-12'>
            {/* Content */}
            <ScrollReveal direction='left' delay={0.1} className='lg:w-1/2'>
              <motion.p
                className='text-purple-600 dark:text-purple-400 font-medium mb-2'
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                WHAT WE DO
              </motion.p>

              <motion.h2
                className='text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-8'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Full Control of Ad Frequency
              </motion.h2>

              <div className='space-y-4'>
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className='flex items-center group'
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                    whileHover={{ x: 5 }}
                  >
                    <motion.div
                      className='w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mr-4'
                      whileHover={{ scale: 1.5 }}
                      transition={{ duration: 0.2 }}
                    />
                    <span className='text-gray-700 dark:text-gray-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300'>
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Image */}
            <ScrollReveal direction='right' delay={0.3} className='lg:w-1/2'>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className='relative overflow-hidden rounded-lg group'
              >
                <div className='absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                <img
                  src='https://ext.same-assets.com/3287740233/768455027.jpeg'
                  alt='Ad Frequency Control'
                  className='w-full h-64 object-cover rounded-lg border border-gray-200 dark:border-gray-700'
                />

                {/* Floating decoration */}
                <FloatingElement
                  duration={6}
                  distance={8}
                  className='absolute -top-3 -right-3'
                >
                  <div className='w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60' />
                </FloatingElement>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>

        {/* Categories section */}
        <div>
          <div className='flex flex-col lg:flex-row items-center gap-12'>
            {/* Image */}
            <ScrollReveal direction='left' delay={0.1} className='lg:w-1/2'>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className='relative overflow-hidden rounded-lg group'
              >
                <div className='absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                <img
                  src='https://ext.same-assets.com/3287740233/1324033748.jpeg'
                  alt='Categories'
                  className='w-full h-64 object-cover rounded-lg border border-gray-200 dark:border-gray-700'
                />

                {/* Floating decoration */}
                <FloatingElement
                  duration={5}
                  distance={10}
                  className='absolute -bottom-3 -left-3'
                >
                  <div className='w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-50' />
                </FloatingElement>
              </motion.div>
            </ScrollReveal>

            {/* Content */}
            <ScrollReveal direction='right' delay={0.3} className='lg:w-1/2'>
              <motion.p
                className='text-purple-600 dark:text-purple-400 font-medium mb-2'
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Our vision
              </motion.p>

              <motion.h2
                className='text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                23+ Pre-Defined Categories
              </motion.h2>

              <motion.p
                className='text-gray-600 dark:text-gray-400 leading-relaxed text-lg'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                Create more relevancy with served placements based on the
                categories. Specify the placements by including & excluding 23+
                categories with related sub categories.
              </motion.p>
            </ScrollReveal>
          </div>
        </div>

        {/* Decorative element */}
        <ScrollReveal direction='up' delay={0.8}>
          <div className='flex justify-center mt-20'>
            <FloatingElement duration={7} distance={12}>
              <img
                src='https://ext.same-assets.com/3287740233/3301625649.svg'
                alt='Decorative'
                className='w-16 h-16 opacity-60 dark:opacity-40'
              />
            </FloatingElement>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Innovation;
