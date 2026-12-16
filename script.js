const input = document.querySelector("#input");
const add = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
console.log(tasks);

function saveTask(){
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

add.addEventListener("click", addTask);
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

function renderTask(){

    taskList.innerHTML = "";
    
    tasks.forEach((task) => {

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = task.text;

    
    li.classList.toggle("completed" , task.completed);


    const btnDiv = document.createElement("div");
    const DoneBtn = document.createElement('button');
    const deleteBtn = document.createElement("button");

    DoneBtn.textContent = "Done";
    deleteBtn.textContent = "Delete";

    DoneBtn.addEventListener("click",doneTask);
    deleteBtn.addEventListener('click',deleteTask);

    function doneTask(){
        task.completed = !task.completed;

        renderTask();
        saveTask();
    }
    function deleteTask(){

        tasks = tasks.filter((t) =>{
            return(t.id !== task.id);
        });

        renderTask();
        saveTask();
    }



    taskList.append(li);
    li.append(span);
    btnDiv.append(DoneBtn);
    btnDiv.append(deleteBtn);
    li.append(btnDiv);

    });


    
}

function addTask() {

    let inputText = input.value.trim();

    if (inputText === "") {
        alert("Please enter a task!");
        return;
    }
    const newTask = {
        id:Date.now(),
        text: inputText,
        completed: false
    };

    tasks.push(newTask);

    renderTask();
    saveTask();
    
    input.value = "";
}

renderTask();
