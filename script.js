const products = [
    { name: "Smartphone", price: 15000, rating: 4.5, category: "Electronics" },
    { name: "Laptop", price: 55000, rating: 4.8, category: "Electronics" },
    { name: "Headphones", price: 2000, rating: 4.1, category: "Electronics" },
    { name: "Smart Watch", price: 3000, rating: 4.2, category: "Electronics" },
    { name: "T-Shirt", price: 500, rating: 4.0, category: "Clothing" },
    { name: "Jeans", price: 1200, rating: 4.3, category: "Clothing" },
    { name: "Jacket", price: 2500, rating: 4.6, category: "Clothing" },
    { name: "Shoes", price: 2200, rating: 4.4, category: "Clothing" },
    { name: "Novel Book", price: 400, rating: 4.7, category: "Books" },
    { name: "Science Book", price: 600, rating: 4.5, category: "Books" },
    { name: "Notebook", price: 150, rating: 4.0, category: "Books" },
    { name: "Comics", price: 250, rating: 3.9, category: "Books" },
    { name: "Wallet", price: 700, rating: 4.2, category: "Accessories" },
    { name: "Belt", price: 350, rating: 4.1, category: "Accessories" },
    { name: "Sunglasses", price: 1200, rating: 4.6, category: "Accessories" },
    { name: "Cap", price: 300, rating: 3.8, category: "Accessories" },
    { name: "Power Bank", price: 1800, rating: 4.4, category: "Electronics" },
    { name: "Tablet", price: 22000, rating: 4.5, category: "Electronics" },
    { name: "Scarf", price: 450, rating: 3.9, category: "Clothing" },
    { name: "Backpack", price: 1600, rating: 4.3, category: "Accessories" }
];

const container = document.getElementById("productContainer");
const sortSelect = document.getElementById("sortSelect");
const categoryFilter = document.getElementById("categoryFilter");

function renderProducts(list) {
    container.innerHTML = "";
    list.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p class="price">₹${product.price}</p>
            <p class="rating">Rating: ${product.rating} ⭐</p>
            <p class="category">${product.category}</p>
        `;
        container.appendChild(div);
    });
}

function applyFiltersAndSort() {
    let result = [...products];

    const selectedCategory = categoryFilter.value;
    if (selectedCategory !== "all") {
        result = result.filter(p => p.category === selectedCategory);
    }

    const sortType = sortSelect.value;
    if (sortType === "priceAsc") result.sort((a, b) => a.price - b.price);
    if (sortType === "priceDesc") result.sort((a, b) => b.price - a.price);
    if (sortType === "nameAsc") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortType === "nameDesc") result.sort((a, b) => b.name.localeCompare(a.name));
    if (sortType === "ratingAsc") result.sort((a, b) => a.rating - b.rating);
    if (sortType === "ratingDesc") result.sort((a, b) => b.rating - a.rating);

    renderProducts(result);
}

sortSelect.addEventListener("change", applyFiltersAndSort);
categoryFilter.addEventListener("change", applyFiltersAndSort);

renderProducts(products);
