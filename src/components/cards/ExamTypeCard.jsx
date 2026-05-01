import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

const ExamTypeCard = ({ semId, id, title, index }) => {
  return (
    <Link to={`/semester/${semId}/${id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        whileHover={{ scale: 1.05, translateY: -5 }}
        whileTap={{ scale: 0.95 }}
        className="glass-panel p-6 flex items-center gap-6 group cursor-pointer relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 dark:bg-cyber-pink/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-purple-500/20 dark:group-hover:bg-cyber-pink/20" />
        
        <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 dark:bg-gradient-neon shadow-md dark:shadow-glass group-hover:shadow-lg dark:group-hover:shadow-[0_0_20px_#00f0ff] transition-all duration-300">
          <FileText className="w-8 h-8 text-white" />
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyber-blue transition-colors">
            {title}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            View Question Papers
          </p>
        </div>
      </motion.div>
    </Link>
  );
};

export default ExamTypeCard;
