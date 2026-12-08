document.addEventListener("DOMContentLoaded", function() {
// set up constants and variables
    const generateButton = document.getElementById("generate-first-button");
    
    const areaCodeDisplay = document.getElementById("generated-area");
    const prefixDisplay = document.getElementById("generated-prefix");
    const lineNumberDisplay = document.getElementById("generated-lineNumber");
    const finalPhoneNumberDisplay = document.getElementById("final-phone-number");
    
    const numberDisplays = [
        areaCodeDisplay,
        prefixDisplay,
        lineNumberDisplay
    ];

    const countdownDisplay = document.getElementById("countdown");
    const calculateButton = document.querySelector(".calculate-button");
    const restartButton = document.querySelector(".restart-button");
    const nextNumberButton = document.querySelector(".next-number-button");

    const userNumberInput = document.getElementById("user-number");
    const additionToggle = document.getElementById("addition");
    const subtractionToggle = document.getElementById("subtraction");

    const infoBox = document.getElementById("info-box");
    const easyModeBox = document.getElementById("easy-mode-box");
    const easyModeToggle = document.getElementById("easy-mode");

    let countdownInterval = null;
    let timeLeft = 20;
    let timerStarted = false;
    let currentStage = 0;
    let currentNumber = 0;
    let restartCount = 0;
    let roundOver = false;

// initial page
    infoBox.hidden = true;
    easyModeBox.hidden = true;
    countdownDisplay.hidden = true;
    calculateButton.hidden = false;
    nextNumberButton.hidden = true;

// setting up random number generation function. had to change my approach because I didnt have it set up well for the different stages.
// I initially had this stuff inside the generateNumber event, but it wasn't working well once I got to the next stage so I had to pivot
    function generateRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

        function generateNumber(stage) {
        if (stage === 0) {
            return generateRandomNumber(1, 999);
        } else if (stage === 1) {
            return generateRandomNumber(1, 999);
        } else if (stage === 2) {
            return generateRandomNumber(1, 9999);
        }
    }

    function displayCurrentNumber() {
        if (currentStage === 0) {
            areaCodeDisplay.textContent = String(currentNumber).padStart(3, "0");
            prefixDisplay.textContent = "";
            lineNumberDisplay.textContent = "";
        } else if (currentStage === 1) {
            prefixDisplay.textContent = String(currentNumber).padStart(3, "0");
            lineNumberDisplay.textContent = "";
        } else if (currentStage === 2) {
            lineNumberDisplay.textContent = String(currentNumber).padStart(4, "0");
        }
    }


    //countdown
    function startCountdown() {
        clearInterval(countdownInterval);
        roundOver = false;
        countdownDisplay.hidden = false;
        timeLeft = easyModeToggle.checked ? 30 : 20; //time left based on if easy mode is toggled on or off
        countdownDisplay.textContent = timeLeft;
        timerStarted = true;

        countdownInterval = setInterval(function() {
            timeLeft--;
            //what happens when the timer reaches 0
            if (timeLeft <= 0){
                clearInterval(countdownInterval);
                countdownInterval = null;
                timeLeft = 0;
                roundOver = true;
                countdownDisplay.textContent = "TIME'S UP!";
                
                calculateButton.hidden = true;
                nextNumberButton.hidden = true;
            } else {
                countdownDisplay.textContent = timeLeft;
            }
        }, 1000);
    }

//reset user input box function, used when the user clicks calculate, restart, or next number
    function resetInput() {
        userNumberInput.value = "";
        additionToggle.checked = true;
    }

//when generate first number button is clicked
    generateButton.addEventListener("click", function () {

        if (timerStarted) return;
        currentStage = 0;
        currentNumber = generateNumber(currentStage);
        displayCurrentNumber();
        generateButton.hidden = true;
        nextNumberButton.hidden = false;
        startCountdown();
    });

//calcutlations
    calculateButton.addEventListener("click", function () {

        if (roundOver || !timerStarted) return;
        const userNumber = Number(userNumberInput.value);
        if (userNumberInput.value.trim() === "") return;

        if (additionToggle.checked) {
            currentNumber += userNumber;
        } else if (subtractionToggle.checked) {
            currentNumber -= userNumber;
        }

        displayCurrentNumber();
        resetInput();
    });

//generate next number/ dial number is clicked
    nextNumberButton.addEventListener("click", function () {

        if (roundOver) return;

        if (currentStage === 2) {
            clearInterval(countdownInterval);
            countdownInterval = null;


            const fullPhoneNumber =
                areaCodeDisplay.textContent + "-" +
                prefixDisplay.textContent + "-" +
                lineNumberDisplay.textContent;

            finalPhoneNumberDisplay.textContent = fullPhoneNumber;
            return;
        }

        clearInterval(countdownInterval);
        countdownInterval = null;

        currentStage++;
        currentNumber = generateNumber(currentStage);
        displayCurrentNumber();

        resetInput();
        startCountdown();

        if (currentStage === 2) {
            nextNumberButton.textContent = "DIAL THE NUMBER";
        }

    });

//if restart button is clicked
    restartButton.addEventListener("click", function () {

        clearInterval(countdownInterval);
        countdownInterval = null;
        timerStarted = false;
        roundOver = false;
        timeLeft = 20;
        currentStage = 0;
        currentNumber = 0;

        areaCodeDisplay.textContent = "";
        prefixDisplay.textContent = "";
        lineNumberDisplay.textContent = "";
        finalPhoneNumberDisplay.textContent = "";


        countdownDisplay.hidden = true;
        countdownDisplay.textContent = "";

        generateButton.hidden = false;
        calculateButton.hidden = false;
        nextNumberButton.hidden = true;
        nextNumberButton.textContent = "Generate next number";

        resetInput();
        restartCount++;
        if (restartCount >= 3) {
            infoBox.hidden = false;
            easyModeBox.hidden = false;
        }

    });


//end of DOMContentLoaded, dont touch this or else you will get rlly confused again
})