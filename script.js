import { renderTasks } from "./tasks.js";
import { renderDoneTasks } from "./doneTasks.js";
import { removeActiveTask, addActiveTask, removeCompletedTask, addCompletedTask } from "./state.js";
import { initDragAndDrop } from "./dragAndDrop.js";
import "./sidebar.js";

// Делегирование кликов по кнопкам удаления и чекбоксам
document.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".todolist__delete-task-button");
    const statusCheckbox = e.target.closest(".todolist__status-checkbox");

    if (deleteBtn) {
        const taskElement = deleteBtn.closest(".todolist__task");
        const taskId = +taskElement.dataset.id;
        const isDoneList = taskElement.closest(".todolist-done");

        if (isDoneList) {
            removeCompletedTask(taskId);
            renderDoneTasks();
        } else {
            removeActiveTask(taskId);
            renderTasks();
        }
    } else if (statusCheckbox) {
        const taskElement = statusCheckbox.closest(".todolist__task");
        const taskId = +taskElement.dataset.id;
        const isDoneList = taskElement.closest(".todolist-done");

        if (isDoneList) {
            // Переносим из Выполненных в Активные
            const task = removeCompletedTask(taskId);
            if (task) {
                task.status = false;
                addActiveTask(task);
            }
        } else {
            // Переносим из Активных в Выполненные
            const task = removeActiveTask(taskId);
            if (task) {
                task.status = true;
                addCompletedTask(task);
            }
        }

        renderTasks();
        renderDoneTasks();
    }
});

// Запуск инициализации приложения
renderTasks();
renderDoneTasks();
initDragAndDrop();


