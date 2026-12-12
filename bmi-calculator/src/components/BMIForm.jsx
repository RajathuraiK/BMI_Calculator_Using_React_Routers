
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BMIForm() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (
      height === "" ||
      weight === "" ||
      !Number.isFinite(h) ||
      !Number.isFinite(w) ||
      h <= 0 ||
      w <= 0
    ) {
      setError("Please enter valid height and weight.");
      return;
    }

    if (h < 50 || h > 250 || w < 2 || w > 500) {
      setError("Please enter realistic height and weight values.");
      return;
    }

    navigate(`/result?height=${h}&weight=${w}`);
  };

  return (
    <div className="container">
      <h1>Calculate Your BMI</h1>

      <form onSubmit={calculateBMI}>
        <label>Height (in cm)</label>

        <input
          type="number"
          placeholder="Enter your height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          step="any"
        />

        <label>Weight (in kg)</label>

        <input
          type="number"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          step="any"
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Calculate BMI
        </button>
      </form>
    </div>
  );
}

export default BMIForm;
