import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  type?: string;
  variant?: "primary" | "secondary" | "success" | "danger";
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  type = "button",
  variant = "primary",
  fullWidth = false,
  onClick,
  className = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${fullWidth ? "w-100 p-2" : "px-2 py-2"} ${className}`}
            onClick={onClick}
      disabled={disabled}
      style={{
        pointerEvents: disabled ? "none" : "auto",
        opacity: disabled ? 0.65 : 1,
      }}
    >
      {children}
    </button>
  );
};

export default Button;