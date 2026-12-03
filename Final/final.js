document.addEventListener("DOMContentLoaded", function() {

    const generateButton = document.getElementById("generate-first-button");
    const areaCodeDisplay = document.getElementById("generated-area");
    const prefixDisplay = document.getElementById("generated-prefix");
    const lineNumberDisplay = document.getElementById("generated-lineNumber");
    
    const countdownDisplay = document.getElementById("countdown");
    const easyModeToggle = document.getElementById("easy-mode");
    const calculateButton = document.querySelector(".calculate-button");
    const restartButton = document.querySelector(".restart-button");

    let countdownInterval = null;
    let timeLeft = 15;
    let timerStarted = false;

    generateButton.addEventListener("click", function() {

        if (timerStarted) return;
        timerStarted = true;

        const areaCode = Math.floor(Math.random() * 1000);

        areaCodeDisplay.textContent =
            String(areaCode).padStart(3, "0");

        generateButton.hidden = true;

    //countdown
        timeLeft = easyModeToggle.checked ? 30 : 15;

        countdownDisplay.hidden = false;
        countdownDisplay.textContent = timeLeft;

        countdownInterval = setInterval(function() {

            timeLeft--;

            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                countdownDisplay.textContent = "TIMES UP!!! RESTART.";
            } else {
                countdownDisplay.textContent = timeLeft;
            }
        }, 1000);
    });

    calculateButton.addEventListener("click", function() {
        if (countdownInterval !== null) {
            clearInterval(countdownInterval);
            countdownInterval = null;
            countdownDisplay.hidden = true;

        }
    });

    //restart button
    restartButton.addEventListener("click", function() {
        clearInterval(countdownInterval);
        countdownInterval = null;
        timerStarted = false;

        areaCodeDisplay.textContent = "";
        prefixDisplay.textContent = "";
        lineNumberDisplay.textContent = "";

        document.querySelector("#calculated-area h2").textContent = "";
        document.querySelector("#calculated-prefix h2").textContent = "";
        document.querySelector("#calculated-lineNumber h2").textContent = "";

        countdownDisplay.hidden = true;
        countdownDisplay.textContent = "";
        generateButton.hidden = false;
        document.getElementById("user-number").value = "";
        document.getElementById("addition").checked = true;

    });
});