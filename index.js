const guessInput = document.querySelector("#guessInput");
const guessBtn = document.querySelector("#guessBtn");
const result = document.querySelector("#resultAnswer");

let answer = Math.floor(Math.random() * 6);

let lives = 3;

function displayLives(){
    document.querySelector("#lives").textContent = `Lives: ${lives}`;
}

function guessTheNumber(){

    const input = Number(guessInput.value);

    if(input > 5 || input <= 0){
        result.textContent = `Invalid Input please try again 1-5 only`;
    }

    else if(input === answer){
        result.textContent = `You won ${input}`;
    }else if(input > answer){
        --lives
        displayLives();
        result.textContent = `Too high ${input}`;
    }else{
        --lives
        displayLives();
        result.textContent = `Too low ${input}`;
    }
}



guessBtn.addEventListener("click" , () => guessTheNumber());