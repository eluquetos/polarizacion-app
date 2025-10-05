import React, { useState, useEffect } from 'react';

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  onGoToPage: (page: number) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, totalPages, onPrev, onNext, onGoToPage }) => {
  const [inputValue, setInputValue] = useState((currentPage + 1).toString());

  useEffect(() => {
    setInputValue((currentPage + 1).toString());
  }, [currentPage]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleGoToPage = () => {
    const page = parseInt(inputValue, 10);
    if (!isNaN(page) && page >= 1 && page <= totalPages) {
      onGoToPage(page - 1);
    } else {
      // Reset to current page if input is invalid
      setInputValue((currentPage + 1).toString());
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        handleGoToPage();
        (e.target as HTMLInputElement).blur(); // Blur the input
    }
  };

  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === totalPages - 1;

  const buttonBaseClasses = "px-4 py-2 rounded-md font-semibold text-white transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg";
  const enabledClasses = "bg-brand-primary hover:bg-cyan-500 focus:ring-cyan-400";
  const disabledClasses = "bg-gray-600 cursor-not-allowed opacity-50";

  return (
    <div className="flex justify-between items-center">
      <div className="flex gap-4">
        <button
          onClick={() => onGoToPage(0)}
          disabled={isFirstPage}
          className={`${buttonBaseClasses} ${isFirstPage ? disabledClasses : enabledClasses} px-3 sm:px-4`}
          aria-label="Volver al inicio"
        >
          &lt;&lt;&lt;
        </button>
        <button
          onClick={onPrev}
          disabled={isFirstPage}
          className={`${buttonBaseClasses} ${isFirstPage ? disabledClasses : enabledClasses} px-3 sm:px-4`}
          aria-label="Página anterior"
        >
          &lt;
        </button>
      </div>

      <span className="text-brand-text-muted font-medium flex items-center gap-2">
        Página
        <input 
          type="number" 
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleGoToPage}
          onKeyDown={handleKeyDown}
          className="w-16 text-center bg-gray-800 border border-gray-600 rounded-md focus:ring-brand-primary focus:border-brand-primary [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          aria-label="Número de página"
          min="1"
          max={totalPages}
        />
        de {totalPages}
      </span>
      
      <div className="flex gap-4">
        <button
          onClick={onNext}
          disabled={isLastPage}
          className={`${buttonBaseClasses} ${isLastPage ? disabledClasses : enabledClasses} px-3 sm:px-4`}
          aria-label="Página siguiente"
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Navigation;