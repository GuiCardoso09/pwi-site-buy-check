let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const container =
document.getElementById("cartItems");

const totalEl =
document.getElementById("cartTotal");

function renderCart(){

container.innerHTML = "";

let total = 0;

cart.forEach(item => {

total += item.price;

container.innerHTML += `

<div>

<h3>${item.name}</h3>

<p>
R$ ${item.price.toFixed(2)}
</p>

</div>

`;

});

totalEl.innerText =
`Total: R$ ${total.toFixed(2)}`;

}

function checkout(){

alert(
"Compra finalizada!"
);

localStorage.removeItem("cart");

window.location =
"index.html";

}

renderCart();