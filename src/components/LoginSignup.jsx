import React, { useState } from "react";
import "./LoginSignup.css";

import email_icon from "../Assets/email.png";
import password_icon from "../Assets/padlock.png";
import user_icon from "../Assets/user.png";

const LoginSignup = () => {
  const [action, setAction] = useState("Sign Up");

  return (
    <div className="container">

      <div className="header">
        <h1 className="text">{action}</h1>
        <div className="underline"></div>
      </div>

      <div className="inputs">

        {action === "Sign Up" && (
          <div className="input">
            <img src={user_icon} alt="User" />

            <input
              type="text"
              placeholder="Enter your name"
            />
          </div>
        )}

        <div className="input">
          <img src={email_icon} alt="Email" />

          <input
            type="text"
            placeholder="Enter your email"
          />
        </div>

        <div className="input">
          <img src={password_icon} alt="Password" />

          <input
            type="text"
            placeholder="Enter your password"
          />
        </div>

      </div>

      {action === "Login" && (
        <div className="forgot-password">
          Forgot Password? <span>Click Here</span>
        </div>
      )}

      <div className="submit-container">

        <button
          className={action === "Sign Up" ? "submit" : "submit gray"}
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </button>

        <button
          className={action === "Login" ? "submit" : "submit gray"}
          onClick={() => setAction("Login")}
        >
          Login
        </button>

      </div>

    </div>
  );
};

export default LoginSignup;