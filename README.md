# BMI_Calculator_Using_React_Routers

## Name: Rajathurai K
## Reg.no: 212225100036

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

### Home.jsx

```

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

```

### BMIForm.jsx

```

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

```

### Result.jsx

```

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

```


## OUTPUT

### Home

![alt text](output-01.png) 

### Input and Calculation

![alt text](output-02.png) 

### Result

![alt text](output-03.png)


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.