# 💳 Promise-Based Payment System

A mini web application that demonstrates **core JavaScript Promises and asynchronous logic** using a real-world **payment system simulation**.

This project focuses on understanding **Promises, async flow, error handling, and UI state management**, rather than backend or payment gateways.

---

## 🚀 Features

- 💰 Deposit money (Promise-based, asynchronous)
- 💸 Withdraw money (Promise-based, asynchronous)
- ⏳ Processing / success / error states
- 🔒 Buttons disabled during transactions (prevents double spending)
- 📜 Transaction history (Deposit & Withdraw)
- 📄 Download transaction history as PDF
- 🎯 Clean, responsive UI

---

## 🧠 Core Concepts Demonstrated

- JavaScript `Promise`
- `.then()`, `.catch()`, `.finally()`
- Asynchronous flow simulation using `setTimeout`
- State management (`balance`, `transactions`)
- UI updates after Promise resolution
- Error handling and validation
- Real-world banking workflow simulation

---

## 🛠️ Technologies Used

- **HTML5** – Structure
- **CSS3** – Responsive UI
- **JavaScript (ES6)** – Promises & async logic
- **jsPDF** – PDF generation

---

## 🧩 How It Works

1. User initiates a deposit or withdrawal
2. The operation returns a Promise
3. UI shows a processing state
4. After simulated delay:
   - Promise resolves → balance updates
   - Promise rejects → error message shown
5. Transaction is logged in history
6. History can be exported as a PDF

---

## ▶️ How to Run

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/promise-payment-system.git
