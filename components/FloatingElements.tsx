
import React from 'react';
import { motion } from 'framer-motion';

const FloatingElements: React.FC = () => {
  const elements = Array.from({ length: 25 });
  const emojis = ['🌸', '🌺', '🌹', '🌷', '❤️', '💕', '✨'];

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: "110vh", 
            x: `${Math.random() * 100}vw`,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            opacity: [0, 0.7, 0],
            y: "-10vh",
            x: `${(Math.random() * 100) + (Math.sin(i) * 5)}vw`,
            rotate: 360
          }}
          transition={{ 
            duration: Math.random() * 8 + 7, 
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className="absolute text-2xl"
        >
          {emojis[i % emojis.length]}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;
