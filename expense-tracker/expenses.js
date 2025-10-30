// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    const model = new ExpenseModel();
    const view = new ExpenseView();
    const presenter = new ExpensePresenter(model, view);
});