import React from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  width?: 'fit-content' | '100%';
  delay?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, width = 'fit-content', delay = 0 }) => {
  return (
    <div style={{ position: 'relative', width, overflow: 'hidden' }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.5, delay, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </div>
  );
};
