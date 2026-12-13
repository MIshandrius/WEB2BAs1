const express = require('express');
const app = express();
const port = 3000;

// middleware
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/main.html');
});

app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    const heightcm = height * 0.01;

    if(weight <= 0 || height <= 0) {
        return res.status(400).json({ error: "Weight and height must be positive numbers." });
    }
    
    const bmi = weight / (heightcm * heightcm);

    console.log("Weight:", weight);
    console.log("Height:", heightcm);
    console.log("Calculated BMI:", bmi);

    let category;

    if(bmi < 18.5) {
        category = "Underweight";
    } 
    else if(bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight";
    } 
    else if(bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
    } 
    else {
        category = "Obesity";
    }

    res.json({
      bmi: bmi.toFixed(1),
      category: category
    });
});

app.listen(port, () => {
  console.log(`Server running: http://localhost:${port}`);
});
