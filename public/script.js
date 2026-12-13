const form = document.getElementById('bmiForm');
const result = document.getElementById('result');

const calculateBtn = document.getElementById('submit');
const resetBtn = document.getElementById('resetButton');


form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

    calculateBtn.disabled = true;
    resetBtn.disabled = true;
    calculateBtn.textContent = "Calculating...";

    try{
        const response = await fetch("/calculate-bmi", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                weight: weight,
                height: height
            })
        });

        const data = await response.json();
      
        if(!response.ok) {
            result.textContent = data.error;
            result.className = "error";
            return;
        };

        result.textContent = `Your BMI is ${data.bmi} (${data.category})`;

        result.className = data.category.toLowerCase().replace(" ", "-"); 

    }

    catch(error) {
        console.error("Error calculating BMI:", error);
        result.textContent = "An error occurred while calculating BMI.";
        result.className = "error";
    }

    finally{
        calculateBtn.disabled = false;
        resetBtn.disabled = false;
        calculateBtn.textContent = "Calculate BMI";
    }

});

form.addEventListener('reset', () => {
    result.textContent = "";
    result.className = "";
});

