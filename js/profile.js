const user =
JSON.parse(
sessionStorage.getItem("loggedUser")
);

if(!user){

window.location =
"login.html";

}

document.getElementById("userData")
.innerHTML = `

<p><strong>Nome:</strong>
${user.name}</p>

<p><strong>Email:</strong>
${user.email}</p>

<p><strong>Telefone:</strong>
${user.phone}</p>

<p><strong>Endereço:</strong>
${user.address}</p>

`;

function logout(){

sessionStorage.clear();

window.location =
"login.html";

}