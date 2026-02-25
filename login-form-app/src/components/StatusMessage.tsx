interface StatusMessageProps {
  type: "success" | "error" | "";
  title: string;
  message: string;
  subMessage:string;
  buttonText?: string;
  onAction?: () => void;
  iconSrc?: string; 
}

const StatusMessage: React.FC<StatusMessageProps> = ({
  type,
  title,
  message,
  subMessage,
  buttonText = "Continue",
  onAction,
  iconSrc,
}) => {
  const isSuccess = type === "success";
  const isError = type === "error";

  const colorClass = isSuccess ? "text-success" : "text-danger";
  const buttonClass = isSuccess ? "btn-success" : "btn-danger";

  const defaultIcon = isSuccess ? (
    <svg width="40" height="40" fill="#198754" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM6.97 11.03a.75.75 0 0 0 1.08 0l4.25-4.25a.75.75 0 1 0-1.08-1.08L7.5 9.44 5.78 7.72a.75.75 0 0 0-1.06 1.06l2.25 2.25z" />
    </svg>
  ) : (
    <svg width="40" height="40" fill="#dc3545" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
    </svg>
  );

  return (
    <div className="text-center p-4">
      <div className="d-flex justify-content-center mb-3">
        <div
          className={`rounded-circle d-flex align-items-center justify-content-center`}
          style={{ width: "80px", height: "80px" }}
        >
          {iconSrc ? (
            <img src={iconSrc} alt="status" width={90} height={90} />
          ) : (
            defaultIcon
          )}
        </div>
      </div>

      <h4 className={`fw-bold ${colorClass}`}>{title}</h4>
  

      <p className="fw-bolder mt-2">{message}</p>      
      <p className="text-muted mt-2">{subMessage}</p>


      {onAction && (
        <button
          className={`btn ${buttonClass} mt-3`}
          onClick={onAction}
        >
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default StatusMessage;