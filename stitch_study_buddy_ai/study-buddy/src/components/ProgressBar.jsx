import React from 'react';

const ProgressBar = ({ current, total }) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full bg-tertiary/20 h-1 rounded-full overflow-hidden flex">
      <div 
        className="bg-primary h-full transition-all duration-300 ease-in-out" 
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default ProgressBar;
