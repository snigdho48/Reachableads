import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const WhyChooseUs = () => {
  const features = [
    {
      step: "Step 1",
      title: "Improve Clickthrough Rates",
      description:
        "Our visual ad manager allows point-and-click creation of new ad units and layouts, while our machine learning based layout optimizer drives ad revenue growth using automated A/B testing.",
    },
    {
      step: "Step 2",
      title: "Self-Serve Platform",
      description:
        "Adsterra provides an easy-to-use experience for those who prefer to work without a manager. We completely automated every process so that you have the opportunity to understand everything intuitively.",
    },
    {
      step: "Step 3",
      title: "Highly-viewable Formats",
      description:
        "In addition to standard IAB units, we offer sticky ads, docked ads, in-image ads, and native ads. We fill these ads with premium demand via our partner ad exchanges to maximize revenue.",
    },
    {
      step: "Step 1",
      title: "Multiple Ad Formats",
      description:
        "Make more money with our vast variety of web and mobile ad formats: Popunder, Native Banners, Banners, Social Bar, Direct Link and VAST video.",
    },
    {
      step: "Step 2",
      title: "Drive Bid Competition",
      description:
        "Ad mediation helps optimize ad revenue between closed networks. Our bid comparison engine uses 15+ parameters to decide which network wins the impression, without knowing their bids.",
    },
    {
      step: "Step 3",
      title: "Blazing Fast Ad Delivery",
      description:
        "Our JS-based integration takes 15 minutes to setup. We've made many code customizations to minimize page latency, including modular code generation, lazy loading, and CDN-based delivery.",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };
  return (
    <section id='why-choose-us' className='py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section header */}
        <ScrollReveal direction='up' delay={0.1}>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4'>
              Why Choose us
            </h2>
          </div>
        </ScrollReveal>

        {/* Features grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {features.map((feature, index) => (
            <motion.div
              key={`feature-${index}-${feature.title.replace(/\s+/g, "-").toLowerCase()}`}
              custom={index}
              initial='hidden'
              whileInView='visible'
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className='group'
            >
              <div className='bg-white dark:bg-gray-900 rounded-lg p-8 shadow-sm hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-500 border border-gray-100 dark:border-gray-700 relative overflow-hidden'>
                {/* Background gradient overlay on hover */}
                <div className='absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />

                <div className='relative z-10'>
                  <div className='mb-4'>
                    <motion.span
                      className='inline-block bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 text-sm font-medium px-3 py-1 rounded-full mb-2'
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      {feature.step}
                    </motion.span>

                    <motion.div
                      className='w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg'
                      whileHover={{
                        scale: 1.1,
                        rotate: 360,
                      }}
                      transition={{
                        duration: 0.3,
                        rotate: { duration: 0.6 },
                      }}
                    >
                      {index + 1}
                    </motion.div>
                  </div>

                  <motion.h3
                    className='text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300'
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    {feature.title}
                  </motion.h3>

                  <motion.p
                    className='text-gray-600 dark:text-gray-400 leading-relaxed'
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {feature.description}
                  </motion.p>
                </div>

                {/* Decorative element */}
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 10 + index * 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className='absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full opacity-50'
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Background decorative elements */}
        <div className='relative mt-16 overflow-hidden'>
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className='absolute top-4 left-1/4 w-3 h-3 bg-purple-300 dark:bg-purple-600 rounded-full opacity-30'
          />
          <motion.div
            animate={{
              x: [100, 0, 100],
              y: [50, 0, 50],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className='absolute bottom-4 right-1/4 w-4 h-4 bg-pink-300 dark:bg-pink-600 rounded-full opacity-40'
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
