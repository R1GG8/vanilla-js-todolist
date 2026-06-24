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

// Вспомогательная функция получения текущих временных интервалов
const getCurrentPeriodTokens = () => {
    const now = new Date();
    
    // Получаем дату в формате YYYY-MM-DD в локальном часовом поясе
    const dayString = now.toLocaleDateString("sv-SE");
    
    // Находим понедельник текущей недели (чтобы отслеживать смену недель)
    const tempDate = new Date(now);
    const dayOfWeek = tempDate.getDay();
    const diff = tempDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(tempDate.setDate(diff));
    const weekString = monday.toLocaleDateString("sv-SE");

    const monthString = dayString.slice(0, 7); // Формат: YYYY-MM
    const yearString = now.getFullYear().toString(); // Формат: YYYY

    return {
        day: dayString,
        week: weekString,
        month: monthString,
        year: yearString
    };
};

// Функция проверки истечения сроков периодов
export const checkPeriodExpirations = () => {
    const tokens = getCurrentPeriodTokens();
    
    // Загружаем сохраненные даты прошлых проверок или создаем новые, если запускаемся впервые
    const savedMetadata = JSON.parse(localStorage.getItem("tasks_metadata")) || {
        day: tokens.day,
        week: tokens.week,
        month: tokens.month,
        year: tokens.year
    };

    const expiredResults = [];
    const periods = ["day", "week", "month", "year"];

    periods.forEach(p => {
        // Если дата в системе изменилась по сравнению с сохраненной — период истек!
        if (savedMetadata[p] !== tokens[p]) {
            const loadedTasks = JSON.parse(localStorage.getItem(`tasks_${p}`)) || [];
            const loadedDoneTasks = JSON.parse(localStorage.getItem(`doneTasks_${p}`)) || [];

            const total = loadedTasks.length + loadedDoneTasks.length;
            const completed = loadedDoneTasks.length;

            // Если в этом периоде вообще были какие-то задачи, фиксируем результат
            if (total > 0) {
                expiredResults.push({
                    period: p,
                    completed: completed,
                    total: total
                });
            }

            // --- ЛОГИКА ПРОДЛЕНИЯ И ОЧИСТКИ ---
            // 1. Активные невыполненные задачи (loadedTasks) остаются в localStorage (они автоматически продлились).
            // 2. Выполненные задачи (loadedDoneTasks) архивируются — очищаем их список для нового периода:
            localStorage.setItem(`doneTasks_${p}`, JSON.stringify([]));

            // Обновляем метаданные на актуальные
            savedMetadata[p] = tokens[p];
        }
    });

    // Сохраняем обновленные временные метки
    localStorage.setItem("tasks_metadata", JSON.stringify(savedMetadata));

    // Если текущий открытый на экране период только что сбросился в фоновом режиме,
    // перезагрузим состояние, чтобы с экрана пропали старые выполненные задачи
    const activePeriodExpired = expiredResults.some(res => res.period === currentPeriod);
    if (activePeriodExpired) {
        loadStateForPeriod(currentPeriod);
    }

    return expiredResults;
};
