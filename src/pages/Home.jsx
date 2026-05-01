import { motion } from 'framer-motion';
import SemesterCard from '../components/cards/SemesterCard';
import subjectsData from '../data/subjects.json';

const Home = () => {
  const semesters = Object.entries(subjectsData).map(([id, data]) => ({
    id,
    title: data.title,
  }));

  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white"
        >
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:bg-gradient-cyber">UniQBank</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Access previous year question papers semester-wise, exam-wise, and subject-wise with a modern, fast, and premium experience.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {semesters.map((sem, index) => (
          <SemesterCard key={sem.id} id={sem.id} title={sem.title} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Home;
