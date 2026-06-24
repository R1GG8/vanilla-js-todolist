import { loadStateForPeriod, currentPeriod } from './state.js';
import { renderTasks } from './tasks.js';
import { renderDoneTasks } from './doneTasks.js';

const sidebar = document.querySelector("#sidebar");
const sidebarOpenContainer = document.querySelector(".sidebar-open-container");
const openBtn = document.querySelector(".sidebar-open-container .sidebar-button");
const closeBtn = document.querySelector(".sidebar__close-button");

// Находим элементы меню и заголовка
const sidebarItems = document.querySelectorAll(".sidebar__item");
const mainTitle = document.querySelector(".sidebar-open-container .title");

export const showSidebar = () => {
    sidebar.classList.add("is-active")
    sidebarOpenContainer.classList.add("is-hidden");
};

export const closeSidebar = () => {
    sidebar.classList.remove("is-active");
    sidebarOpenContainer.classList.remove("is-hidden");
};

// Функция обновления UI (активный класс в меню и заголовок на странице)
const updatePeriodUI = (period) => {
    const periodNames = {
        day: "Day",
        week: "Week",
        month: "Month",
        year: "Year"
    };

    // Обновляем заголовок "To Do List (Week/Day...)"
    if (mainTitle) {
        mainTitle.textContent = `To Do List (${periodNames[period] || "Day"})`;
    }

    // Подсвечиваем активный пункт меню
    sidebarItems.forEach(item => {
        if (item.dataset.period === period) {
            item.classList.add("is-active");
        } else {
            item.classList.remove("is-active");
        }
    });
};

if (openBtn && closeBtn) {
    openBtn.addEventListener("click", showSidebar);
    closeBtn.addEventListener("click", closeSidebar);
}

// Навешиваем клики на пункты меню сайдбара
sidebarItems.forEach(item => {
    item.addEventListener("click", () => {
        const period = item.dataset.period;
        
        // Аналитику пока пропускаем
        if (period === "analytics" || !period) return;

        // 1. Переключаем состояние и загружаем нужные массивы
        loadStateForPeriod(period);

        // 2. Обновляем визуальное оформление
        updatePeriodUI(period);

        // 3. Вызываем перерисовку обоих списков (они автоматически отрисуют новые массивы)
        renderTasks();
        renderDoneTasks();

        // 4. Закрываем сайдбар
        closeSidebar();
    });
});

// Инициализируем UI при первом запуске
updatePeriodUI(currentPeriod);

// --- Обработка Resize и клика извне ---
let wasDesktop = window.innerWidth > 1024;

window.addEventListener("resize", () => {
    document.body.classList.add("stop-transitions");

    const isDesktop = window.innerWidth > 1024;

    if (wasDesktop && !isDesktop) {
        if (sidebar.classList.contains("is-active")) {
            closeSidebar(); 
        }
    }

    wasDesktop = isDesktop;

    setTimeout(() => {
        document.body.classList.remove("stop-transitions");
    }, 100);
});

document.addEventListener("click", (e) => {
    const isClickInsideSidebar = e.target.closest("#sidebar");
    const isClickOnOpenBtn = e.target.closest(".sidebar-open-container .sidebar-button");
    const isFixed = getComputedStyle(sidebar).position === "fixed";
    
    if (sidebar.classList.contains("is-active") && !isClickInsideSidebar && !isClickOnOpenBtn && isFixed) {
        closeSidebar();
    }
});