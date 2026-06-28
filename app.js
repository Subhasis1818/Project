const Reg_span=document.querySelector(".Reg-span");
const log_span=document.querySelector(".log-span");
const form=document.querySelector(".login-form");
const RegForm=document.querySelector(".REG-FORM");
const Register=document.querySelector(".Register");
const login=document.querySelector(".login");
const dashboard=document.querySelector(".dashboard");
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