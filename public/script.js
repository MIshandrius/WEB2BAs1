const form = document.getElementById('bmi-form');
const result = document.getElementById('result');

form.addEventListener('submit', async (e) => {

    event.preventDefault();

    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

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

    
});

