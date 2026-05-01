import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookMarked } from 'lucide-react';

const SubjectCard = ({ semId, examId, subjectName, index }) => {
  return (
    <Link to={`/viewer/${semId}/${examId}/${encodeURIComponent(subjectName)}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ scale: 1.03, rotateZ: 1 }}
        whileTap={{ scale: 0.98 }}
        className="glass-panel p-5 group cursor-pointer relative overflow-hidden h-full flex flex-col justify-between"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 dark:bg-gradient-cyber transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 group-hover:border-blue-300 dark:group-hover:border-cyber-blue/50 transition-colors">
            <BookMarked className="w-6 h-6 text-purple-600 dark:text-cyber-purple group-hover:text-blue-600 dark:group-hover:text-cyber-blue transition-colors" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:bg-gradient-neon transition-all">
            {subjectName}
          </h3>
        </div>
        
        <div className="mt-6 flex items-center justify-between opacity-60 group-hover:opacity-100 transition-opacity">
          <span className="text-xs font-bold text-blue-600 dark:text-cyber-blue uppercase tracking-wider">
            View Paper
          </span>
          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-cyber-blue/20 transition-colors">
            <span className="text-gray-900 dark:text-white">→</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default SubjectCard;
