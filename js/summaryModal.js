// Функция рендеринга и открытия модального окна результатов
export const showSummaryModal = (results) => {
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
