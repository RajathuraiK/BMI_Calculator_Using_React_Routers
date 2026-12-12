
import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function Result() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const height = Number(searchParams.get("height"));
  const weight = Number(searchParams.get("weight"));

  const valid =
    Number.isFinite(height) &&
    Number.isFinite(weight) &&
    height >= 50 && height <= 250 &&
    weight >= 2 && weight <= 500 &&
    searchParams.has("height") &&
    searchParams.has("weight");

  if (!valid) {
    return (
      <div className="container">
        <h2>Invalid or missing data</h2>

        <button onClick={() => navigate("/bmi")}>
          Go to Calculator
        </button>
      </div>
    );
  }

  // Convert centimetres into metres
  const heightInMetres = height / 100;

  // Calculate BMI
  const bmi = weight / (heightInMetres ** 2);

  // Determine BMI category
  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="container result">
      <h1>Your BMI Result</h1>

      <h2>{bmi.toFixed(2)}</h2>

      <h3>{category}</h3>

      <p>Height: {height} cm</p>
      <p>Weight: {weight} kg</p>

      <button onClick={() => navigate("/bmi")}>
        Calculate Again
      </button>

      <button onClick={() => navigate("/")}>
        Home
      </button>
    </div>
  );
}

export default Result;
