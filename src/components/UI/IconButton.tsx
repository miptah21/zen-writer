import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label: string;
}

const IconButton: React.FC<IconButtonProps> = ({ icon, label, className = '', ...props }) => {
  return (
    <button
      className={`p-2 ml-2 text-muted opacity-50 hover:opacity-100 hover:text-text transition-all duration-200 bg-transparent border-none cursor-pointer ${className}`}
      title={label}
      aria-label={label}
      {...props}
    >
      {icon}
    </button>
  );
};

export default IconButton;
