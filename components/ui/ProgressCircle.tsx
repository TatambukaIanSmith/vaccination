
import React from 'react';

interface ProgressCircleProps {
  percentage: number;
  isOverdue?: boolean;
}

const ProgressCircle: React.FC<ProgressCircleProps> = ({ percentage, isOverdue = false }) => {
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg className="w-16 h-16 transform -rotate-90">
        <circle
          className="text-gray-200"
          strokeWidth="4"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="32"
          cy="32"
        />
        <circle
          className={`${isOverdue ? 'text-vax-danger' : 'text-vax-success'} transition-all duration-1000`}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="32"
          cy="32"
        />
      </svg>
      <span className="absolute text-xs font-bold text-gray-700">{percentage}%</span>
    </div>
  );
};

export default ProgressCircle;
