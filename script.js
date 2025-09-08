const balanceElement = document.getElementById('balance');
const amountElement = document.getElementById('amount');
const depositButton = document.getElementById('deposit');
const withdrawButton = document.getElementById('withdraw');

let balance = 1000;

function updateBalance() {
    balanceElement.textContent = balance;
}

depositButton.addEventListener('click', () => {
    const amount = parseInt(amountElement.value);
    if (!isNaN(amount) && amount > 0) {
        balance += amount;
        updateBalance();
    }
});

withdrawButton.addEventListener('click', () => {
    const amount = parseInt(amountElement.value);
    if (!isNaN(amount) && amount > 0) {
        if (balance >= amount) {
            balance -= amount;
            updateBalance();
        } else {
            alert('Insufficient funds');
        }
    }
});

updateBalance();
