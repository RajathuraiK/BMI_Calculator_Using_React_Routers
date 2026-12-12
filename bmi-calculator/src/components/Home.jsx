
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container home">
      <h1>BMI Calculator</h1>

      <p>
        Welcome to the Body Mass Index Calculator.
        Calculate your BMI and understand your
        weight category using your height and weight.
      </p>

      <button onClick={() => navigate("/bmi")}>
        Calculate Your BMI
      </button>
    </div>
  );
}

export default Home;
