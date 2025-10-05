import React from 'react';

interface StyledTableProps {
  headers: string[];
  rows: React.ReactNode[][];
}

const StyledTable: React.FC<StyledTableProps> = ({ headers, rows }) => {
  return (
    <div className="overflow-x-auto my-6 not-prose">
      <table className="min-w-full divide-y-2 divide-gray-700 bg-brand-surface text-sm">
        <thead className="ltr:text-left rtl:text-right">
          <tr>
            {headers.map((header, index) => (
              <th key={index} className="whitespace-nowrap px-4 py-3 font-medium text-brand-text bg-gray-800/70">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="whitespace-pre-wrap px-4 py-4 text-brand-text-muted align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StyledTable;