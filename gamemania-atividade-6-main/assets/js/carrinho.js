function loadCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateQuantity(index, change) {
    let cart = loadCart();
    cart[index].quantity += change;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
    saveCart(cart);
    renderCart();
}

function removeItem(index) {
    let cart = loadCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function renderCart() {
    const cart = loadCart();
    const list = document.getElementById("cartItems");
    const empty = document.getElementById("emptyCartMessage");

    list.innerHTML = "";
    if (cart.length === 0) {
        empty.style.display = "block";
        return;
    } else {
        empty.style.display = "none";
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = parseFloat(item.price.replace(',', '.')) * item.quantity;
        subtotal += itemTotal;

        list.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                
                <div class="cart-info">
                    <p class="cart-name">${item.name}</p>
                    <p class="cart-price">R$ ${item.price}</p>

                    <div class="quantity-area">
                        <button onclick="updateQuantity(${index}, -1)">-</button>
                        <input type="text" value="${item.quantity}" readonly>
                        <button onclick="updateQuantity(${index}, +1)">+</button>
                    </div>
                </div>

                <span class="remove-btn" onclick="removeItem(${index})">X</span>
            </div>
        `;
    });

    // Subtotal centralizado abaixo do último produto
    list.innerHTML += `
        <div class="cart-subtotal">
            Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}
        </div>
    `;
}

renderCart();
