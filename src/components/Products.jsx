import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const Products = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  const products = [
    {
      title: "Reachable DSP",
      image: "https://ext.same-assets.com/3287740233/1290163234.png",
      description:
        "Reachable demand-side platform (DSP) is a software that allows advertisers to buy and manage digital ads from multiple sources, such as websites, apps, games, podcasts, and streaming platforms. DSPs use programmatic advertising,",
    },
    {
      title: "Reachable SSP",
      image: "https://ext.same-assets.com/3287740233/213143691.png",
      description:
        "Reachable supply-side platform service is a software that helps publishers sell their online ad spaces to advertisers in an automated and efficient way. By using a supply-side platform, publishers can connect their websites and apps to multiple sources of demand, such as ad exchanges, networks, and demand-side platforms.",
    },
    {
      title: "Rich Media Design",
      image: "https://ext.same-assets.com/3287740233/2627736285.png",
      description:
        "Reachable Banners is a service that offers to create and design animated and interactive banners for online advertising using HTML5 technology. HTML5 banners are banners that use HTML, CSS, and JavaScript to create rich media ads that can run on any device and platform.",
    },
  ];

  return (
    <section
      id='services'
      className='py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section header */}
        <ScrollReveal direction='up' delay={0.1}>
          <div className='text-center mb-16'>
            <motion.div
              className='flex justify-center mb-4'
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src='https://ext.same-assets.com/3287740233/871680652.svg'
                alt=''
                className='w-8 h-8'
              />
            </motion.div>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4'>
              Our Products
            </h2>
            <p className='text-gray-600 dark:text-gray-400 max-w-2xl mx-auto'>
              We Provide world class product for our AD Network Services.
            </p>
          </div>
        </ScrollReveal>

        {/* Products grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              custom={index}
              initial='hidden'
              whileInView='visible'
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className='group'
            >
              <div className='bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700'>
                {/* Image container with hover effects */}
                <motion.div
                  className='mb-6 relative overflow-hidden rounded-xl'
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className='absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                  <img
                    src={product.image}
                    alt={product.title}
                    className='w-full h-48 object-contain transition-transform duration-300 group-hover:scale-105'
                  />
                </motion.div>

                <motion.h3
                  className='text-xl font-bold text-gray-800 dark:text-gray-100 mb-4'
                  whileHover={{ color: "#9333ea" }}
                  transition={{ duration: 0.2 }}
                >
                  {product.title}
                </motion.h3>

                <p className='text-gray-600 dark:text-gray-400 mb-6 leading-relaxed'>
                  {product.description}
                </p>

                <motion.a
                  href='/services'
                  className='text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium inline-flex items-center group relative'
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Learn More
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
            </motion.div>
          ))}
        </div>

        {/* Additional floating elements */}
        <div className='relative mt-16'>
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className='absolute top-4 right-4 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20'
          />
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1, 0.8, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className='absolute bottom-4 left-4 w-4 h-4 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-30'
          />
        </div>
      </div>
    </section>
  );
};

export default Products;
