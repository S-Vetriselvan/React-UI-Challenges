interface SelectionCardProps {
  title: string;
  description: string;
  selected: boolean;
  onClick: () => void;
  icon: string;
}

const SelectionCard: React.FC<SelectionCardProps> = ({
  title,
  description,
  selected,
  onClick,
  icon,
}) => {
  return (
    <div
      role="button"
      onClick={onClick}
      className={`border rounded-4 p-3 mb-3 ${
        selected
          ? "border-primary bg-primary bg-opacity-10 shadow-sm"
          : "border-secondary"
      }`}
      style={{ cursor: "pointer" }}
    >
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <div
            className="d-flex align-items-center justify-content-center rounded-3"
            style={{
              width: "50px",
              height: "50px",
            }}
          >
            <img src={icon} alt={title} width={40} height={40} />
          </div>

          <div>
            <div className="fw-semibold">{title}</div>
            <div className="text-muted small">{description}</div>
          </div>
        </div>

        {selected && <span className="badge bg-primary">✓</span>}
      </div>
    </div>
  );
};

export default SelectionCard;