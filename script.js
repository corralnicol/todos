//Seleccionar elementos del DOM
//1.1 Usar document.getElementById() para el input
//1.2 Obtener el botón "Agregar"
//1.3 Obtener la lista <ul>
//1.4 Guardar todo en constantes
const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

//Guardar tareas (localStorage)
//4.1 Crear función saveTasks()
//4.2 Obtener tareas (querySelectorAll)
//4.3 Guardarlas en un array
//4.4 Convertir con JSON.stringify()
//4.5 Guardar en localStorage
function saveTasks() {
    const taskItems = taskList.querySelectorAll(".task-item");
    const tasks = [];

    taskItems.forEach((item) => {
        const taskTextElement = item.querySelector(".task-text");

        if (taskTextElement) {
            tasks.push(taskTextElement.textContent);
        }
    });

    const tasksAsString = JSON.stringify(tasks);
    localStorage.setItem("tasks", tasksAsString);
}

// 2.1 Crear función createTaskElement(taskText)
// 2.2 Crear <li> con clase .task-item
// 2.3 Crear botón <button> con clase .delete-btn
// 2.4 Agregar evento click para eliminar (remove())
// 2.5 Agregar botón al <li>
// 2.6 Agregar <li> al <ul>
function createTaskElement(taskText) {
    const taskItem = document.createElement("li");
    taskItem.classList.add("task-item");

    const taskTextElement = document.createElement("span");
    taskTextElement.classList.add("task-text");
    taskTextElement.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "Eliminar";

    deleteButton.addEventListener("click", () => {
        taskItem.remove();
        // 4.6: Llamar saveTasks() desde createTaskElement() al cambiar la lista.
        saveTasks();
    });

    taskItem.appendChild(taskTextElement);
    taskItem.appendChild(deleteButton);
    taskList.appendChild(taskItem);
    // 4.6
    saveTasks();
}

//5.1 Crear función loadTasks()
//5.2 Obtener datos de localStorage
//5.3 Convertir con JSON.parse()
//5.4 Recorrer array
//5.5 Llamar createTaskElement() por cada tarea
function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (!savedTasks) {
        return;
    }

    const tasks = JSON.parse(savedTasks);

    tasks.forEach((task) => {
        createTaskElement(task);
    });
}

//3.1 Evento click en botón "Agregar"
//3.2 Obtener valor del input
//3.3 Validar que no esté vacío
//3.4 Llamar createTaskElement()
//3.5 Limpiar input
addTaskButton.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (!taskText) {
        return;
    }

    createTaskElement(taskText);
    taskInput.value = "";
    taskInput.focus();
});

// 5.6: Ejecutar loadTasks() al final del script.
loadTasks();
