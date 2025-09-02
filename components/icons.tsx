
import React from 'react';

interface IconProps {
  className?: string;
}

export const MetrologyIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21.24 7.76l-6-6a.5.5 0 00-.71 0l-12 12a.5.5 0 000 .71l6 6a.5.5 0 00.71 0l12-12a.5.5 0 000-.71z" />
    <path d="M10 14L2 22" />
    <path d="M15 9.5l-5 5" />
    <path d="M18 6.5l-5 5" />
    <path d="M22 2l-4 4" />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
    >
        <path d="M11.25 2.25c.341 0 .616.275.616.616v1.684a.616.616 0 01-1.232 0V2.866c0-.341.275-.616.616-.616zm5.833 2.017a.616.616 0 01.436.18l1.19 1.19a.616.616 0 01-.872.872l-1.19-1.19a.616.616 0 01.436-1.052zm-12.1 1.25a.616.616 0 01.872.872l-1.19 1.19a.616.616 0 11-.872-.872l1.19-1.19a.616.616 0 010-.05zm14.12 6.667c.341 0 .616.275.616.616v1.684a.616.616 0 01-1.232 0v-1.684c0-.341.275-.616.616-.616zm-17.218 0c.341 0 .616.275.616.616v1.684a.616.616 0 11-1.232 0v-1.684c0-.341.275-.616.616-.616zm12.536 5.373a.616.616 0 01.436.18l1.19 1.19a.616.616 0 01-.872.872l-1.19-1.19a.616.616 0 01.436-1.052zm-8.868.872a.616.616 0 01-.872-.872l1.19-1.19a.616.616 0 011.052.436.616.616 0 01-.18.436l-1.19 1.19zM11.25 17.25c.341 0 .616.275.616.616v1.684a.616.616 0 11-1.232 0v-1.684c0-.341.275-.616.616-.616z" />
    </svg>
);
