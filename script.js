var addBalance = document.getElementById('addBalance');
var balanceInput = document.getElementById('balanceInput');
var balanceDisplay = document.getElementById('balanceDisplay');
var select = document.getElementById('select');
var expenseName = document.getElementById('expenseName');
var expensePrice = document.getElementById('expensePrice');
var expenseDate = document.getElementById('date'); // renamed
var addExpense = document.getElementById('addExpense');
var expenseBox = document.getElementById('expenseBox');
var count = document.getElementById('count')

var totalBalance = 0;
var expenseArray = [];

// ===== Add Balance =====
addBalance.addEventListener('click', () => {
    var balanceValue = Number(balanceInput.value);
    if (isNaN(balanceValue) || balanceValue <= 0) {
        alert("Kindly enter a valid positive number");
        return;
    }

    totalBalance += balanceValue;
    balanceDisplay.textContent = totalBalance + " /-";
    balanceInput.value = "";
});

// ===== Render Expense =====
function renderExpense(expenseObj) {
    // count.innerHTML = `(${expenseArray.length} ${expenseArray.length === 1 ? 'item' : 'items'})`;
    var expense = document.createElement('div');
    expense.classList.add('expense');
    expense.innerHTML = `
        <div class="expense-info">
            <p class="expense-name">${expenseObj.name}</p>
            <span class="expense-category">${expenseObj.category}</span>
            <span class="expense-date">${expenseObj.date}</span>
        </div>

        <div class="expense-right">
            <div class="expense-amount">${expenseObj.price} /-</div>
            <div class="expense-actions">
                <button class="edit"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8C1AF6"><path d="M120-120v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm584-528 56-56-56-56-56 56 56 56Z"/></svg></button>
                <button class="delete"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FF0000"><path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg></button>
            </div>
        </div>
    `;

    // Delete functionality
    expense.querySelector('.delete').addEventListener('click', () => {
        totalBalance += expenseObj.price; // restore balance
        balanceDisplay.textContent = totalBalance + " /-";
        expense.remove();
        const index = expenseArray.indexOf(expenseObj);
        if (index > -1) expenseArray.splice(index, 1);
    });

    expenseBox.appendChild(expense);
}

// ===== Add Expense =====
addExpense.addEventListener('click', () => {
    var price = Number(expensePrice.value);
    var name = expenseName.value.trim();
    var expDate = expenseDate.value; // use renamed variable
    var category = select.value;

    if (!name || isNaN(price) || price <= 0 || category === "Category" || !expDate) {
        alert("Please fill all fields correctly");
        return;
    }

    totalBalance -= price;
    balanceDisplay.textContent = totalBalance + " /-";

    var expense = { name, price, date: expDate, category };
    expenseArray.push(expense);

    renderExpense(expense);

    // Clear inputs
    expenseName.value = "";
    expensePrice.value = "";
    expenseDate.value = "";
    select.value = "Category";
});
