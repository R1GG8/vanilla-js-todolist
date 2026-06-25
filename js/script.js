import { renderTasks } from "./tasks.js";
import { renderDoneTasks } from "./doneTasks.js";
import { checkPeriodExpirations, loadStateForPeriod, currentPeriod } from "./state.js"; 
import { initDragAndDrop } from "./dragAndDrop.js";
import { showSummaryModal } from "./summaryModal.js";
import "./tasksActionsHandler.js";
import "./sidebar.js";

// Загружаем данные для сохраненного периода при первом старте приложения
loadStateForPeriod(currentPeriod);

// Запуск инициализации приложения
renderTasks();
renderDoneTasks();
initDragAndDrop();

// Проверка истечения сроков при запуске сайта
const expiredResults = checkPeriodExpirations();
if (expiredResults.length > 0) {
    showSummaryModal(expiredResults);
}
