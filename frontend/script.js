async function predictSpam() {

    const message = document.getElementById("message").value;

    const resultElement = document.getElementById("result");

    resultElement.innerText = "Predicting...";

    const response = await fetch("http://127.0.0.1:8000/predict", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            text: message
        })
    });

    const data = await response.json();

    resultElement.innerText = data.prediction;

    if (data.prediction === "Spam") {

        resultElement.className = "spam";

    } else {

        resultElement.className = "not-spam";
    }
}

function loadSample(element) {

    document.getElementById("message").value =
        element.innerText;
}