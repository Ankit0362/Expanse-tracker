const balance = document.getElementById("balance");
const moneyPlus = document.getElementById("income-plus");
const moneyMinus = document.getElementById("income-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("Amount");

let transactions = JSON.parse(localStorage.getItem("transactions"));

if (transactions === null) {
  transactions = [];
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (text.value === "" || amount.value === "") {
    alert("Please enter these fields");
    return;
  }

  const transaction = {
    id: Math.floor(Math.random() * 1000000),
    text: text.value,
    amount: Number(amount.value),
  };

  transactions.push(transaction);

  addTodolist(transaction);

  updateTotals();

  saveTransaction();

  text.value = "";
  amount.value = "";
});

function addTodolist(transaction) {
  const li = document.createElement("li");

  if (transaction.amount > 0) {
    li.classList.add("plus");
  } else {
    li.classList.add("minus");
  }

  li.innerHTML = `
    ${transaction.text}
    <span>${transaction.amount}</span>
    <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">Delete</button>
  `;

  list.appendChild(li);
}

function deleteTransaction(id) {
  let newTransactions = [];

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].id !== id) {
      newTransactions.push(transactions[i]);
    }
  }

  transactions = newTransactions;

  localStorage.setItem("transactions", JSON.stringify(transactions));

  list.innerHTML = "";

  for (let i = 0; i < transactions.length; i++) {
    addTodolist(transactions[i]);
  }

  updateTotals();
}

function updateTotals() {
  let income = 0;
  let expenses = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].amount > 0) {
      income = income + transactions[i].amount;
    } else {
      expenses = expenses + transactions[i].amount;
    }
  }

  const total = income + expenses;

  balance.innerText = "$" + total;
  moneyPlus.innerText = "$" + income;
  moneyMinus.innerText = "$" + Math.abs(expenses);
}

function saveTransaction() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

for (let i = 0; i < transactions.length; i++) {
  addTodolist(transactions[i]);
}

updateTotals();
