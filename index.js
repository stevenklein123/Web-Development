const inputNumber = document.querySelector("#inputNumber");
const result = document.querySelector("#result");
const checkBtn = document.querySelector("#checkBtn");

function isEven(num){

    if(isNaN(num)){
        result.textContent = "Result: Invalid Input please number only.";
        return;
    }

    const res = num % 2== 0 ? result.textContent = `Result: ${num} is even` 
                            : result.textContent = `Result: ${num} is odd`;
    return res;
}

checkBtn.addEventListener('click',()=>{
    isEven(parseInt(inputNumber.value));
})

