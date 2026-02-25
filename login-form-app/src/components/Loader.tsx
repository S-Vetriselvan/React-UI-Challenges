import loaderGif from "../assets/Loading Spinner (Dots).gif";

interface LoaderProps {
  size?: number;
  description:string;
}

const Loader: React.FC<LoaderProps> = ({ size = 80 ,description}:LoaderProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <img
        src={loaderGif}
        alt="Loading"
        style={{
          width: size,
          height: size,
        }}
      />
      <div
        style={{
          fontWeight: 800,
          fontSize: "14px",
          color: "#666",
        }}
      >
        {description}
      </div>
    </div>
  );
};

export default Loader;