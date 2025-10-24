import React, { useState } from "react";
import Button from "../../atoms/Button";
import Input from "../../input/Input";
import "./Loginpage.css";

const Loginpage = () => {
  const [name, setName] = useState("");
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  console.log(name);
  const handleLogin = () => {
    Login(name);
  };
  return (
    <div className="login-container">
      <div className="login-form-left-container">
        <h3>Go Finance</h3>
        <p>The most popular peer to peer lending at SEA</p>
        <div>
          <Button
            onClick={() => alert("Welcome to Go Finance")}
            className="login-read-more-button"
          >
            Read More
          </Button>
        </div>
      </div>
      <div className="login-form-right-container">
        <div>
          <h3>Hello Again!</h3>
          <p>Welcome Back</p>
        </div>
        <div className="login-form">
          <Input
            className="login-email"
            type="text"
            placeholder="✉ Email address"
          />
          <Input
            className="login-password"
            type="password"
            placeholder="ꗃ password"
          />
        </div>
        <Button
          onClick={() => alert("logged in")}
          className="login-read-more-button"
        >
          Login
        </Button>
        <div className="login-forgot-password"></div>
        <p>Forgot password</p>
      </div>
    </div>
  );
};
export default Loginpage;
