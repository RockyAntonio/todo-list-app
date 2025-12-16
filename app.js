let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const type = document.getElementById("type").value;

    if (!title || !description) {
        alert("Complete todos los campos");
        return;
    }

    tasks.push({
        id: Date.now(),
        title,
        description,
        type,
        completed: false
    });

    saveTasks();
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title;
        li.className = task.completed ? "completed" : "";
        li.onclick = () => showDetail(task.id);

        const btnComplete = document.createElement("button");
        btnComplete.textContent = "✓";
        btnComplete.onclick = (e) => {
            e.stopPropagation();
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "X";
        btnDelete.onclick = (e) => {
            e.stopPropagation();
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
            document.getElementById("taskDetail").innerHTML = "Seleccione una tarea";
        };

        li.append(btnComplete, btnDelete);
        list.appendChild(li);
    });
}

function showDetail(id) {
    const task = tasks.find(t => t.id === id);
    document.getElementById("taskDetail").innerHTML = `
        <strong>Título:</strong> ${task.title}<br>
        <strong>Descripción:</strong> ${task.description}<br>
        <strong>Tipo:</strong> ${task.type}<br>
        <strong>Estado:</strong> ${task.completed ? "Completada" : "Pendiente"}
    `;
}

renderTasks();
