import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const SemesterCard = ({ id, title, index }) => {
  return (
    <Link to={`/semester/${id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
        whileTap={{ scale: 0.95 }}
        style={{ transformStyle: "preserve-3d" }}
        className="glass-panel p-6 flex flex-col items-center justify-center gap-4 group cursor-pointer h-48 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-600/10 dark:bg-gradient-neon opacity-0 group-hover:opacity-100 dark:group-hover:opacity-20 transition-opacity duration-300" />
        
        <div className="p-4 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-glass group-hover:shadow-lg dark:group-hover:shadow-[0_0_20px_#b026ff] transition-all duration-300 group-hover:-translate-y-2" style={{ transform: "translateZ(30px)" }}>
          <GraduationCap className="w-8 h-8 text-blue-600 dark:text-cyber-blue group-hover:text-purple-600 dark:group-hover:text-cyber-purple transition-colors" />
        </div>
        
        <h3 className="text-xl font-bold tracking-wider text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:bg-gradient-cyber transition-all" style={{ transform: "translateZ(20px)" }}>
          {title}
        </h3>
      </motion.div>
    </Link>
  );
};

export default SemesterCard;
