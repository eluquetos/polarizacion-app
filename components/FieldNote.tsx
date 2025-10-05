import React from 'react';

interface FieldNoteProps {
    children: React.ReactNode;
}

const FieldNote: React.FC<FieldNoteProps> = ({ children }) => {
  return (
    <div className="bg-gray-800/50 border-l-4 border-brand-secondary p-4 my-6 rounded-r-lg not-prose">
      <div className="flex items-start">
        <div className="flex-shrink-0">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <div className="ml-4">
          <p className="text-lg font-bold text-brand-secondary">Nota de Campo</p>
          <div className="text-brand-text-muted mt-2">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default FieldNote;