import { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Maximize, ZoomIn, ZoomOut, RotateCcw, AlertCircle, FileQuestion, ChevronLeft, ChevronRight, Grid, X } from 'lucide-react';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import subjectsData from '../data/subjects.json';

const examTypes = {
  st1: 'ST1',
  st2: 'ST2',
  st3: 'ST3',
  endterm: 'Endterm',
};

// Map all images in the public folder at build/hmr time
const imageRegistry = import.meta.glob('/public/question-papers/**/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG}', { eager: true });
// Extract the keys and remove the '/public' prefix so they can be used directly as src attributes
const allAvailableImagePaths = Object.keys(imageRegistry).map(key => key.replace('/public', ''));

const ImageViewer = () => {
  const { semId, examId, subjectName } = useParams();
  const [images, setImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const viewerRef = useRef(null);

  const decodedSubjectName = decodeURIComponent(subjectName);
  const semesterData = subjectsData[semId];
  
  const expectedPathExample = `/question-papers/${semId}/${examId}/${decodedSubjectName}/`;

  const breadcrumbs = [
    { label: semesterData?.title || semId, link: `/semester/${semId}` },
    { label: examTypes[examId] || examId, link: `/semester/${semId}/${examId}` },
    { label: decodedSubjectName, link: null }
  ];

  // Dynamic Multi-Image Fetching using Vite's glob registry
  useEffect(() => {
    setIsLoading(true);
    
    // Find all images that match the exact target folder prefix
    const matchingImages = allAvailableImagePaths.filter(path => path.startsWith(expectedPathExample));
    
    // Sort them alphanumerically (e.g., img1.jpeg, img2.jpeg, img10.jpeg)
    matchingImages.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

    if (matchingImages.length === 0) {
      setImageError(true);
      setImages([]);
    } else {
      setImages(matchingImages);
      setCurrentImageIndex(0);
      setImageError(false);
    }
    
    // Slight delay to allow smooth UI transition
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, [semId, examId, decodedSubjectName, expectedPathExample]);

  const handleDownload = () => {
    if (images.length === 0) return;
    const currentUrl = images[currentImageIndex];
    // Extract filename from URL
    const fileName = currentUrl.split('/').pop() || `Page ${currentImageIndex + 1}.jpg`;
    
    const link = document.createElement('a');
    link.href = currentUrl;
    link.download = `${decodedSubjectName} - ${examTypes[examId] || examId} - ${fileName}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      viewerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleNext = () => {
    if (currentImageIndex < images.length - 1) {
      setCurrentImageIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(prev => prev - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentImageIndex, images.length]);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <Breadcrumbs items={breadcrumbs} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white truncate">
            {decodedSubjectName}
          </h1>
          {images.length > 0 && (
            <p className="text-sm text-gray-500 dark:text-cyber-blue mt-1">
              Page {currentImageIndex + 1} of {images.length}
            </p>
          )}
        </div>
        
        {!imageError && images.length > 0 && (
          <div className="flex items-center gap-2 self-end md:self-auto">
            <button 
              onClick={handleDownload}
              className="glass-button p-2 flex items-center justify-center group"
              title="Download Current Page"
            >
              <Download className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-cyber-blue transition-colors" />
            </button>
            <button 
              onClick={toggleFullscreen}
              className="glass-button p-2 flex items-center justify-center group hidden sm:flex"
              title="Fullscreen"
            >
              <Maximize className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-purple-600 dark:group-hover:text-cyber-purple transition-colors" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-4 flex-grow overflow-hidden">
        
        {/* Main Viewer Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex-grow glass-panel overflow-hidden relative ${isFullscreen ? 'fixed inset-0 z-[100] rounded-none border-none' : ''}`}
          ref={viewerRef}
        >
          {isFullscreen && (
            <div className="absolute top-4 right-4 z-50 flex gap-2">
              <span className="glass-button px-3 py-1.5 rounded-full bg-white/80 dark:bg-cyber-darker/80 text-sm font-bold dark:text-cyber-blue">
                {currentImageIndex + 1} / {images.length}
              </span>
              <button 
                onClick={toggleFullscreen}
                className="glass-button p-2 rounded-full bg-white/80 dark:bg-cyber-darker/80"
              >
                <X className="w-5 h-5 text-gray-900 dark:text-white" />
              </button>
            </div>
          )}

          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <div className="w-12 h-12 border-4 border-blue-500/30 dark:border-cyber-blue/30 border-t-blue-500 dark:border-t-cyber-blue rounded-full animate-spin mb-4" />
              <p className="text-blue-600 dark:text-cyber-blue animate-pulse font-medium tracking-widest uppercase text-sm">Loading Papers...</p>
            </div>
          ) : imageError ? (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-gray-50/50 dark:bg-cyber-darker/30">
              <motion.div 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="p-6 rounded-full bg-blue-100 dark:bg-cyber-blue/10 mb-6"
              >
                <FileQuestion className="w-20 h-20 text-blue-500 dark:text-cyber-blue" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No question papers uploaded yet</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-md">
                We couldn't find any question pages for <span className="text-gray-900 dark:text-white font-medium">{decodedSubjectName}</span>. 
              </p>
              <div className="mt-8 p-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl flex items-start gap-3 text-left max-w-md shadow-sm dark:shadow-none hidden">
                <AlertCircle className="w-5 h-5 text-blue-500 dark:text-cyber-blue shrink-0 mt-0.5" />
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Expected Folder Path:</p>
                  <code className="bg-gray-100 dark:bg-black/50 px-2 py-1 rounded text-xs text-pink-600 dark:text-cyber-pink break-all border border-gray-200 dark:border-transparent">
                    {expectedPathExample}
                  </code>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center group">
              <TransformWrapper
                key={currentImageIndex} // Force re-render of zoom state on image change
                initialScale={1}
                minScale={0.5}
                maxScale={4}
                centerOnInit
                wheel={{ step: 0.1 }}
              >
                {({ zoomIn, zoomOut, resetTransform }) => (
                  <>
                    <div className="absolute bottom-6 right-6 z-10 flex flex-col gap-2 bg-white/80 dark:bg-cyber-darker/80 p-2 rounded-2xl backdrop-blur-md border border-gray-200 dark:border-white/10 shadow-md dark:shadow-glass opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button onClick={() => zoomIn()} className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white" title="Zoom In">
                        <ZoomIn className="w-5 h-5" />
                      </button>
                      <button onClick={() => zoomOut()} className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white" title="Zoom Out">
                        <ZoomOut className="w-5 h-5" />
                      </button>
                      <button onClick={() => resetTransform()} className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white" title="Reset">
                        <RotateCcw className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <TransformComponent wrapperClass="w-full h-full" contentClass="w-full h-full flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentImageIndex}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          src={images[currentImageIndex]}
                          alt={`${decodedSubjectName} Page ${currentImageIndex + 1}`}
                          className="max-w-full max-h-full object-contain relative z-10 select-none"
                          draggable={false}
                        />
                      </AnimatePresence>
                    </TransformComponent>
                  </>
                )}
              </TransformWrapper>

              {/* Navigation Arrows Overlay */}
              {currentImageIndex > 0 && (
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/50 dark:bg-black/50 backdrop-blur-md border border-white/20 hover:bg-white dark:hover:bg-cyber-blue text-gray-800 dark:text-white dark:hover:text-black transition-all shadow-lg hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}
              
              {currentImageIndex < images.length - 1 && (
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/50 dark:bg-black/50 backdrop-blur-md border border-white/20 hover:bg-white dark:hover:bg-cyber-blue text-gray-800 dark:text-white dark:hover:text-black transition-all shadow-lg hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>
          )}
        </motion.div>

        {/* Thumbnail Sidebar */}
        {!imageError && !isLoading && images.length > 0 && !isFullscreen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-64 glass-panel p-4 flex flex-col shrink-0"
          >
            <div className="flex items-center gap-2 mb-4 text-gray-800 dark:text-white font-semibold pb-2 border-b border-gray-200 dark:border-white/10">
              <Grid className="w-5 h-5 text-blue-600 dark:text-cyber-blue" />
              <h3>All Pages ({images.length})</h3>
            </div>
            
            <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar flex flex-row lg:flex-col gap-3">
              {images.map((url, idx) => {
                // Determine file name for thumbnail label (optional)
                const fileName = url.split('/').pop();
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative shrink-0 w-24 lg:w-full h-32 lg:h-40 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      currentImageIndex === idx 
                        ? 'border-blue-500 dark:border-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.4)] scale-105 lg:scale-100 lg:translate-x-1' 
                        : 'border-transparent hover:border-gray-300 dark:hover:border-white/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-white text-xs font-bold text-center flex flex-col">
                      <span>Page {idx + 1}</span>
                      <span className="text-[9px] font-normal opacity-75 truncate">{fileName}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ImageViewer;
