let balance = 5000; // initial balance

function login() {
    let acc = document.getElementById("account").value;
    let pin = document.getElementById("pin").value;

    if(acc === "1234" && pin === "1234") {
        document.getElementById("menu").style.display = "block";
        document.getElementById("output").innerText = "Login Successful";
    } else {
        document.getElementById("output").innerText = "Wrong Account or PIN";
    }
}

function checkBalance() {
    document.getElementById("output").innerText = "Balance: ₹" + balance;
}

function deposit() {
    let amount = prompt("Enter amount to deposit:");
    amount = parseInt(amount);

    if(amount > 0) {
        balance += amount;
        document.getElementById("output").innerText = "Deposited ₹" + amount;
    }
}

function withdraw() {
    let amount = prompt("Enter amount to withdraw:");
    amount = parseInt(amount);

    if(amount <= balance) {
        balance -= amount;
        document.getElementById("output").innerText = "Withdrawn ₹" + amount;
    } else {
        document.getElementById("output").innerText = "Insufficient Balance";
    }
}