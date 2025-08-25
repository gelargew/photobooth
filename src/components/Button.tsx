import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'gray' | 'blue';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'blue', 
  onClick,
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const buttonClasses = `btn btn-${variant} ${className}`.trim();
  
  return (
    <button 
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;