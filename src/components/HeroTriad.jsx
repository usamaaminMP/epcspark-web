import React from 'react';
import { motion } from 'framer-motion';

const HeroTriad = () => {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pt-8 md:pt-12 text-center">
      {/* Stacked layout (logo on top, headline below) */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
        className="flex flex-col items-center gap-6 md:gap-8 mb-4 md:mb-5"
      >
        {/* Logo - Centered and appropriately sized */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
        >
          <img
            src="/epc-spark-symbol-only.png"
            alt="EPC Spark logo"
            className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 animate-float drop-shadow-[0_0_36px_rgba(139,92,246,.40)]"
          />
        </motion.div>

        {/* Single semantic H1 for SEO - Removed animations and gradient */}
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 } }
          }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-tight md:whitespace-nowrap"
          style={{ color: 'var(--primary-500)' }}
        >
          Swift. Smart. Effortless.
        </motion.h1>
      </motion.div>
    </section>
  );
};

export default HeroTriad; 