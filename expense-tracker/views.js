class ExpenseView {
    constructor() {
        this.expenseForm = document.getElementById('expense-form');
        this.expenseList = document.getElementById('expense-list');
        this.categoryFilter = document.getElementById('category-filter');
        this.maxAmountFilter = document.getElementById('max-amount-filter');
    }

    // Привязка обработчиков событий
    bindAddExpense(handler) {
        this.expenseForm.addEventListener('submit', event => {
            event.preventDefault();
            
            const name = document.getElementById('expense-name').value;
            const amount = parseFloat(document.getElementById('expense-amount').value);
            const category = document.querySelector('input[name="expense-category"]:checked').value;
            
            handler({ name, amount, category });
        });
    }

    bindDeleteExpense(handler) {
        this.expenseList.addEventListener('click', event => {
            if (event.target.classList.contains('delete-btn')) {
                const expenseId = parseInt(event.target.closest('.expense-item').dataset.id);
                handler(expenseId);
            }
        });
    }

    bindFilterExpenses(handler) {
        this.categoryFilter.addEventListener('change', handler);
        this.maxAmountFilter.addEventListener('change', handler);
    }

    // Получение параметров фильтрации
    getFilterParams() {
        return {
            category: this.categoryFilter.value,
            showAbove5000: this.maxAmountFilter.checked
        };
    }

    // Очистка формы
    clearForm() {
        this.expenseForm.reset();
    }

    // Отрисовка списка расходов
    renderExpenses(expenses) {
        if (expenses.length === 0) {
            this.expenseList.innerHTML = '<li class="no-expenses">Расходы не найдены</li>';
            return;
        }

        this.expenseList.innerHTML = expenses.map(expense => `
            <li class="expense-item" data-id="${expense.id}">
                <div class="expense-info">
                    <span class="expense-name">${this.escapeHtml(expense.name)}</span>
                    <span class="expense-category">${this.escapeHtml(expense.category)}</span>
                </div>
                <div class="expense-amount">${expense.amount.toLocaleString()} ₽</div>
                <div class="expense-actions">
                    <button class="edit-btn" title="Редактировать">✏️</button>
                    <button class="delete-btn" title="Удалить">🗑️</button>
                </div>
            </li>
        `).join('');
    }

    // Экранирование HTML для безопасности
    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}