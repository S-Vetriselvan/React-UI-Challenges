import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import Card from "../components/Card";
import Button from "../components/Button";
import SelectionCard from "../components/SelectionCard";

import mailIcon from "../assets/Frame 14.png";
import phoneIcon from "../assets/Frame 15.png";
import { setResetMethod } from "../slice/reset/resetSlice";

const ForgotPassword = () => {
  const [selected, setSelected] = useState<"email" | "mobile" | null>(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleNextPage = () => {
    if (!selected) return;

    dispatch(setResetMethod(selected));
    navigate(`/reset-password`);
  };

  return (
    <Card>
      <div>
        <h4 className="fw-bold mb-3">Forgot Password</h4>
        <p className="text-muted mb-4">
          Choose where we should send the password reset instructions
        </p>

        <SelectionCard
          title="Email"
          description="********@mail.com"
          selected={selected === "email"}
          onClick={() => setSelected("email")}
          icon={mailIcon}
        />

        <SelectionCard
          title="Mobile Number"
          description="**** **** **** 2345"
          selected={selected === "mobile"}
          onClick={() => setSelected("mobile")}
          icon={phoneIcon}
        />

        <Button
          fullWidth
          variant="primary"
          onClick={handleNextPage}
          disabled={!selected}
        >
          Continue
        </Button>
      </div>
    </Card>
  );
};

export default ForgotPassword;