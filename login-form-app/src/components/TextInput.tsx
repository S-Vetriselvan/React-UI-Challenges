import  { useState } from "react";

interface TextInputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
  icon?: string;
  hidePassword?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  className = "",
  icon,
  hidePassword
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = hidePassword && type === "password";

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="form-label fw-semibold text-dark mb-2">
          {label}
        </label>
      )}

      <div className="position-relative">
        {icon && (
          <img
            src={icon}
            alt="icon"
            width={18}
            height={18}
            className="position-absolute"
            style={{
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              opacity: 0.7,
            }}
          />
        )}

        <input
          type={isPasswordField && showPassword ? "text" : type}
          className="form-control"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          style={{
            paddingLeft: icon ? "40px" : undefined,
            paddingRight: isPasswordField ? "40px" : undefined,
          }}
        />

        {isPasswordField && (
          <i
            className={`fa ${showPassword ? "fa-eye" : "fa-eye-slash"}`}
            onClick={() => setShowPassword((prev) => !prev)}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              opacity: 0.7,
            }}
          />
        )}
      </div>
    </div>
  );
};

export default TextInput;