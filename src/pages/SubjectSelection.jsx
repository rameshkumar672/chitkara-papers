import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import SubjectCard from '../components/cards/SubjectCard';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import subjectsData from '../data/subjects.json';

const examTypes = {
  st1: 'ST1',
  st2: 'ST2',
  st3: 'ST3',
  endterm: 'Endterm',
};

const SubjectSelection = () => {
  const { semId, examId } = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  
  const semesterData = subjectsData[semId];
  
  if (!semesterData || !examTypes[examId]) {
    return (
      <div className="flex items-center justify-center h-64">
        <h2 className="text-2xl text-red-500 dark:text-red-400">Invalid Semester or Exam Type.</h2>
      </div>
    );
  }

  const subjects = semesterData.subjects;
  
  const filteredSubjects = subjects.filter(subject => 
    subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const breadcrumbs = [
    { label: semesterData.title, link: `/semester/${semId}` },
    { label: examTypes[examId], link: null }
  ];

  return (
    <div className="flex flex-col h-full">
      <Breadcrumbs items={breadcrumbs} />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-bold text-gray-900 dark:text-white mb-2"
          >
            Select Subject
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 dark:text-gray-400"
          >
            {semesterData.title} - {examTypes[examId]} Examination
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative w-full md:w-96"
        >
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3 bg-white/80 dark:bg-cyber-darker/50 border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyber-blue focus:border-transparent shadow-sm dark:shadow-glass transition-all"
            placeholder="Search subjects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>
      </div>

      {filteredSubjects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSubjects.map((subject, index) => (
            <SubjectCard 
              key={subject} 
              semId={semId} 
              examId={examId} 
              subjectName={subject} 
              index={index} 
            />
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="p-6 bg-gray-100 dark:bg-white/5 rounded-full mb-4 border border-gray-200 dark:border-white/10">
            <Search className="w-12 h-12 text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No subjects found</h3>
          <p className="text-gray-500 dark:text-gray-400">Try adjusting your search query.</p>
        </motion.div>
      )}
    </div>
  );
};

export default SubjectSelection;
