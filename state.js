export let currentPeriod = localStorage.getItem("currentPeriod") || "day";
export const tasks = [];
export const doneTasks = [];

// Динамическое сохранение с учетом текущего периода
export const saveTasksToLocalStorage = () => {
    localStorage.setItem(`tasks_${currentPeriod}`, JSON.stringify(tasks));
};

export const saveDoneTasksToLocalStorage = () => {
    localStorage.setItem(`doneTasks_${currentPeriod}`, JSON.stringify(doneTasks));
};

// Функция переключения активного периода
export const loadStateForPeriod = (period) => {
    currentPeriod = period;
    localStorage.setItem("currentPeriod", period);

    const loadedTasks = JSON.parse(localStorage.getItem(`tasks_${period}`)) || [];
    const loadedDoneTasks = JSON.parse(localStorage.getItem(`doneTasks_${period}`)) || [];

    // Очищаем текущие массивы, сохраняя ссылки на них, и наполняем новыми данными
    tasks.length = 0;
    tasks.push(...loadedTasks);

    doneTasks.length = 0;
    doneTasks.push(...loadedDoneTasks);
};

// Загружаем данные для сохраненного периода при первом старте приложения
loadStateForPeriod(currentPeriod);

export const getNextId = () => {
    const allIds = [...tasks, ...doneTasks].map(t => t.id);
    return (allIds.length > 0 ? Math.max(...allIds) : 0) + 1;
};

// Все остальные функции (removeActiveTask, addActiveTask и т.д.) остаются прежними!
// Они автоматически будут изменять данные нужного периода и вызывать правильное сохранение.
export const updateTasksOrder = (newTasks) => {
    tasks.length = 0;
    tasks.push(...newTasks);
    saveTasksToLocalStorage();
};

export const updateDoneTasksOrder = (newDoneTasks) => {
    doneTasks.length = 0;
    doneTasks.push(...newDoneTasks);
    saveDoneTasksToLocalStorage();
};

export const removeActiveTask = (id) => {
    const task = tasks.find(t => t.id === id);
    const filtered = tasks.filter(t => t.id !== id);
    tasks.length = 0;
    tasks.push(...filtered);
    saveTasksToLocalStorage();
    return task;
};

export const addActiveTask = (task) => {
    tasks.unshift(task);
    saveTasksToLocalStorage();
};

export const removeCompletedTask = (id) => {
    const task = doneTasks.find(t => t.id === id);
    const filtered = doneTasks.filter(t => t.id !== id);
    doneTasks.length = 0;
    doneTasks.push(...filtered);
    saveDoneTasksToLocalStorage();
    return task;
};

export const addCompletedTask = (task) => {
    doneTasks.unshift(task);
    saveDoneTasksToLocalStorage();
};

export const clearActiveTasks = () => {
    tasks.length = 0;
    saveTasksToLocalStorage();
};

export const clearCompletedTasks = () => {
    doneTasks.length = 0;
    saveDoneTasksToLocalStorage();
};