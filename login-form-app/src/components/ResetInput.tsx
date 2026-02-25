interface ResetInputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: "email" | "tel" | "text";
  icon?: string;
  required?: boolean;
  errMsg?: string;
}

const ResetInput: React.FC<ResetInputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  icon,
  required = false,
  errMsg = "",
}) => {
  const hasError = required && Boolean(errMsg);

  return (
    <div className="mb-4">
      {label && (
        <label className="form-label fw-semibold text-dark mb-2">{label}</label>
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
              opacity: 0.6,
              pointerEvents: "none",
            }}
          />
        )}

        <input
          type={type === "number" ? "text" : type}
          inputMode={type === "number" ? "numeric" : undefined}
          pattern={type === "number" ? "[0-9]*" : undefined}
          className={`form-control ${hasError ? "border-danger" : ""}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            paddingLeft: icon ? "40px" : undefined,
          }}
        />
      </div>

      {hasError && (
        <div className="text-danger mt-1" style={{ fontSize: "14px" }}>
          {errMsg}
        </div>
      )}
    </div>
  );
};

export default ResetInput;
