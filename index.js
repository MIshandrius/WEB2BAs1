const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

// middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'main.html'));
});

app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    const heightcm = height * 0.01;

    if(!req.body.weight || !req.body.height || !Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
      return res.status(400).json({ 
        error: "Invalid input. Please enter valid weight and height values." 
      });
    }
    
    const bmi = weight / (heightcm * heightcm);

    console.log("Weight:", weight);
    console.log("Height:", heightcm);
    console.log("Calculated BMI:", bmi);

    let category;

    if(bmi < 18.5) {
        category = "Underweight";
    } 
    else if(bmi <= 24.9) {
        category = "Normal weight";
    } 
    else if(bmi <= 29.9) {
        category = "Overweight";
    } 
    else {
        category = "Obese";
    }

    res.json({
      bmi: bmi.toFixed(1),
      category: category
    });
});

app.listen(port, () => {
  console.log(`Server running: http://localhost:${port}`);
});
