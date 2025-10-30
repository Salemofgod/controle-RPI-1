class ExpenseView {
    constructor() {
        this.expenseList = document.getElementById('expense-list');
        this.expenseForm = document.getElementById('expense-form');
        this.categoryFilter = document.getElementById('category-filter');
        this.maxAmountFilter = document.getElementById('max-amount-filter');
    }

    // Отобразить список расходов
    renderExpenses(expenses) {
        this.expenseList.innerHTML = '';

        if (expenses.length === 0) {
            this.expenseList.innerHTML = '<li class="no-expenses">Расходы не найдены</li>';
            return;
        }

        expenses.forEach(expense => {
            const li = document.createElement('li');
            li.className = 'expense-item';
            li.innerHTML = `
                <div class="expense-info">
                    <span class="expense-name">${expense.name}</span>
                    <span class="expense-category">${this.getCategoryName(expense.category)}</span>
                </div>
                <div class="expense-amount">${expense.amount} ₽</div>
                <div class="expense-actions">
                    <button class="edit-btn" data-id="${expense.id}">✏️</button>
                    <button class="delete-btn" data-id="${expense.id}">🗑️</button>
                </div>
            `;
            this.expenseList.appendChild(li);
        });
    }

    // Получить русское название категории
    getCategoryName(category) {
        const categories = {
            'Food': 'Еда',
            'Transport': 'Транспорт',
            'Entertainment': 'Развлечения',
            'Other': 'Другое'
        };
        return categories[category] || category;
    }

    // Получить данные из формы
    getFormData() {
        const name = document.getElementById('expense-name').value;
        const amount = parseInt(document.getElementById('expense-amount').value);
        const category = document.querySelector('input[name="expense-category"]:checked').value;
        
        return { name, amount, category };
    }

    // Очистить форму
    clearForm() {
        this.expenseForm.reset();
    }

    // Установить обработчики событий
    bindAddExpense(handler) {
        this.expenseForm.addEventListener('submit', event => {
            event.preventDefault();
            handler(this.getFormData());
        });
    }

    bindDeleteExpense(handler) {
        this.expenseList.addEventListener('click', event => {
            if (event.target.classList.contains('delete-btn')) {
                const id = parseInt(event.target.getAttribute('data-id'));
                handler(id);
            }
        });
    }

    bindFilterExpenses(handler) {
        this.categoryFilter.addEventListener('change', () => {
            handler();
        });

        this.maxAmountFilter.addEventListener('change', () => {
            handler();
        });
    }

    // Получить текущие параметры фильтра
    getFilterParams() {
        return {
            category: this.categoryFilter.value,
            showAbove5000: this.maxAmountFilter.checked
        };
    }
}
