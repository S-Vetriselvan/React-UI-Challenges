import { useNavigate, useParams } from "react-router-dom";
import Card from "../components/Card";
import StatusMessage from "../components/StatusMessage";
import successIcon from "../assets/VectorSuccess.png";
import errorIcon from "../assets/x-circle.png";
import passSuccess from "../assets/Group 1022.png";
import passError from "../assets/VectorErr.png";
import { useDispatch } from "react-redux";
import { resetFlow } from "../slice/reset/resetSlice";

const StatusPage = () => {
  const dispatch = useDispatch();
  const { type, context } = useParams();
  const navigate = useNavigate();

  const isSuccess = type === "success";
  const isError = type === "error";

  const shadow = isSuccess
    ? "rgba(25, 135, 84, 0.25)"
    : "rgba(220, 53, 69, 0.25)";

  const messages: Record<string, { success: string; error: string }> = {
    otp: {
      success: "OTP Verified Successfully",
      error: "OTP Authentication failed",
    },
    password: {
      success: "Password Update Successfully",
      error: "Password update failed",
    },
  };

  const subMessages: Record<string, { success: string; error: string }> = {
    otp: {
      success: "Click Continue to reset your password",
      error: "Please try again",
    },
    password: {
      success:
        "Password changed successfully, you can login again with new password.",
      error: "Please try again",
    },
  };

  const message =
    messages[context || "otp"][isSuccess ? "success" : "error"];

  const subMessage =
    subMessages[context || "otp"][isSuccess ? "success" : "error"];

  const buttonText =
    context === "password" && isSuccess
      ? "Login Again"
      : isSuccess
      ? "Continue"
      : "Try Again";

  const handleAction = () => {
    if (context === "otp") {
      if(isSuccess){
        navigate("/create-new-password")
      }else{
        dispatch(resetFlow())
        navigate("/forgot-password");

      }
    } else if (context === "password") {
      if(isSuccess){
        navigate("/login")
      } else{
        dispatch(resetFlow())
        navigate("/forgot-password")
      }    
     }
  };

  return (
    <Card shadow={shadow}>
      <StatusMessage
        iconSrc={isSuccess ? context == "password" ? passSuccess :  successIcon : isError ?  context == "password" ? passError : errorIcon : ""}
        type={isSuccess ? "success" : isError ? "error" : ""}
        title={isSuccess ? "SUCCESS!" : isError ? "ERROR!" : ""}
        message={message}
        subMessage={subMessage}
        buttonText={buttonText}
        onAction={handleAction}
      />
    </Card>
  );
};

export default StatusPage;