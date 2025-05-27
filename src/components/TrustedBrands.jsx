import React from "react";

const TrustedBrands = () => {
  const brands = [
    {
      name: "Samsung",
      logo: "https://ext.same-assets.com/3287740233/2286443089.png",
    },
    {
      name: "Brand 2",
      logo: "https://ext.same-assets.com/3287740233/1306349809.png",
    },
    {
      name: "Brand 3",
      logo: "https://ext.same-assets.com/3287740233/487775681.png",
    },
    {
      name: "Brand 4",
      logo: "https://ext.same-assets.com/3287740233/1606498544.png",
    },
  ];
  return (
    <section id='trusted-brands' className='py-20 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section header */}
        <div className='text-center mb-16'>
          <div className='flex justify-center mb-6'>
            <img
              src='https://ext.same-assets.com/3287740233/356040427.svg'
              alt='Decorative wave'
              className='w-20 h-8'
            />
          </div>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-800'>
            Trusted by Top Brands & Agencies
          </h2>
        </div>

        {/* Brands grid */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 items-center'>
          {brands.map((brand, index) => (
            <div
              key={`brand-${index}-${brand.name.toLowerCase()}`}
              className='flex justify-center'
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className='h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100'
              />
            </div>
          ))}
        </div>

        {/* Decorative elements */}
        <div className='flex justify-center items-center space-x-8 mt-16'>
          <img
            src='https://ext.same-assets.com/3287740233/3394157246.svg'
            alt=''
            className='w-8 h-8 opacity-40'
          />
          <img
            src='https://ext.same-assets.com/3287740233/1514894093.svg'
            alt=''
            className='w-6 h-6 opacity-40'
          />
          <img
            src='https://ext.same-assets.com/3287740233/3355317866.svg'
            alt=''
            className='w-10 h-10 opacity-40'
          />
          <img
            src='https://ext.same-assets.com/3287740233/3421259493.svg'
            alt=''
            className='w-8 h-8 opacity-40'
          />
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;
