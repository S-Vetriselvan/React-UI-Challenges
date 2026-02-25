import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { verifyOtp } from "../slice/reset/resetSlice";

import Card from "../components/Card";
import Button from "../components/Button";
import OtpInput from "../components/OtpInput";
import SingleDigitInput from "../components/SingleDigitInput";
import Loader from "../components/Loader";

const Verification = () => {
  const { method } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { loading, authStatus, resetMethod } = useSelector(
    (state: RootState) => state.reset
  );

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [code, setCode] = useState("");

  const isEmail = method === "email";
  const isDisabled = isEmail ? otp.some((digit) => digit === "") : !code.trim();

  useEffect(() => {
    console.log("verifyOtp authStatus--> ",authStatus)
    if (authStatus === "success") {
      navigate("/status/success/otp");
    } else if (authStatus === "failed") {
      navigate("/status/error/otp");
    }
  }, [authStatus, navigate]);

  const handleContinue = () => {
    if (loading || isDisabled) return;

    const otpValue = isEmail ? otp.join("") : code;
    dispatch(verifyOtp({ otp: otpValue, resetMethod: resetMethod || "email" }));
  };

  const renderResend = () => (
    <div className="text-center m-4">
      <Link className="text-decoration-none text-success" to="#">
        Resend Code
      </Link>
    </div>
  );

  return (
    <Card>
      {loading ? (
        <div className="text-center">
          <Loader size={100} description="Verifiying OTP...."/>
        </div>
      ) : (
        <div>
          <h4 className="fw-bold mb-3">
            {isEmail ? "Verification Code" : "Approve Password Reset Request"}
          </h4>

          <p className="text-muted mb-4">
            {isEmail
              ? "Enter the verification code that we have sent to your email"
              : "Open your mobile and enter the number shown to reset"}
          </p>

          {isEmail ? (
            <OtpInput otp={otp} setOtp={setOtp} />
          ) : (
            <SingleDigitInput value={code} onChange={setCode} />
          )}

          {!isEmail && renderResend()}
          <Button
            fullWidth
            variant="primary"
            onClick={handleContinue}
            disabled={isDisabled || loading}
          >
            {loading ? "Please wait..." : isEmail ? "Continue" : "Submit"}
          </Button>

          {isEmail && renderResend()}
        </div>
      )}
    </Card>
  );
};

export default Verification;