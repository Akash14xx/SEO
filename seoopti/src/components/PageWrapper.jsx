import { motion } from 'framer-motion';
import useParallaxParticles from '../hooks/useParallaxParticles';

const PageWrapper = ({ children }) => {
  useParallaxParticles();

  return (
    <div className="relative min-h-screen">
      {/* Background Image with Gradient Overlay */}
      <div className="fixed inset-0 z-[-2]">
        <div 
          className="absolute inset-0 bg-cover bg-fixed bg-center"
          style={{ backgroundImage: 'url("/dark-bg.jpeg")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-500/95 via-dark-500/95 to-dark-500/95" />
      </div>

      {/* Grid Overlay */}
      <div 
        className="fixed inset-0 z-[-1] opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default PageWrapper;