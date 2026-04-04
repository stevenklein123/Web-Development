const scoreHuman = document.querySelector("#scoreHuman");
const scoreComputer = document.querySelector("#scoreComputer");
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
const humChoose = document.querySelector("#humChoose");
const comChoose = document.querySelector("#comChoose");
const result = document.querySelector(".result");

let humScore = 0;
let comScore = 0;
const choices = ["Rock", "Paper", "Scissors"];

function playGame(playerChoice) {
    const computerPick = choices[Math.floor(Math.random() * choices.length)];

    humChoose.textContent = `You Choose: ${playerChoice}`;
    comChoose.textContent = `Computer Choose: ${computerPick}`;

    if (playerChoice === computerPick) {
        result.textContent = "Result: Draw 🤝";
    } else if (
        (playerChoice === choices[0] && computerPick === choices[2]) ||
        (playerChoice === choices[1] && computerPick === choices[0]) ||
        (playerChoice === choices[2] && computerPick === choices[1])
    ) {
        result.textContent = "Result: You Win 🎉";
        humScore++;
    } else {
        result.textContent = "Result: You Lose 😢";
        comScore++;
    }

    scoreHuman.textContent = `Player: ${humScore}`;
    scoreComputer.textContent = `Computer: ${comScore}`;
}

rock.addEventListener("click", () => playGame(choices[0]));
paper.addEventListener("click", () => playGame(choices[1]));
scissors.addEventListener("click", () => playGame(choices[2]));