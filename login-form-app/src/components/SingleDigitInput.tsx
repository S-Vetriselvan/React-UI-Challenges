interface SingleDigitInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SingleDigitInput: React.FC<SingleDigitInputProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="d-flex justify-content-center mb-4">
      <input
        type="text"
        maxLength={1}
        value={value}
        inputMode="numeric"
        pattern="[0-9]*"
        onChange={(e) => {
          if (/^[0-9]?$/.test(e.target.value)) {
            onChange(e.target.value);
          }
        }}
        className="form-control text-center fw-bold"
        style={{ width: "60px", height: "60px", fontSize: "24px" }}
      />
    </div>
  );
};

export default SingleDigitInput;
