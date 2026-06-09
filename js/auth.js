const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", e => {

e.preventDefault();

const user = {

name:
document.getElementById("name").value,

cpf:
document.getElementById("cpf").value,

phone:
document.getElementById("phone").value,

address:
document.getElementById("address").value,

email:
document.getElementById("email").value,

password:
document.getElementById("password").value

};

localStorage.setItem(
"user",
JSON.stringify(user)
);

alert("Cadastro realizado!");

window.location =
"login.html";

});

}

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", e => {

e.preventDefault();

const email =
document.getElementById("loginEmail").value;

const password =
document.getElementById("loginPassword").value;

const user =
JSON.parse(
localStorage.getItem("user")
);

if(
user &&
user.email === email &&
user.password === password
){

sessionStorage.setItem(
"loggedUser",
JSON.stringify(user)
);

window.location =
"conta.html";

}else{

alert("Dados incorretos");

}

});

}