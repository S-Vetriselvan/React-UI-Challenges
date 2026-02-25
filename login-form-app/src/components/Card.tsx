import "../css/Card.css";
interface CardProps {
  children: React.ReactNode;
  shadow?: string;
}

const Card: React.FC<CardProps> = ({ children, shadow }) => {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center p-0 bg-light card-render">
      <div className="w-100 px-3" style={{ maxWidth: "550px" }}>
        <div
          className="card p-4 p-md-5 rounded-5 border-0  blur-50px"
          style={{
            boxShadow: shadow
              ? `0 10px 35px ${shadow}`
              : "0 10px 35px rgba(153, 132, 255, 0.48)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default Card;