import React from "react";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({ label, onClick, className, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`text-black border-b-2 border-black pb-2 hover:border-gray-600 transition-colors ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
