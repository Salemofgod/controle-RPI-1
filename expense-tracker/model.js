class ExpenseModel {
    constructor() {
        this.expenses = [...mockExpenses];
        this.nextId = this.expenses.length > 0 
            ? Math.max(...this.expenses.map(exp => exp.id)) + 1 
            : 1;
    }

    // Получить все расходы
    getAllExpenses() {
        return [...this.expenses]; // возвращаем копию для иммутабельности
    }

    // Добавить расход
    addExpense(expenseData) {
        const newExpense = {
            id: this.nextId++,
            name: expenseData.name.trim(),
            amount: parseFloat(expenseData.amount),
            category: expenseData.category
        };
        this.expenses.push(newExpense);
        return newExpense;
    }

    // Удалить расход
    deleteExpense(id) {
        const initialLength = this.expenses.length;
        this.expenses = this.expenses.filter(expense => expense.id !== id);
        return this.expenses.length < initialLength;
    }

    // Обновить расход
    updateExpense(id, updatedData) {
        const expense = this.expenses.find(exp => exp.id === id);
        if (expense) {
            Object.assign(expense, updatedData);
            return expense;
        }
        return null;
    }

    // Получить расходы по категории
    getExpensesByCategory(category) {
        if (category === 'all') {
            return this.expenses;
        }
        return this.expenses.filter(expense => expense.category === category);
    }

    // Получить расходы больше указанной суммы
    getExpensesAboveAmount(amount) {
        return this.expenses.filter(expense => expense.amount > amount);
    }
}