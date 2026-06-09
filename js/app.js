const grid = document.getElementById("productGrid");

function renderProducts(){

    grid.innerHTML = "";

    products.forEach(product => {

        grid.innerHTML += `
        <div class="product-card">

            <img src="${product.image}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <p class="price">
                    R$ ${product.price.toFixed(2)}
                </p>
<button
class="buy-btn"
onclick="addToCart(${product.id})">
Comprar
</button>
            </div>

        </div>
        `;
    });
}

renderProducts();

function addToCart(id){

    const product =
    products.find(
    p => p.id === id
    );
    
    let cart =
    JSON.parse(
    localStorage.getItem("cart")
    ) || [];
    
    cart.push(product);
    
    localStorage.setItem(
    "cart",
    JSON.stringify(cart)
    );
    
    alert("Produto adicionado!");
    
    }