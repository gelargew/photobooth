import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  variant = 'light', 
  className = '' 
}) => {
  const cardClasses = `card ${variant === 'dark' ? 'dark' : ''} ${className}`.trim();
  
  return (
    <div className={cardClasses}>
      <div className="content">
        {children}
      </div>
    </div>
  );
};

export default Card;