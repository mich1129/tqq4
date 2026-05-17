import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false,
}) => {
  return (
    <div
      className={`
        bg-white rounded-xl p-5
        shadow-[0_8px_20px_rgba(0,0,0,0.03),_0_2px_4px_rgba(0,0,0,0.05)]
        border border-indigo-50
        ${hoverable ? 'cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_25px_-12px_rgba(0,0,0,0.1)] hover:border-slate-300' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
