import React, { useState, useEffect } from 'react';
import { lessonContent } from './data/content';
import Navigation from './components/Navigation';
import ProgressBar from './components/ProgressBar';
import ContentPage from './components/ContentPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const totalPages = lessonContent.length;

  const handleNavigation = (direction: 'next' | 'prev') => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (direction === 'next' && currentPage < totalPages - 1) {
        setCurrentPage(prev => prev + 1);
      } else if (direction === 'prev' && currentPage > 0) {
        setCurrentPage(prev => prev - 1);
      }
      setIsTransitioning(false);
    }, 200); // Corresponds to transition duration
  };

  const handleNextPage = () => {
    handleNavigation('next');
  };

  const handlePrevPage = () => {
    handleNavigation('prev');
  };

  const handleGoToPage = (pageNumber: number) => {
    if (pageNumber >= 0 && pageNumber < totalPages && pageNumber !== currentPage) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPage(pageNumber);
        setIsTransitioning(false);
      }, 200);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't navigate with arrow keys if an input is focused
      if (document.activeElement?.tagName === 'INPUT') return;

      if (event.key === 'ArrowRight') {
        handleNextPage();
      } else if (event.key === 'ArrowLeft') {
        handlePrevPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const currentContent = lessonContent[currentPage];

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text font-sans flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl h-full flex flex-col">
        <header className="mb-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-primary text-center mb-2">Guía Interactiva de Polarización y Corrosión</h1>
          <ProgressBar current={currentPage} total={totalPages} />
        </header>
        
        <main className={`flex-grow bg-brand-surface p-6 sm:p-8 rounded-lg shadow-2xl overflow-y-auto transition-opacity duration-200 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          <ContentPage page={currentContent} />
        </main>
        
        <footer className="mt-4">
          <Navigation
            currentPage={currentPage}
            totalPages={totalPages}
            onPrev={handlePrevPage}
            onNext={handleNextPage}
            onGoToPage={handleGoToPage}
          />
        </footer>
      </div>
    </div>
  );
};

export default App;