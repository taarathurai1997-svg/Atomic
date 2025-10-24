import React from "react";
import "./Registerpage.css";
import Input from "../../input/Input";
import Button from "../../atoms/Button";
import Label from "../../label/Label";

const Register = () => {
  return (
    <>
      <div className="register-container">
        <div className="register-right-container">
          <h3>Create an Account</h3>
          <p>Join now to streamline your experience from day one</p>
          <div className="register-form">
            <label htmlFor="Name" className="register-name-label" children="Name"/>
            <Input
              className="register-name"
              type="text"
              placeholder=""
              name="input"
            />
            <label htmlFor="Email" className="register-email-label" children="Email"/>
            <Input
              className="register-email"
              type="text"
              placeholder=""
              name="input"
            />
            <label htmlFor="Password" className="register-password-label" children="Password"/>
            <Input
              className="password"
              type="password"
              placeholder="Password"
              name="password"
            />
            <label htmlFor="Confirm Password" className="register-confirm-password-label" children="Confirm Password"/>
            <Input
              className="register-confirm-password"
              type="password"
              placeholder="confirm Password"
              name="password"
            />

            <div>
              <Button
                onClick={() => alert("Register Sucessfully!")}
                className="register-button"
              >
                Register
              </Button>
            </div>
            <div className="seperator-container">
              <div className="seperator"></div>
            <p>Or Register with</p>
              <div className="seperator"></div>
            </div>
            

            <div>
              <Button
                onClick={() => alert("Login with Google")} className="Google-button">Google</Button>
                <Button
                onClick={() => alert("Login with Apple")} className="Apple-button">Apple</Button>
            </div>
            <p>Already have an Account?<a href="Loginpage" className="signin-link">Sign in</a></p>
            
          </div>
        </div>

        <div className="register-left-container">
          <h2>Effortlessly manage your team and operations.</h2>
          <p>Log in to access your CRM dashboard and mange your team</p>
         
        </div>
      </div>
    </>
  );
};

export default Register;