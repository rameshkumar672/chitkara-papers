import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import ExamSelection from './pages/ExamSelection';
import SubjectSelection from './pages/SubjectSelection';
import ImageViewer from './pages/ImageViewer';
import IntroScreen from './components/intro/IntroScreen';

function App() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const introPlayed = sessionStorage.getItem('introPlayed');
    if (!introPlayed) {
      setShowIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('introPlayed', 'true');
    setShowIntro(false);
  };

  return (
    <>
      {showIntro ? (
        <IntroScreen onComplete={handleIntroComplete} />
      ) : (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="semester/:semId" element={<ExamSelection />} />
              <Route path="semester/:semId/:examId" element={<SubjectSelection />} />
              <Route path="viewer/:semId/:examId/:subjectName" element={<ImageViewer />} />
            </Route>
          </Routes>
        </BrowserRouter>
      )}
    </>
  );
}

export default App;
