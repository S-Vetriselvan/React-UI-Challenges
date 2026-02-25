import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import TextInput from "../components/TextInput";
import Button from "../components/Button";
import Card from "../components/Card";
import lock from "../assets/Vector (1).png"
import Confirmlock from "../assets/Vector (2).png"
import { UIUtils } from "../utilities/UIUtils";
import { resetPassword } from "../slice/password/passwordSlice";
import type { RootState } from "../store/store";

const CreateNewPassword = () => {
  const { passwordResetStatus, loading } = useSelector(
    (state: RootState) => state.password
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const validate = (pwd: string, confirmPwd: string) => {
    if (UIUtils.nullOrEmpty(pwd) || UIUtils.nullOrEmpty(confirmPwd)) {
      setError("");
      return;
    }

    if (pwd !== confirmPwd) {
      setError("Passwords do not match");
      return;
    }

    setError("");
  };

  const handleReset = () => {
    if (UIUtils.nullOrEmpty(password) || UIUtils.nullOrEmpty(confirmPassword)) {
      setError("Password fields cannot be empty");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    dispatch(resetPassword(confirmPassword));
  };

  useEffect(() => {
    console.log("Current passwordResetStatus > ",passwordResetStatus)
    if (passwordResetStatus === "success") {
      navigate("/status/success/password");
    }

    if (passwordResetStatus === "failed") {
      navigate("/status/error/password");
    }
  }, [passwordResetStatus, navigate]);

  const hasError = !UIUtils.nullOrEmpty(error);

  return (
    <Card shadow={hasError ? "rgba(220, 53, 69, 0.25)" : ""}>
      <h4 className="fw-bold mb-2">Create New Password</h4>

      <p className="text-muted mb-4">
        Your password must be different from previously used passwords
      </p>

      <TextInput
        type="password"
        label="New Password"
        placeholder="Enter new password"
        value={password}
        onChange={(e) => {
          const value = e.target.value;
          setPassword(value);
          validate(value, confirmPassword);
        }}
        icon={lock}
        hidePassword
      />

      <TextInput
        type="password"
        label="Confirm Password"
        placeholder="Confirm password"
        value={confirmPassword}
        onChange={(e) => {
          const value = e.target.value;
          setConfirmPassword(value);
          validate(password, value);
        }}
        icon={Confirmlock}
        hidePassword
      />

      {hasError && <div className="text-danger mb-3">{error}</div>}

      <Button
        fullWidth
        variant={hasError ? "danger" : "primary"}
        onClick={handleReset}
        disabled={
          loading ||
          UIUtils.nullOrEmpty(password) ||
          UIUtils.nullOrEmpty(confirmPassword) ||
          hasError
        }
      >
        {loading ? "Please wait..." : "Reset Password"}
      </Button>
    </Card>
  );
};

export default CreateNewPassword;