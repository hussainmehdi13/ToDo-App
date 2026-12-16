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

let isEditting = false;

function renderTask(){

    taskList.innerHTML = "";
    
    tasks.forEach((task) => {

    const li = document.createElement("li");
    const span = document.createElement("span");
    const btnDiv = document.createElement("div");
    const icon = document.createElement("i")
    const DoneBtn = document.createElement('button');
    const deleteBtn = document.createElement("button");
    const editDiv = document.createElement("div");
    const editInput = document.createElement("input");
    const saveBtn = document.createElement("button");
    const cancelBtn = document.createElement("button");


    span.textContent = task.text;
    
    li.classList.toggle("completed" , task.completed);

    icon.setAttribute("class","fa-regular fa-pen-to-square")
    DoneBtn.textContent = "Done";
    deleteBtn.textContent = "Delete";

    DoneBtn.addEventListener("click",doneTask);
    deleteBtn.addEventListener('click',deleteTask);
    icon.addEventListener('click', editTask);

    function doneTask(){
        task.completed = !task.completed;

        saveTask();
        renderTask();
    }

    function deleteTask(){

        tasks = tasks.filter((t) =>{
            return(t.id !== task.id);
        });

        saveTask();
        renderTask();

    }

    function editTask(){

        if (isEditting){
            return;
        }

        isEditting = true;

        editInput.value = task.text;
        span.replaceWith(editInput);
        editInput.focus();

        saveBtn.textContent = "Save";
        cancelBtn.textContent = "Cancel";
        editDiv.append(saveBtn, cancelBtn);

        btnDiv.replaceWith(editDiv);

        saveBtn.addEventListener('click', saveEdit);
        editInput.addEventListener('keydown',(event) =>{
            if (event.key === "Enter"){
                saveEdit();
            }
            if (event.key === "Escape"){
                cancelEdit();
            }
        });
        cancelBtn.addEventListener('click', cancelEdit);


        function saveEdit(){

         let newText = editInput.value.trim();

         if (newText === ""){
             alert("Please enter a task!");
             editInput.focus();
             return;
         }

         task.text = newText;
     
         isEditting = false;
     
         saveTask();
         renderTask();
        }

        function cancelEdit(){
            isEditting = false;

            renderTask();
        }

    }



    taskList.append(li);
    li.append(span,btnDiv);
    btnDiv.append(icon, DoneBtn, deleteBtn);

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

    
    saveTask();
    renderTask();
    
    input.value = "";
}

renderTask();
