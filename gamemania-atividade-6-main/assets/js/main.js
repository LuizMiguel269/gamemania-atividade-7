document.addEventListener('DOMContentLoaded', () => {

    function addToCart(name, price, image) {
        let cart = JSON.parse(localStorage.getItem("cart") || "[]");

        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ name, price, image, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        // Animação do carrinho
        const cartButton = document.getElementById("cartButton");
        cartButton.classList.add("cart-pulse");
        setTimeout(() => cartButton.classList.remove("cart-pulse"), 300);
    }

    document.querySelectorAll('.Compra').forEach(button => { 
        button.addEventListener('click', (event) => {
            event.preventDefault();

            const card = event.currentTarget.closest('.produto');
            const name = card.querySelector('h5').textContent.trim();
            const price = card.querySelector('.preco').textContent.trim();
            const image = card.querySelector('img').src;

            addToCart(name, price, image);

            alert('Produto adicionado ao carrinho!');
        });
    });

    const cartButton = document.getElementById("cartButton");
    if (cartButton) {
        cartButton.addEventListener("click", () => {
            window.location.href = "carrinho.html";
        });
    }
});
