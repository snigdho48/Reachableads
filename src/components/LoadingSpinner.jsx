import React from "react";
import { motion } from "framer-motion";

const LoadingSpinner = () => {
  return React.createElement(
    "div",
    {
      className:
        "fixed inset-0 bg-white dark:bg-gray-900 flex items-center justify-center z-50",
    },
    React.createElement(
      "div",
      { className: "text-center" },

      // Animated logo
      React.createElement(
        motion.div,
        {
          initial: { scale: 0, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          transition: { duration: 0.5 },
          className: "mb-8",
        },
        React.createElement("img", {
          src: "https://ext.same-assets.com/3287740233/3861808789.png",
          alt: "Reachable",
          className: "h-16 w-auto mx-auto",
        })
      ),

      // Spinning circle
      React.createElement(motion.div, {
        animate: { rotate: 360 },
        transition: { duration: 1, repeat: Infinity, ease: "linear" },
        className:
          "w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full mx-auto mb-4",
      }),

      // Loading text
      React.createElement(
        motion.p,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.5 },
          className: "text-gray-600 dark:text-gray-400 font-medium",
        },
        "Loading amazing content..."
      ),

      // Progress dots
      React.createElement(
        "div",
        { className: "flex justify-center space-x-1 mt-4" },
        [0, 1, 2].map((i) =>
          React.createElement(motion.div, {
            key: i,
            animate: { scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] },
            transition: { duration: 1, repeat: Infinity, delay: i * 0.2 },
            className: "w-2 h-2 bg-purple-600 rounded-full",
          })
        )
      )
    )
  );
};

export default LoadingSpinner;
