function displayTime(){
    const dateNow = new Date();
    const resultTime = document.querySelector("#clockTime");
    let hours = dateNow.getHours();
    let mins = dateNow.getMinutes();
    let seconds = dateNow.getSeconds();
    
    hours = hours < 10 ? "0" + hours : hours;
    mins = mins < 10 ? "0" + mins : mins;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    resultTime.textContent = `${hours}:${mins}:${seconds}`;
}

setInterval(displayTime,1000);