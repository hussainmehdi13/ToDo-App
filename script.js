const input = document.querySelector("#input");
const add = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

add.addEventListener("click", addTask);
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {

    let inputText = input.value.trim();

    if (inputText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = inputText;

    input.value = "";

    console.log("task added");

    const btnDiv = document.createElement("div");
    const DoneBtn = document.createElement('button');
    const deleteBtn = document.createElement("button");

    DoneBtn.textContent = "Done";
    deleteBtn.textContent = "Delete";

    DoneBtn.addEventListener("click",doneTask);
    deleteBtn.addEventListener('click',deleteTask);

    function doneTask(){
        li.classList.toggle("completed");
    }
    function deleteTask(){
        li.remove();
    }



    taskList.append(li);
    li.append(span);
    btnDiv.append(DoneBtn);
    btnDiv.append(deleteBtn);
    li.append(btnDiv);
    
     
}