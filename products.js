// --- Create Product Cards ---
function createCard(products) {
    const productsSection = document.querySelector(".products");
    productsSection.innerHTML = "";

    const cartData = JSON.parse(localStorage.getItem("carts")) || [];

    products.forEach(function(product) {
        let div = document.createElement("div");
        div.classList.add("card");
        div.style.boxShadow = "0 0 10px blue";

        // Product Image
        let img = document.createElement("img");
        img.src = product.image;
        img.height = 100;
        img.width = 170;

        // Product Name
        let h3 = document.createElement("h3");
        h3.innerText = product.name.slice(0, 21);

        // Product Price
        let p1 = document.createElement("p");
        p1.innerText = `$ ${product.price}`;

        // Product Description
        let p2 = document.createElement("p");
        p2.innerText = product.description.slice(0, 50);

        // Add/Remove Button
        let button = document.createElement("button");

        // Check if product is already in cart
        let inCart = cartData.find(item => item.name === product.name);
        if (inCart) {
            button.innerText = "Remove Cart";
            button.style.color = "white";
            button.style.backgroundColor = "red";
            h3.style.color = "red";
            div.style.boxShadow = "0 0 10px red";
        } else {
            button.innerText = "Add To Cart";
        }

        button.onclick = function() {
            if (button.innerText === "Add To Cart") {
                button.innerText = "Remove Cart";
                button.style.color = "white";
                button.style.backgroundColor = "red";
                h3.style.color = "red";
                div.style.boxShadow = "0 0 10px red";
                addToCart(product);
            } else {
                button.innerText = "Add To Cart";
                button.style.backgroundColor = "blue";
                button.style.color = "";
                h3.style.color = "blue";
                div.style.boxShadow = "0 0 10px blue";
                removeFromCart(product.name);
            }
        };

        // Append elements to card
        div.appendChild(img);
        div.appendChild(h3);
        div.appendChild(p1);
        div.appendChild(p2);
        div.appendChild(button);

        // Append card to products section
        productsSection.appendChild(div);
    });
}

// --- Filter Products by Category ---
function filterProducts(categoryName) {
    const productsSection = document.querySelector(".products");
    productsSection.innerHTML = "";

    const productsData = JSON.parse(localStorage.getItem("products")) || [];

    const filteredProducts = categoryName === "all" 
        ? productsData 
        : productsData.filter(product => product.category === categoryName);

    createCard(filteredProducts);
}

// --- Add Product to Cart ---
function addToCart(product) {
    const cartData = JSON.parse(localStorage.getItem("carts")) || [];
    
    // Check if product already exists in cart
    let exists = cartData.find(item => item.name === product.name);
    if (!exists) {
        product.quantity = 1; // Add quantity property
        cartData.push(product);
    }

    localStorage.setItem("carts", JSON.stringify(cartData));
}

// --- Remove Product from Cart ---
function removeFromCart(productName) {
    let cartData = JSON.parse(localStorage.getItem("carts")) || [];

    cartData = cartData.filter(item => item.name !== productName);

    localStorage.setItem("carts", JSON.stringify(cartData));
}
