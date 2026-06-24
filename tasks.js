import * as c from './collecting.js';
import { tasks, getNextId, addActiveTask, clearActiveTasks } from './state.js';

let searchQueryTasks = "";

export const getFilteredTasks = (tasksList) => {
    return tasksList.filter((task) =>
        task.title.toLowerCase().includes(searchQueryTasks.toLowerCase())
    );
};

export const renderTasks = () => {
    c.tasksContainer.innerHTML = "";
    const filteredTasks = getFilteredTasks(tasks);

    if (tasks.length) {
        c.noTasksMessage.classList.remove("is-active");
        c.tasksQuantityContainer.classList.remove("is-hidden");

        c.tasksQuantityMessage.children[0].textContent = tasks.length;

        if (filteredTasks.length === 0) {
            c.noFoundTasksMessage.classList.add("is-active");
        } else {
            c.noFoundTasksMessage.classList.remove("is-active");
        }

        filteredTasks.forEach((task) => {
            const isChecked = task.status ? "checked" : "";
            const completedClass = task.status ? "completed" : "";

            c.tasksContainer.insertAdjacentHTML(
                "beforeend",
                `<div class="todolist__task ${completedClass}" data-id="${task.id}">
                    <div class="todolist__task-info">
                        <input ${isChecked} type="checkbox" name="status-checkbox" class="todolist__status-checkbox">
                        <p class="todolist__task-title">${task.title}</p>
                    </div>
                    <button class="todolist__delete-task-button">&times;</button>
                </div>`,
            );
        });
        return;
    }

    c.noFoundTasksMessage.classList.remove("is-active");
    c.noTasksMessage.classList.add("is-active");
    c.tasksQuantityContainer.classList.add("is-hidden");
};

const addTask = (title) => {
    const task = {
        id: getNextId(),
        title: title,
        status: false,
    };
    addActiveTask(task);
    renderTasks();
};

c.addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = c.addInput.value.trim();
    if (text) {
        addTask(text);
    }
    c.addInput.value = "";
});

c.searchInput.addEventListener("input", (e) => {
    searchQueryTasks = e.target.value.trim();
    renderTasks();
});

c.searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
});

c.deleteAllBtn.addEventListener("click", () => {
    if (confirm("Вы уверены, что хотите удалить все задачи?")) {
        clearActiveTasks();
        renderTasks();
    }
});