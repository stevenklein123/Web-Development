let count = 0;

function updatedCount(){
    document.getElementById("count").innerHTML = count;
}

function addCount(){
    count++;
    updatedCount();
}

function differenceCount(){
    count--;
    updatedCount();
}

function resetFunc(){
    count = 0;
    updatedCount();
}
