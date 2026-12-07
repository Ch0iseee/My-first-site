const input=document.querySelector("#task");
const button=document.querySelector("#add-button");
const list=document.querySelector("#task-list");
const form=document.querySelector("form");
const count=document.querySelector("#count");
const emptyMessage=document.querySelector("#empty-message");

function saveTasks(){
    const tasks = [];

    list.querySelectorAll("li").forEach(function(item){
        tasks.push({
            text:item.querySelector("span").textContent,
            done: item.classList.contains("done")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
    const saved = localStorage.getItem("tasks");
    if (saved===null) {
        return;
    }

    list.innerHTML = "";
    JSON.parse(saved).forEach(function (task){
        createTask(task.text, task.done);
    });
}

function updateStatus() {
    const total = list.querySelectorAll("li").length;
    const done = list.querySelectorAll("li.done").length;

    count.textContent="Задач: "+ total + "выполнено:" + done;
    emptyMessage.hidden=total >0;
}

function createTask(text, done) {
    const item = document.createElement("li");
    if (done) {
        item.classList.add("done");
    }

const textElement = document.createElement ("span");
textElement.textContent = text;

const deleteButton=document.createElement("button");
deleteButton.type = "button";
deleteButton.textContent = "Удалить";
deleteButton.addEventListener("click", function (){
    item.remove();
    saveTasks();
    updateStatus();
});

item.append(textElement, deleteButton);
list.append(item);
}

form.addEventListener("submit", function(event) {
event.preventDefault();
button.click();
});

button.addEventListener("click", function() {
    const text = input.value.trim();

    if (text==="") {
        return;
    }

    createTask(text,false);
    saveTasks();
    input.value = "";
    input.focus();
    updateStatus();
});

list.addEventListener("click", function(event) {
    if (event.target.tagName !=="SPAN"){
        return;
    }

    event.target.parentElement.classList.toggle("done");
    saveTasks();
    updateStatus();
})
loadTasks();
updateStatus();