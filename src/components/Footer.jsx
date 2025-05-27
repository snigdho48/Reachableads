import React from "react";
import { Facebook, Linkedin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className='bg-gray-800 text-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          {/* Company section */}
          <div>
            <h3 className='text-lg font-semibold mb-4 text-gray-300'>
              COMPANY
            </h3>
            <ul className='space-y-2'>
              <li>
                <a
                  href='#'
                  className='text-gray-400 hover:text-white transition-colors'
                >
                  Reachable SSP
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='text-gray-400 hover:text-white transition-colors'
                >
                  Reachable DSP
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='text-gray-400 hover:text-white transition-colors'
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support section */}
          <div>
            <h3 className='text-lg font-semibold mb-4 text-gray-300'>
              SUPPORT
            </h3>
            <ul className='space-y-2'>
              <li>
                <a
                  href='#contact'
                  className='text-gray-400 hover:text-white transition-colors'
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact section */}
          <div>
            <h3 className='text-lg font-semibold mb-4 text-gray-300'>
              NEED HELP?
            </h3>

            <div className='space-y-4'>
              <div>
                <h4 className='text-sm font-medium text-gray-300 mb-2'>
                  CALL US DIRECTLY
                </h4>
                <a
                  href='tel:+8801671458828'
                  className='flex items-center text-gray-400 hover:text-white transition-colors'
                >
                  <Phone className='w-4 h-4 mr-2' />
                  +880 1671-458828
                </a>
              </div>

              <div>
                <h4 className='text-sm font-medium text-gray-300 mb-2'>
                  EMAIL
                </h4>
                <a
                  href='mailto:info@reachableads.com'
                  className='flex items-center text-gray-400 hover:text-white transition-colors'
                >
                  <Mail className='w-4 h-4 mr-2' />
                  info@reachableads.com
                </a>
              </div>
            </div>
          </div>

          {/* Logo and social section */}
          <div>
            <div className='mb-6'>
              <img
                src='https://ext.same-assets.com/3287740233/2462664604.png'
                alt='Reachable'
                className='h-12 w-auto mb-4'
              />
            </div>

            <div className='flex space-x-4 mb-6'>
              <a
                href='#'
                className='text-gray-400 hover:text-white transition-colors'
              >
                <Facebook className='w-5 h-5' />
              </a>
              <a
                href='#'
                className='text-gray-400 hover:text-white transition-colors'
              >
                <Linkedin className='w-5 h-5' />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className='border-t border-gray-700 mt-8 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center'>
            <div className='flex items-center mb-4 md:mb-0'>
              <img
                src='https://ext.same-assets.com/3287740233/2462664604.png'
                alt='A MAZE'
                className='h-6 w-auto mr-2'
              />
              <span className='text-gray-400 text-sm'>
                A MAZE All Rights Reserved.
              </span>
            </div>            <div className='text-gray-400 text-sm'>
              © 2025 All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
