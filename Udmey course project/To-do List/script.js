document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById("todo-input");
    const addTaskButton = document.getElementById("add-task-btn");
    const todoList = document.getElementById("todo-list");

    function loadTasks() {
        try {
            const stored = localStorage.getItem("tasks");
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error("Corrupted localStorage, resetting...", e);
            localStorage.removeItem("tasks");
            return [];
        }
    }

    let tasks = loadTasks();

    tasks.forEach((task) => renderTask(task));

    addTaskButton.addEventListener('click', () => {
        const taskText = todoInput.value.trim();
        if (taskText === "") return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
        };

        tasks.push(newTask);
        saveTasks();
        renderTask(newTask);
        todoInput.value = "";
    });

    function renderTask(task) {
        const li = document.createElement('li');
        li.setAttribute('data-id', task.id);

        li.innerHTML = `
          <span>${task.text}</span>
          <button class="delete-btn">Delete</button>
        `;

        if (task.completed) {
            li.classList.add('completed');
        }

        
        li.addEventListener('click', () => {
            task.completed = !task.completed;
            li.classList.toggle('completed');
            saveTasks();
        });

      
        li.querySelector(".delete-btn").addEventListener("click", (e) => {
            e.stopPropagation(); 
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            li.remove();
        });

        todoList.appendChild(li);
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
});
