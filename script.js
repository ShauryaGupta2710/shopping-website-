
const products = [
    {
        id: 1,
        name: "IPhone18 ProMax",
        price: 179900,
        category: "Electronics",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR51umdCUa1LCf81Dd9efy1wjrftdRDIV7B2LJrruqMA&s=10 alt=IPhone18 ProMax"
    },
    {
        id: 2,
        name: "Boat Headphones",
        price: 1599,
        category: "Electronics",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQstEnsfGZVrZGIzy51ZpU0176bfcgU7g1T1DdwmoPhhQ&s alt =Boat Headphones"
    },
    {
        id: 3,
        name: " Graphic Print T-Shirt",
        price: 499,
        category: "Fashion",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDGU-Ji5Ek_1niduBbenrGlQSb4rh1-7L8sUc4bZiXpQ&s=10 alt=T-Shirt"
    },
    {
        id: 4,
        name: " Nike Shoes",
        price: 12999,
        category: "Fashion",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK-vZxeit44jRZNPbxL4IOq0qrFTRFILJ6K7GlK3mbyA&s=10 alt=Nike Shoes "
    },
    {
        id: 5,
        name: " Firebolt ultimate smartwatch",
        price: 2699,
        category: "Accessories",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8edaM61eAt_uY80ad6dx43UT6ZrqWV1G_AdR0oNpzdA&s=10 alt=smartwatch"
    },
    {
        id: 6,
        name: "Skybags Backpack",
        price: 1599,
        category: "Accessories",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuqiCBWkSsmtEvTJgheJyoAUPZbgJG77YiEOJCy7BV-g&s=10 alt=Skybags Backpack"
    }
];

let cart = [];

function displayProducts(items) {
    const container = document.getElementById("products");

    container.innerHTML = "";

    items.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);

    cart.push(product);

    updateCart();

    alert(product.name + " added to cart!");
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;
}

function showCart() {
    document.getElementById("cart-modal").style.display = "flex";

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    document.getElementById("total").textContent =
        "Total: ₹" + total;
}

function removeItem(index) {
    cart.splice(index, 1);

    updateCart();
    showCart();
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            p => p.category === category
        );

        displayProducts(filtered);
    }
}

document.getElementById("search").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo checkout successful!");

    cart = [];
    updateCart();
    closeCart();
}

displayProducts(products);
