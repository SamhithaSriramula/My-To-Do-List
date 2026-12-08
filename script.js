
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks()
{
    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(function(task, index)
    {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = task.name;

        if (task.completed)
        {
            span.classList.add("completed");
        }

        span.onclick = function()
        {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        };

        let btn = document.createElement("button");
        btn.innerText = "Delete";

        btn.onclick = function()
        {
            tasks.splice(index, 1);
            saveTasks();
        };

        li.appendChild(span);
        li.appendChild(btn);

        list.appendChild(li);
    });
}

function addTask()
{
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "")
    {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: task,
        completed: false
    });

    input.value = "";
    saveTasks();
}

function saveTasks()
{
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

displayTasks();
