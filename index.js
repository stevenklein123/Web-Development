const input = document.querySelector("#input");
const btnAdd = document.querySelector("#btnAdd");
const list = document.querySelector("#list");

function addTask(){
    const li = document.createElement("li");
    li.textContent = input.value;

    if(input.value === ""){
        const message = document.createElement("h3");
        message.innerHTML = "Invalid please try again";
        message.id = "message-error"
        document.body.append(message);
        return;
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "15px";
    deleteBtn.addEventListener('click',() => deleteTask(li));

    const updateBtn = document.createElement("button");
    updateBtn.textContent = "Update";
    updateBtn.style.marginLeft = "15px";
    updateBtn.addEventListener("click" , ()=> updateTask(li));


    list.append(li);
    li.append(deleteBtn);
    li.append(updateBtn);

    input.value = "";

}

function deleteTask(Task){
    Task.remove();
}

function updateTask(task){
    const newTxt = prompt("Enter new text");

    if(newTxt && newTxt.trim() !== ""){
        task.firstChild.textContent = newTxt;
    }
}

btnAdd.addEventListener('click', addTask);