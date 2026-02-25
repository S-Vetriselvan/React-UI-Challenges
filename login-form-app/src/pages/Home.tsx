import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import successIcon from "../assets/icons8-success-500.png";

const Home = () => {
  const { user } = useParams();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
      <Card>
        <div className="text-center p-4">

          <h2 className="fw-bold text-primary mb-2">
            Hello {user} 👋
          </h2>
          <p className="text-muted">
            You are successfully logged in !!!
          </p>

          <div className="my-4">
            <img
              src={successIcon}
              alt="Success"
              height={140}
              width={180}
              className="img-fluid"
            />
          </div>

          <div className="d-grid gap-2">
            <Button fullWidth variant="primary" onClick={handleLogout}>
              Logout
            </Button>
          </div>

        </div>
      </Card>
  );
};

export default Home;