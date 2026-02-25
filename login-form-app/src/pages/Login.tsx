import { use, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import Card from "../components/Card";
import CheckBox from "../components/CheckBox";
import "../css/Login.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { resetFlow } from "../slice/reset/resetSlice";
import { resetPasswordFlow } from "../slice/password/passwordSlice";

const Login = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const dispatch = useDispatch();
  const reset = useSelector((state: RootState) => state.password);

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    console.log("reset.password -> ",reset.password);
    
    if(reset.password === password){
      alert("Login successful!");
      navigate(`/home/${userName}`)
    }else{
      alert("Login Failed! \n\n Invalid Credentials!");
    }
  };

  useEffect(() =>{
    dispatch(resetFlow());
    dispatch(resetPasswordFlow());
  },[])
 

  return (
    <Card >
      <div className={"animate-fade-in"}>


      <h3 className="mb-4 fw-bold">Login</h3>
  
      <form onSubmit={handleSubmit} className="px-2">
        <TextInput
          label="Username"
          type="text"
          placeholder="Enter username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
          
        />
  
        <TextInput
          label="Password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          hidePassword
        />
  
        <div className="mb-3 mt-2">
          <CheckBox
            id="rememberMe"
            label="Remember me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
        </div>
  
          <div className="text-center mb-4">
          <Link
            to="/forgot-password"
            className="text-decoration-none text-primary"
          >
            Forgot Password?
          </Link>
        </div>
  
        <Button type="submit" variant="primary" fullWidth disabled={!(userName && password)}>
          Login
        </Button>
      </form>
      </div>
    </Card>
  );
};

export default Login;


