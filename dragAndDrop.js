import * as c from './collecting.js';
import { tasks, doneTasks, updateTasksOrder, updateDoneTasksOrder } from './state.js';
import { renderTasks } from './tasks.js';
import { renderDoneTasks } from './doneTasks.js';

// Функция синхронизации данных с DOM
const syncStateWithDOM = () => {
    const activeIds = Array.from(c.tasksContainer.querySelectorAll(".todolist__task")).map(el => +el.dataset.id);
    const doneIds = Array.from(c.tasksDoneContainer.querySelectorAll(".todolist__task")).map(el => +el.dataset.id);

    const allTasks = [...tasks, ...doneTasks];

    const newTasks = activeIds.map(id => {
        const task = allTasks.find(t => t.id === id);
        if (task) task.status = false;
        return task;
    }).filter(Boolean);

    const newDoneTasks = doneIds.map(id => {
        const task = allTasks.find(t => t.id === id);
        if (task) task.status = true;
        return task;
    }).filter(Boolean);

    updateTasksOrder(newTasks);
    updateDoneTasksOrder(newDoneTasks);

    renderTasks();
    renderDoneTasks();
};

export const initDragAndDrop = () => {
    const config = {
        group: "shared-columns",
        animation: 150,
        ghostClass: "sortable-ghost",
        onEnd: function () {
            syncStateWithDOM();
        },
    };

    Sortable.create(c.tasksContainer, config);
    Sortable.create(c.tasksDoneContainer, config);
};