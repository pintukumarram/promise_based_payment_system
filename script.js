// ===============================
// APPLICATION STATE
// ===============================

// Single source of truth
let balance = 0;

// Transaction history
let transactions = [];

// ===============================
// GET UI ELEMENTS
// ===============================

const balanceEl = document.getElementById("balance");
const statusEl = document.getElementById("status");

const amountInput = document.getElementById("amount");
const depositBtn = document.getElementById("depositBtn");
const withdrawBtn = document.getElementById("withdrawBtn");

const historyEl = document.getElementById("history");
const downloadPdfBtn = document.getElementById("downloadPdfBtn");

// ===============================
// UI HELPERS
// ===============================

// Update balance UI
function updateBalanceUI() {
  balanceEl.textContent = balance;
}

// Render transaction history
function renderHistory() {
  historyEl.innerHTML = "";

  transactions.forEach((tx, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${tx.date} | ${tx.type}: ₹${tx.amount} | Balance: ₹${tx.balanceAfter}`;
    historyEl.appendChild(li);
  });
}

// Disable / enable buttons during async ops
function setButtonsDisabled(disabled) {
  depositBtn.disabled = disabled;
  withdrawBtn.disabled = disabled;
}

// Initial render
updateBalanceUI();
renderHistory();

// ===============================
// PROMISE-BASED DEPOSIT
// ===============================

function deposit(amount) {
  return new Promise((resolve, reject) => {
    statusEl.textContent = "⏳ Processing deposit...";

    setTimeout(() => {
      if (amount <= 0) {
        reject("❌ Invalid deposit amount");
      } else {
        balance += amount;
        resolve(balance);
      }
    }, 2000); // simulate server delay
  });
}

// ===============================
// PROMISE-BASED WITHDRAW
// ===============================

function withdraw(amount) {
  return new Promise((resolve, reject) => {
    statusEl.textContent = "⏳ Processing withdrawal...";

    setTimeout(() => {
      if (amount <= 0) {
        reject("❌ Invalid withdrawal amount");
      } else if (amount > balance) {
        reject("❌ Insufficient balance");
      } else {
        balance -= amount;
        resolve(balance);
      }
    }, 2000); // simulate server delay
  });
}

// ===============================
// DEPOSIT BUTTON HANDLER
// ===============================

depositBtn.addEventListener("click", () => {
  const amount = Number(amountInput.value);

  setButtonsDisabled(true);

  deposit(amount)
    .then((newBalance) => {
      transactions.push({
        type: "Deposit",
        amount: amount,
        date: new Date().toLocaleString(),
        balanceAfter: newBalance
      });

      updateBalanceUI();
      renderHistory();

      statusEl.textContent = "✅ Deposit successful";
      amountInput.value = "";
    })
    .catch((error) => {
      statusEl.textContent = error;
    })
    .finally(() => {
      setButtonsDisabled(false);
    });
});

// ===============================
// WITHDRAW BUTTON HANDLER
// ===============================

withdrawBtn.addEventListener("click", () => {
  const amount = Number(amountInput.value);

  setButtonsDisabled(true);

  withdraw(amount)
    .then((newBalance) => {
      transactions.push({
        type: "Withdraw",
        amount: amount,
        date: new Date().toLocaleString(),
        balanceAfter: newBalance
      });

      updateBalanceUI();
      renderHistory();

      statusEl.textContent = "✅ Withdrawal successful";
      amountInput.value = "";
    })
    .catch((error) => {
      statusEl.textContent = error;
    })
    .finally(() => {
      setButtonsDisabled(false);
    });
});

// ===============================
// DOWNLOAD TRANSACTION HISTORY PDF
// ===============================

downloadPdfBtn.addEventListener("click", () => {
  if (transactions.length === 0) {
    alert("No transactions to download");
    return;
  }

  // Safety check
  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert("PDF library not loaded. Please refresh.");
    return;
  }

  const doc = new window.jspdf.jsPDF();

  doc.text("Transaction History", 10, 10);

  let y = 20;

  transactions.forEach((tx, index) => {
    doc.text(
      `${index + 1}. ${tx.date} | ${tx.type} | ₹${tx.amount} | Balance: ₹${tx.balanceAfter}`,
      10,
      y
    );
    y += 8;
  });

  doc.save("transaction_history.pdf");
});
