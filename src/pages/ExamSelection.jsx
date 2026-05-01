import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ExamTypeCard from '../components/cards/ExamTypeCard';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import subjectsData from '../data/subjects.json';

const examTypes = [
  { id: 'st1', title: 'ST1 (Sessional Test 1)' },
  { id: 'st2', title: 'ST2 (Sessional Test 2)' },
  { id: 'st3', title: 'ST3 (Sessional Test 3)' },
  { id: 'endterm', title: 'Endterm Examination' },
];

const ExamSelection = () => {
  const { semId } = useParams();
  const semesterData = subjectsData[semId];

  if (!semesterData) {
    return (
      <div className="flex items-center justify-center h-64">
        <h2 className="text-2xl text-red-500 dark:text-red-400">Semester not found.</h2>
      </div>
    );
  }

  const breadcrumbs = [
    { label: semesterData.title, link: null }
  ];

  return (
    <div className="flex flex-col h-full">
      <Breadcrumbs items={breadcrumbs} />
      
      <div className="mb-10">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-bold text-gray-900 dark:text-white mb-2"
        >
          Select Exam Type
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 dark:text-gray-400"
        >
          Choose the examination type for {semesterData.title}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
        {examTypes.map((exam, index) => (
          <ExamTypeCard 
            key={exam.id} 
            semId={semId} 
            id={exam.id} 
            title={exam.title} 
            index={index} 
          />
        ))}
      </div>
    </div>
  );
};

export default ExamSelection;
