
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <svg
      className="w-16 h-16 text-sky-400"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="transform origin-center animate-spin">
        <circle
          cx="50" cy="50" r="45"
          stroke="currentColor"
          strokeWidth="5"
          fill="none"
          strokeDasharray="283"
          strokeDashoffset="212"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
