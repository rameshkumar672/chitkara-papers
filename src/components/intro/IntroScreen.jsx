import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroScreen = ({ onComplete }) => {
  const [showPopup, setShowPopup] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Show popup for 3 seconds, then start fade out process
    const timer = setTimeout(() => {
      setShowPopup(false);
      setIsFadingOut(true);
      
      // Wait for fade out animation to finish before notifying parent
      setTimeout(() => {
        onComplete();
      }, 800); // 0.8s for fade out transition
      
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  // Floating particles background configuration
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5
  }));

  return (
    <motion.div 
      className="fixed inset-0 z-[9999] bg-cyber-darker overflow-hidden flex items-center justify-center"
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Background Animated Gradients */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyber-darker via-black to-[#0f0b1a] opacity-90" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-purple/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-blue/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" style={{ animationDelay: '1s' }} />

      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-cyber-blue"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            opacity: 0.3
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.1, 0.5, 0.1]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear"
          }}
        />
      ))}

      {/* Main Popup Content */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            className="relative z-10 px-4 w-full max-w-3xl"
            initial={{ opacity: 0, scale: 0.6, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ 
              type: "spring", 
              stiffness: 150, 
              damping: 15,
              duration: 0.8 
            }}
          >
            <div className="relative p-1">
              {/* Animated Glowing Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue via-cyber-pink to-cyber-purple blur-xl opacity-75 animate-pulse-glow rounded-3xl" />
              
              {/* Glassmorphism Inner Card */}
              <div className="relative bg-[#050507]/90 backdrop-blur-2xl border border-cyber-blue/40 rounded-3xl p-10 md:p-16 shadow-[0_0_60px_rgba(0,240,255,0.4)] text-center overflow-hidden">
                
                {/* Subtle internal animated background element */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-tr from-cyber-blue/10 to-transparent opacity-50"
                  animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
                  transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                />

                <motion.h2 
                  className="relative z-20 text-4xl sm:text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {/* Typing effect simulation using framer motion stagger */}
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="inline-block"
                  >
                    Ab Exam Ki
                  </motion.span>
                  <br className="md:hidden" />
                  {' '}
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple drop-shadow-[0_0_20px_rgba(0,240,255,0.8)]"
                  >
                    Tension Nhi
                  </motion.span>
                  {' '}
                  <motion.span
                    initial={{ opacity: 0, rotate: -20, scale: 0 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.9 }}
                    className="inline-block"
                  >
                    😎
                  </motion.span>
                </motion.h2>

                {/* Animated under-bar glow */}
                <motion.div 
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default IntroScreen;
