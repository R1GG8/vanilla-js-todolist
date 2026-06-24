import { renderTasks } from "./tasks.js";
import { renderDoneTasks } from "./doneTasks.js";
import { removeActiveTask, addActiveTask, removeCompletedTask, addCompletedTask, checkPeriodExpirations } from "./state.js"; 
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


// Функция рендеринга и открытия модального окна результатов
const showSummaryModal = (results) => {
    const modal = document.querySelector("#summary-modal");
    const content = document.querySelector("#summary-modal-content");
    const closeBtn = document.querySelector("#summary-close-btn");

    if (!modal || !content || !closeBtn) return;

    content.innerHTML = "";

    const periodNames = {
        day: "Day",
        week: "Week",
        month: "Month",
        year: "Year"
    };

    results.forEach(res => {
        content.insertAdjacentHTML("beforeend", `
            <p>
                For the past <strong>${periodNames[res.period]}</strong> 
                you completed <strong>${res.completed}</strong> out of <strong>${res.total}</strong> tasks!
            </p>
        `);
    });

    // Открываем модальное окно диалога поверх всего контента
    modal.showModal();

    closeBtn.addEventListener("click", () => {
        modal.close();
    }, { once: true }); // Флаг once автоматически удалит этот слушатель после одного клика
};

// Запуск инициализации приложения
renderTasks();
renderDoneTasks();
initDragAndDrop();

// ПРОВЕРКА ИСТЕЧЕНИЯ СРОКОВ ПРИ ЗАПУСКЕ САЙТА
const expiredResults = checkPeriodExpirations();
if (expiredResults.length > 0) {
    showSummaryModal(expiredResults);
}