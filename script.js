const DATA_URL = "./countries-dataset.json";

const startBtn = document.getElementById("startBtn");
const gameDiv = document.getElementById("game");
const scoreText = document.getElementById("score");
const resultText = document.getElementById("result");

const leftImg = document.getElementById("leftImg");
const rightImg = document.getElementById("rightImg");

const leftName = document.getElementById("leftName");
const rightName = document.getElementById("rightName");

const leftStat = document.getElementById("leftStat");
const rightStat = document.getElementById("rightStat");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let countries = [];
let score = 0;
let leftCountry = null;
let rightCountry = null;

function formatNumber(value) {
    return new Intl.NumberFormat("en-US").format(value);
}

function isValidCountry(country) {
    return (
        country &&
        typeof country.name === "string" &&
        country.name.trim().length > 0 &&
        typeof country.code === "string" &&
        country.code.length === 2 &&
        typeof country.population === "number" &&
        country.population > 0 &&
        typeof country.area === "number" &&
        country.area > 0
    );
}

function countryCodeToFlagUrl(code) {
    if (!code || typeof code !== "string" || code.length !== 2) {
        return "";
    }

    return `https://flagcdn.com/w160/${code.toLowerCase()}.png`;
}

function getRandomCountry(excludeCodes = []) {
    const available = countries.filter(country => !excludeCodes.includes(country.code));

    if (available.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(Math.random() * available.length);
    return available[randomIndex];
}

function renderCards() {
    leftImg.src = countryCodeToFlagUrl(leftCountry.code);
    rightImg.src = countryCodeToFlagUrl(rightCountry.code);

    leftImg.alt = `${leftCountry.name} flag`;
    rightImg.alt = `${rightCountry.name} flag`;

    leftName.textContent = leftCountry.name;
    rightName.textContent = rightCountry.name;

    leftStat.textContent = `Population: ${formatNumber(leftCountry.population)}`;
    rightStat.textContent = "Population: ?";

    scoreText.textContent = `Score: ${score}`;
}

function enableButtons() {
    leftBtn.disabled = false;
    rightBtn.disabled = false;
}

function disableButtons() {
    leftBtn.disabled = true;
    rightBtn.disabled = true;
}

function revealRightPopulation() {
    rightStat.textContent = `Population: ${formatNumber(rightCountry.population)}`;
}

function startGame() {
    score = 0;
    resultText.textContent = "";
    resultText.className = "";

    leftCountry = getRandomCountry();
    rightCountry = getRandomCountry([leftCountry.code]);

    if (!leftCountry || !rightCountry) {
        resultText.textContent = "Not enough country data to start the game.";
        resultText.className = "wrong";
        return;
    }

    renderCards();
    enableButtons();

    gameDiv.style.display = "block";
    startBtn.style.display = "none";
}

function goToNextRound() {
    leftCountry = rightCountry;
    rightCountry = getRandomCountry([leftCountry.code]);

    if (!rightCountry) {
        resultText.textContent = "No more valid countries found.";
        resultText.className = "wrong";
        disableButtons();
        startBtn.textContent = "Play Again";
        startBtn.style.display = "block";
        return;
    }

    renderCards();
    enableButtons();
}

function handleGuess(chosenSide) {
    disableButtons();
    revealRightPopulation();

    const leftPopulation = leftCountry.population;
    const rightPopulation = rightCountry.population;

    const chosenCountry = chosenSide === "left" ? leftCountry : rightCountry;
    const isTie = leftPopulation === rightPopulation;

    let isCorrect = false;

    if (isTie) {
        isCorrect = true;
    } else if (leftPopulation > rightPopulation) {
        isCorrect = chosenCountry.code === leftCountry.code;
    } else {
        isCorrect = chosenCountry.code === rightCountry.code;
    }

    if (isCorrect) {
        score++;
        scoreText.textContent = `Score: ${score}`;

        if (isTie) {
            resultText.textContent = "Correct! It's a tie — both countries have the same population.";
        } else {
            const higherCountry = leftPopulation > rightPopulation ? leftCountry : rightCountry;
            resultText.textContent = `Correct! ${higherCountry.name} has the higher population.`;
        }

        resultText.className = "correct";

        setTimeout(() => {
            resultText.textContent = "";
            resultText.className = "";
            goToNextRound();
        }, 1200);
    } else {
        const higherCountry = leftPopulation > rightPopulation ? leftCountry : rightCountry;
        resultText.textContent = `Wrong! ${higherCountry.name} has the higher population. Final score: ${score}`;
        resultText.className = "wrong";

        startBtn.textContent = "Play Again";
        startBtn.style.display = "block";
    }
}

async function loadCountries() {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
        throw new Error(`Failed to load country dataset: ${response.status}`);
    }

    const data = await response.json();
    countries = data.filter(isValidCountry);

    console.log(`Loaded ${countries.length} valid countries.`);
}

leftBtn.addEventListener("click", () => handleGuess("left"));
rightBtn.addEventListener("click", () => handleGuess("right"));
startBtn.addEventListener("click", startGame);

(async function init() {
    try {
        await loadCountries();
    } catch (error) {
        console.error(error);
        resultText.textContent = "Could not load country data.";
        resultText.className = "wrong";
    }
})();