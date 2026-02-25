import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

import Button from "../components/Button";
import Card from "../components/Card";
import ResetInput from "../components/ResetInput";

import mailIcon from "../assets/mail.png";
import phoneIcon from "../assets/phone-x.png";
import { UIUtils } from "../utilities/UIUtils";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

const ResetPassword = () => {
  const method = useSelector((state: RootState) => state.reset.resetMethod);
  const navigate = useNavigate();

  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const isEmail = method === "email";

  const getValidationError = (input: string): string => {
    if (!input.trim()) {
      return isEmail ? "Email is required" : "Phone number is required";
    }

    if (isEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input)) {
        return "Please enter a valid email address";
      }
    } else {
      const mobileRegex = /^[1-9]\d{9}$/;
      if (!mobileRegex.test(input)) {
        return "Please enter a valid 10-digit mobile number";
      }
    }

    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    setValue(inputValue);
    setError(getValidationError(inputValue));
  };

  const handleSendOtp = () => {
    const validationError = getValidationError(value);
    setError(validationError);

    if (!validationError) {
      navigate(`/verification/${method}`);
    }
  };

  return (
    <Card>
      <h4 className="fw-bold mb-3">Reset Password</h4>

      <p className="text-muted mb-4">
        {isEmail
          ? "Enter your email, we will send a verification code"
          : "Enter your phone number, we will send a verification code"}
      </p>

      <ResetInput
        key={isEmail ? "email" : "mobile"}
        type={isEmail ? "email" : "number"}
        label={isEmail ? "Email" : "Mobile Number"}
        placeholder={
          isEmail ? "Enter your email" : "Enter your 10-digit phone number"
        }
        value={value}
        onChange={handleChange}
        icon={isEmail ? mailIcon : phoneIcon}
        required
        errMsg={error}
      />

      <Button
        fullWidth
        disabled={UIUtils.nullOrEmpty(value) || !UIUtils.nullOrEmpty(error)}
        onClick={handleSendOtp}
      >
        Send OTP
      </Button>
    </Card>
  );
};

export default ResetPassword;
