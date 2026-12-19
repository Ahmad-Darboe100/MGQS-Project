const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const icon = document.querySelector('i');

menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle("active");
    icon.classList.toggle("fa-bars", !isOpen);
    icon.classList.toggle("fa-xmark", isOpen);
    menuBtn.setAttribute("aria-expanded", isOpen);
});

const createBtn = document.getElementById('create-btn');
const overLay = document.querySelector('#popupOverlay');
const form = document.querySelector('form');
createBtn.addEventListener('click', function() {
    overLay.classList.add('active');
});
overLay.addEventListener('click', function(event) {
    if (event.target === overLay) {
        overLay.classList.remove('active');
    }
});
form.addEventListener('submit', function(event) {
    event.preventDefault();
    console.log('Form submitted:');
    form.reset();
    overLay.classList.remove('active');
});

const amountInputs = document.querySelectorAll('.amount-input');
const totalInput = document.querySelector('#totalAmount');
function calculateTotal() {
    let sum = 0;
    amountInputs.forEach( input => {
        const value = parseFloat(input.value) || 0;
        sum += value;
    });
    totalInput.value = sum.toFixed(2);
}
amountInputs.forEach( input => {
    input.addEventListener('input', calculateTotal);
});

const transBtns = document.querySelectorAll('#transbtn');
const transactions = document.querySelectorAll('.account-detail, .detail');
transBtns.forEach(transbtn => {
    transbtn.addEventListener('click', () => {
        const target = transbtn.getAttribute('data-target');
        const isAlreadyOpen = transbtn.classList.contains('active');
        transBtns.forEach(b => b.classList.remove('active'));
        transactions.forEach(transaction => transaction.classList.remove('active'));
        if (!isAlreadyOpen) {
            transbtn.classList.add('active');
            document.querySelectorAll(`[data-target="${target}"], .detail[data-target="${target}"]`).forEach(el => {
            el.classList.add('active');
        });
    }
  });
});
// transBtns.forEach( transbtn => {
//     transbtn.addEventListener('click', function() {
//         const targetId = transbtn.getAttribute('data-target');
//         const targetTransaction = document.getElementById(targetId);
//         const isAlreadyOpen = targetTransaction.classList.contains('active')
//         transBtns.forEach( transbtn => transbtn.classList.remove('active'));
//         transactions.forEach( transaction => transaction.classList.remove('active'))
//         if (!isAlreadyOpen) {
//             transbtn.classList.add('active');
//         document.querySelector(`.detail[data-target="${targetId}"]`).forEach( el => {
//         el.classList.add('active')
//         }
//         )};
//     });
 
// });
// const allPanels = document.querySelectorAll('.account-detail, .detail');
// const transactions = [
//   { id: 1, title: "Coffee", amount: 5, date: "2026-12-16" },
//   { id: 2, title: "Groceries", amount: 80, date: "2026-12-10" },
//   { id: 3, title: "Laptop", amount: 1200, date: "2026-05-15" },
//   { id: 4, title: "Old Bike", amount: 150, date: "2025-08-20" }
// ];
// function renderTransactions (filterType) {
//     const now = new Date();
//     const filteredTransactions = transactions.filter( (transaction) => {
//         if ( filterType === 'all' ) {
//             return true;
//         }
//         const txDate = new Date(transaction.date + "T00:00:00");
//         if (filterType === "today") {
//             return (
//                 txDate.getFullYear() === now.getFullYear() &&
//                 txDate.getMonth() === now.getMonth() &&
//                 txDate.getDate() === now.getDate()
//             );
//         }
//         if (filterType === "monthly") {
//             return (
//                 txDate.getFullYear() === now.getFullYear() &&
//                 txDate.getMonth() === now.getMonth()
//             );
//         }
//         if (filterType === "yearly") {
//             return txDate.getFullYear() === now.getFullYear();
//         }
//     });
//     transactionList.innerHTML = filteredTransactions
//     .map((tx) => `<li>${tx.date} - ${tx.title}: ${tx.amount}</li>`)
// }
// transBtns.forEach( (transbtn) => {
//     transbtn.addEventListener('click', function() {
//         document.querySelector(".filter-btn.active")?.classList.remove("active");
//         transbtn.classList.toggle("active");

//         const selectedFilter = transbtn.getAttribute('data-filter');
//         renderTransactions(selectedFilter);
//     });
// });
// renderTransactions('all');

