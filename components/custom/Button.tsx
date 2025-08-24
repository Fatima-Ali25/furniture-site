import React from "react";
import Link from "next/link";

interface ButtonProps {
  label: string;
  href?: string;  // ✅ new prop
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label,
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}) => {
  const baseStyles = `
    px-6 py-2 
    text-black text-2xl font-medium 
    border-b-2 border-black 
    hover:border-gray-600 
    transition-colors 
    disabled:opacity-50 disabled:cursor-not-allowed 
    ${className}
  `;

  if (href) {
    return (
      <Link href={href} className={baseStyles}>
        {label}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseStyles}>
      {label}
    </button>
  );
};

export default Button;
