import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-white/10 bg-white/50 dark:bg-cyber-darker/50 backdrop-blur-md py-8 mt-auto transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
          Made with <Heart className="text-red-500 dark:text-cyber-pink w-4 h-4 animate-pulse" /> for CSE Students
        </p>
        <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
          Developed by <span className="text-blue-600 dark:text-cyber-blue font-semibold">Ramesh and Ashish</span>
        </p>
        <p className="text-gray-400 dark:text-gray-600 text-xs mt-2 italic">
          © {new Date().getFullYear()} UniQBank. Elevating your academic journey.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
