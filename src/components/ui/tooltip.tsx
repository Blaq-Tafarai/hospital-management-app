import React, { useState, ReactNode } from 'react';

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={`absolute z-50 px-2 py-1 text-sm text-white bg-black rounded shadow-lg whitespace-nowrap ${positionClasses[position]} ${className}`}
        >
          {content}
          <div
            className={`absolute w-0 h-0 border-solid ${
              position === 'top'
                ? 'top-full left-1/2 transform -translate-x-1/2 border-t-black border-t-4 border-l-4 border-r-4 border-l-transparent border-r-transparent'
                : position === 'bottom'
                ? 'bottom-full left-1/2 transform -translate-x-1/2 border-b-black border-b-4 border-l-4 border-r-4 border-l-transparent border-r-transparent'
                : position === 'left'
                ? 'left-full top-1/2 transform -translate-y-1/2 border-l-black border-l-4 border-t-4 border-b-4 border-t-transparent border-b-transparent'
                : 'right-full top-1/2 transform -translate-y-1/2 border-r-black border-r-4 border-t-4 border-b-4 border-t-transparent border-b-transparent'
            }`}
          ></div>
        </div>
      )}
    </div>
  );
};
