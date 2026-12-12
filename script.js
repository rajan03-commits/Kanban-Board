let tasksData = {}

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
let dragElement = null;
const columns = [todo, progress, done];

function saveTasks() {
    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");

        const count = col.querySelector(".heading .right");

        tasksData[col.id] = Array.from(tasks).map(task => {
            return {
                title: task.querySelector("h2").innerText,
                desc: task.querySelector("p").innerText
            };
        });

        count.innerText = tasks.length;
    });
    

    localStorage.setItem("tasks", JSON.stringify(tasksData));
}

function addDeleteEvent(div) {
    const deleteButton = div.querySelector("button");

    deleteButton.addEventListener("click", () => {
        div.remove();

        saveTasks();
    });
}



if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    for (const colId in data) {
        const column = document.querySelector(`#${colId}`);

        data[colId].forEach(task => {
            const div = document.createElement("div");

            div.classList.add("task");
            div.setAttribute("draggable", "true");

            div.innerHTML = `
                <h2>${task.title}</h2>
                <p>${task.desc}</p>
                <button>Delete</button>
            `;

            column.appendChild(div);

            div.addEventListener("drag", () => {
                dragElement = div;
            });
            addDeleteEvent(div);
        });
    }
}

columns.forEach(col => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".heading .right");

    count.innerText = tasks.length;
});

const tasks = document.querySelectorAll('.task');


tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        // console.log("dragging", e);
        dragElement = task;
    })
})


function addDragEventOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        column.appendChild(dragElement);

        column.classList.remove("hover-over");

        saveTasks();
    })
}

addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);

const toggleModalButton = document.querySelector('#toggle-modal');
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskButton = document.querySelector("#add-new-task");




toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
})
modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
})


addTaskButton.addEventListener("click", (e) => {
    e.preventDefault();




    const taskTitle = document.querySelector("#task-title-input").value.trim();
    const taskDesc = document.querySelector("#task-desc-input").value.trim();


    if (taskTitle === "") {
        alert("Please enter a task title");
        return;
    }

    const div = document.createElement("div")

    div.classList.add("task")
    div.setAttribute("draggable", "true")

    div.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDesc}</p>
        <button>Delete</button>
    `;

    todo.appendChild(div)

    saveTasks();

    

    div.addEventListener("drag", () => {
        dragElement = div;
    });
    addDeleteEvent(div);

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";


    modal.classList.remove("active")

})

