class ExpensePresenter {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Привязка обработчиков событий
        this.view.bindAddExpense(this.handleAddExpense.bind(this));
        this.view.bindDeleteExpense(this.handleDeleteExpense.bind(this));
        this.view.bindFilterExpenses(this.handleFilterExpenses.bind(this));

        // Первоначальная отрисовка
        this.displayExpenses();
    }

    // Обработка добавления расхода
    handleAddExpense(expenseData) {
        if (expenseData.name && expenseData.amount > 0) {
            this.model.addExpense(expenseData);
            this.view.clearForm();
            this.displayExpenses();
        } else {
            alert('Пожалуйста, заполните все поля корректно. Стоимость должна быть больше 0.');
        }
    }

    // Обработка удаления расхода
    handleDeleteExpense(id) {
        if (confirm('Вы уверены, что хотите удалить этот расход?')) {
            if (this.model.deleteExpense(id)) {
                this.displayExpenses();
            }
        }
    }

    // Обработка фильтрации
    handleFilterExpenses() {
        this.displayExpenses();
    }

    // Отображение расходов с учетом фильтров
    displayExpenses() {
        const filterParams = this.view.getFilterParams();
        let expenses = this.model.getAllExpenses();

        // Применение фильтра по категории
        if (filterParams.category !== 'all') {
            expenses = expenses.filter(expense => expense.category === filterParams.category);
        }

        // Применение фильтра по сумме
        if (filterParams.showAbove5000) {
            expenses = expenses.filter(expense => expense.amount > 5000);
        }

        this.view.renderExpenses(expenses);
    }
}