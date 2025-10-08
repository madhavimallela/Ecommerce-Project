// Get cart from localStorage, or empty array if not present
let cart = JSON.parse(localStorage.getItem("carts")) || [];

// Function to render cart table
function renderCart() {
    const tbody = document.getElementById("cart-body");
    tbody.innerHTML = ""; // Clear previous rows
    let total = 0;

    if (cart.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty">Your cart is empty</td></tr>`;
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity || item.price;

        tbody.innerHTML += `
        <tr>
            <td><img src="${item.image}" alt="${item.name}" class="product-img" height="80"></td>
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td><input type="number" min="1" value="${item.quantity || 1}" onchange="updateQuantity(${index}, this.value)"></td>
            <td><button class="remove" onclick="removeItem(${index})">❌</button></td>
        </tr>
        `;
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

// Update quantity
function updateQuantity(index, value) {
    cart[index].quantity = parseInt(value);
    localStorage.setItem("carts", JSON.stringify(cart));
    renderCart();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("carts", JSON.stringify(cart));
    renderCart();
}

// Initial render
renderCart();
