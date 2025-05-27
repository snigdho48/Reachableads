import React, { useState } from "react";
import { trackFormSubmission } from "./Analytics";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Track form submission for analytics
      trackFormSubmission("contact-form");
      
      const submissionData = {
        ...formData,
        timestamp: new Date().toISOString(),
        source: 'website-contact-form',
        userAgent: navigator.userAgent,
        url: window.location.href
      };

      // Use environment variable for API endpoint
      const apiUrl = process.env.REACT_APP_CONTACT_FORM_URL || '/api/contact';
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(submissionData)
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
        
        // Track successful submission
        if (window.gtag) {
          window.gtag('event', 'form_success', {
            event_category: 'Contact',
            event_label: 'contact-form',
            value: 1
          });
        }
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      setSubmitStatus("error");
      console.error("Form submission error:", error);
      
      // Track form error
      if (window.gtag) {
        window.gtag('event', 'form_error', {
          event_category: 'Contact',
          event_label: 'contact-form',
          error_message: error.message
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return (    <section
      id='contact'
      className='py-20 bg-gradient-to-br from-green-100 to-blue-100 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden transition-colors duration-300'
      aria-labelledby="contact-heading"
    >
      {/* Background decorative elements */}
      <div className='absolute inset-0' aria-hidden="true">
        <img
          src='https://ext.same-assets.com/3287740233/3394157246.svg'
          alt=''
          className='absolute top-10 left-10 w-8 h-8 opacity-30'
          loading="lazy"
        />
        <img
          src='https://ext.same-assets.com/3287740233/1514894093.svg'
          alt=''
          className='absolute top-20 right-20 w-6 h-6 opacity-30'
          loading="lazy"
        />
        <img
          src='https://ext.same-assets.com/3287740233/3355317866.svg'
          alt=''
          className='absolute bottom-20 left-20 w-10 h-10 opacity-30'
          loading="lazy"
        />
        <img
          src='https://ext.same-assets.com/3287740233/3421259493.svg'
          alt=''
          className='absolute bottom-10 right-10 w-8 h-8 opacity-30'
          loading="lazy"
        />
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>        <div className='flex flex-col lg:flex-row items-center gap-12'>
          {/* Left content */}          <div className='lg:w-1/2'>            <h2 id="contact-heading" className='text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-6'>
              We are also
              <br />
              <span className='text-green-600 dark:text-green-400'>reachable</span>
            </h2>

            <div className='mb-8'>
              <div className='flex items-center mb-4'>
                <img
                  src='https://ext.same-assets.com/3287740233/2462664604.png'
                  alt='Reachable logo'
                  className='h-8 w-auto mr-3'
                />
                <span className='text-gray-700 font-medium'>reachable</span>
              </div>
            </div>            <p className='text-gray-600 text-lg leading-relaxed mb-8'>
              Looking for collaboration? Send an email to{" "}
              <a
                href='mailto:info@reachableads.com'
                className='text-purple-600 hover:underline'
              >
                info@reachableads.com
              </a>{" "}
              for enquiries and collaborations.
            </p>

            <p className='text-sm text-gray-500'>
              I am bound by the terms of the Service I accept Privacy Policy
            </p>
          </div>

          {/* Right form */}          <div className='lg:w-1/2'>
            <div className='bg-white rounded-2xl shadow-xl p-8'>
              <form onSubmit={handleSubmit} className='space-y-6' noValidate>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <div>
                    <label htmlFor="contact-name" className="sr-only">Full Name</label>
                    <input
                      id="contact-name"
                      type='text'
                      name='name'
                      placeholder="What's your name?"
                      value={formData.name}
                      onChange={handleInputChange}
                      className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all'
                      required
                      aria-required="true"
                      aria-describedby="name-error"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">Email Address</label>
                    <input
                      id="contact-email"
                      type='email'
                      name='email'
                      placeholder='Your email address'
                      value={formData.email}
                      onChange={handleInputChange}
                      className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all'
                      required
                      aria-required="true"
                      aria-describedby="email-error"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="sr-only">Subject</label>
                  <input
                    id="contact-subject"
                    type='text'
                    name='subject'
                    placeholder='Subject / Message Subject'
                    value={formData.subject}
                    onChange={handleInputChange}
                    className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all'
                    required
                    aria-required="true"
                    aria-describedby="subject-error"
                  />
                </div>                <div>
                  <label htmlFor="contact-message" className="sr-only">Message</label>
                  <textarea
                    id="contact-message"
                    name='message'
                    placeholder='A brief description about your project / requirements'
                    value={formData.message}
                    onChange={handleInputChange}
                    rows='4'
                    className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none'
                    required
                    aria-required="true"
                    aria-describedby="message-error"
                  ></textarea>                </div>

                {submitStatus === "success" && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg" role="alert">
                    <p>Thank you! Your message has been sent successfully. We'll get back to you soon.</p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
                    <p>Sorry, there was an error sending your message. Please try again.</p>
                  </div>
                )}

                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
