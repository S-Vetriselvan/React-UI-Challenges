interface CheckBoxProps {
  label?: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id: string;
  disabled?: boolean;
  className?: string;
}

const CheckBox: React.FC<CheckBoxProps> = ({
  label,
  checked,
  onChange,
  id,
  disabled = false,
  className = "",
}) => {
  return (
    <div className={`form-check ${className}`}>
      <input
        className="form-check-input border-2"
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      {label && (
        <label className="form-check-label ms-2 " htmlFor={id}>
          {label}
        </label>
      )}
    </div>
  );
};

export default CheckBox;