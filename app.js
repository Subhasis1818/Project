const Reg_span=document.querySelector(".Reg-span");
const log_span=document.querySelector(".log-span");
const form=document.querySelector(".login-form");
const RegForm=document.querySelector(".REG-FORM");
const Register=document.querySelector(".Register");
const login=document.querySelector(".login");
const dashboard=document.querySelector(".dashboard");
const cb=document.querySelector(".balance");
const add_trans=document.querySelector(".add-trans");
const add_trans_menu=document.querySelector(".trans-cont");
const add_trans_cross=document.querySelector(".cross");
const add_trans_form=document.querySelector(".Desc-cont");

const totalIncome = document.querySelector(".total-income");
const totalExpense = document.querySelector(".total-expense");
const totalTransactions = document.querySelector(".total-transactions");
const darkModeToggle = document.getElementById('darkModeToggle');
const transactions=document.querySelector(".transactions");

transactions.innerHTML="";

add_trans_cross.addEventListener("click",()=>{
  add_trans_menu.style.display="none"
})
add_trans.addEventListener("click",()=>{
    
    add_trans_menu.style.display="flex";
})

add_trans_form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const type = add_trans_form[0].value;
    const desc = add_trans_form[1].value;
    const amount = add_trans_form[2].value;
    const date = add_trans_form[3].value;
    const category = add_trans_form[4].value;
    const amountClass = type === "Income" ? "income" : "expense";
    const amountSign = type === "Income" ? "+" : "-";
    transactions.innerHTML += `
<div class="transaction-item">
    <div class="trans-date">${date}</div>
    <div class="trans-desc">${desc}</div>
    <div class="trans-category">${category}</div>
    <div class="trans-amount ${amountClass}">${amountSign}€${parseFloat(amount).toFixed(2)}</div>
    <div class="trans-actions">
        <i class="ri-pencil-line edit-icon"></i>
        <i class="ri-delete-bin-line delete-icon"></i>
    </div>
</div>
`;
    add_trans_menu.style.display="none";
    add_trans_form.reset();
})
Reg_span.addEventListener("click",()=>{
    Register.style.display="flex"
})
log_span.addEventListener("click",()=>{
    Register.style.display="none";
})
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    let inp=form[0].value;
    let password=form[1].value;
    if(localStorage.getItem(inp)==password){
        login.style.display="none";
        dashboard.style.display="flex";
    }
    else{
        alert("Wrong username and password");
    }
})
RegForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    if(localStorage.getItem(form[0].value)){
        alert("Username already Exist")
    }
    else{
        localStorage.setItem(form[0].value, form[1].value)
        alert("Done")

    };
})
  const ctx = document.getElementById('myChart');

  new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Income", "Expense"],
    datasets: [{
      label: "Amount",
      data: [4000, 1000],
      backgroundColor: [
        "green",
        "darkred"
      ]
    }]
  },
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
var ammount=0;

cb.innerHTML=`
<div class="icon blue">
            <i class="ri-bank-line"></i>
        </div>

        <p>Current Balance</p>
        <h2>€1000.00</h2> 
              `;
totalIncome.innerHTML=`
<div class="icon green">
            <i class="ri-line-chart-line"></i>
        </div>

        <p>Total Income</p>
        <h2 class="green-text">€2000.00</h2>`

totalExpense.innerHTML=`<div class="icon red">
            <i class="ri-arrow-left-down-line"></i>
        </div>

        <p>Total Expense</p>
        <h2 class="red-text">€1000.00</h2>`;
totalTransactions.innerHTML=`<div class="icon blue">
            <i class="ri-android-line"></i>
        </div>

        <p>Total Transactions</p>
        <h2>2</h2>`;
darkModeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode', darkModeToggle.checked);
    localStorage.setItem('darkMode', darkModeToggle.checked);
});
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    darkModeToggle.checked = true;
}

