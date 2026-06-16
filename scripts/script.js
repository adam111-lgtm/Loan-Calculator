// 1. تحديد العناصر من الـ DOM
const loanForm = document.getElementById('inputs');
const amountInput = document.getElementById('amount');
const interestInput = document.getElementById('interest');
const downpaymentInput = document.getElementById('downpayment');
const yearsInput = document.getElementById('years');
const resultsDiv = document.querySelector('.results');
const lightingBtn = document.querySelector('.lighting');
const yearSpan = document.querySelector('.year');

yearSpan.textContent = ` © ${new Date().getFullYear()}`;

loanForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const amount = parseFloat(amountInput.value);
    const interestRate = parseFloat(interestInput.value) / 100 / 12; // الفائدة الشهرية
    const downpayment = parseFloat(downpaymentInput.value);
    const years = parseFloat(yearsInput.value);
    
    const principal = amount - downpayment;

    if (principal <= 0) {
        alert("Please enter a really amount and down payment.");
        return;
    }

    const totalPayments = years * 12; 

    const x = Math.pow(1 + interestRate, totalPayments);
    const monthlyPayment = (principal * x * interestRate) / (x - 1);

    if (isFinite(monthlyPayment)) {
        const totalPayment = monthlyPayment * totalPayments;
        const totalInterest = totalPayment - principal;

        resultsDiv.innerHTML = `
        <h1>Results</h1>
            <div class="result">Monthly Payment: <strong>$${monthlyPayment.toFixed(2)}</strong></div>
            <div class="result">Total Payment: <strong>$${totalPayment.toFixed(2)}</strong></div>
            <div class="result">Total Interest: <strong>$${totalInterest.toFixed(2)}</strong></div>
        `;
    } else {
        const monthlyPaymentNoInterest = principal / totalPayments;
        resultsDiv.innerHTML = `
            <div class="result">Monthly Payment: <strong>$${monthlyPaymentNoInterest.toFixed(2)}</strong></div>
            <div class="result">Total Payment: <strong>$${principal.toFixed(2)}</strong></div>
            <div class="result">Total Interest: <strong>$0.00</strong></div>
        `;
    }
});

loanForm.addEventListener('reset', function () {
    resultsDiv.innerHTML = '';
});

lightingBtn.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');
    this.classList.toggle('active');
});