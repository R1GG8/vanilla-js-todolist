import * as c from "./collecting.js";
import { doneTasks, clearCompletedTasks } from "./state.js";

let searchQueryDone = "";

export const getFilteredDoneTasks = (tasksList) => {
    return tasksList.filter((task) =>
        task.title.toLowerCase().includes(searchQueryDone.toLowerCase()),
    );
};

export const renderDoneTasks = () => {
    c.tasksDoneContainer.innerHTML = "";
    const filteredTasks = getFilteredDoneTasks(doneTasks);

    if (doneTasks.length) {
        c.noDoneTasksMessage.classList.remove("is-active");
        c.tasksDoneQuantityContainer.classList.remove("is-hidden");

        c.tasksDoneQuantityMessage.children[0].textContent = doneTasks.length;

        if (filteredTasks.length === 0) {
            c.noDoneFoundTasksMessage.classList.add("is-active");
        } else {
            c.noDoneFoundTasksMessage.classList.remove("is-active");
        }

        filteredTasks.forEach((task) => {
            c.tasksDoneContainer.insertAdjacentHTML(
                "beforeend",
                `<div class="todolist__task todolist-done__task completed" data-id="${task.id}">
                    <div class="todolist__task-info todolist-done__task-info">
                        <input checked type="checkbox" name="status-checkbox" class="todolist__status-checkbox todolist-done__status-checkbox">
                        <p class="todolist__task-title todolist-done__task-title">${task.title}</p>
                    </div>
                    <button class="todolist__delete-task-button todolist-done__delete-task-button">&times;</button>
                </div>`,
            );
        });
        return;
    }

    c.noDoneFoundTasksMessage.classList.remove("is-active");
    c.noDoneTasksMessage.classList.add("is-active");
    c.tasksDoneQuantityContainer.classList.add("is-hidden");
};

c.searchDoneInput.addEventListener("input", (e) => {
    searchQueryDone = e.target.value.trim();
    renderDoneTasks();
});

c.searchDoneForm.addEventListener("submit", (e) => {
    e.preventDefault();
});

c.deleteAllDoneBtn.addEventListener("click", () => {
    if (confirm("Вы уверены, что хотите удалить все задачи?")) {
        clearCompletedTasks();
        renderDoneTasks();
    }
});
