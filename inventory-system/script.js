
let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 45000, quantity: 12 },
    { id: 2, name: "Keyboard", category: "Accessories", price: 1200, quantity: 4 },
    { id: 3, name: "Monitor", category: "Electronics", price: 12000, quantity: 2 },
    { id: 4, name: "Mouse", category: "Accessories", price: 650, quantity: 25 }
];

const productForm = document.getElementById("productForm");
const inventoryTable = document.getElementById("inventoryTable");
const searchInput = document.getElementById("searchInput");

function currency(value) {
    return "₹" + value.toLocaleString("en-IN");
}

function updateDashboard() {
    document.getElementById("totalProducts").textContent =
        products.length;

    const stock = products.reduce(
        (sum, product) => sum + product.quantity, 0
    );

    const value = products.reduce(
        (sum, product) => sum + product.price * product.quantity, 0
    );

    const lowStock = products.filter(
        product => product.quantity <= 5
    ).length;

    document.getElementById("totalStock").textContent = stock;
    document.getElementById("totalValue").textContent = currency(value);
    document.getElementById("lowStock").textContent = lowStock;
}

function displayProducts(search = "") {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())
    );

    inventoryTable.innerHTML = filteredProducts.map(product => {
        const isLow = product.quantity <= 5;

        return `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${escapeHTML(product.category)}</td>
                <td>${currency(product.price)}</td>
                <td>${product.quantity}</td>
                <td class="${isLow ? "stock-low" : "stock-good"}">
                    ${isLow ? "Low Stock" : "In Stock"}
                </td>
                <td>
                    <button class="delete-btn"
                        onclick="deleteProduct(${product.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");

    document.getElementById("emptyMessage").style.display =
        filteredProducts.length ? "none" : "block";
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const quantity = Number(document.getElementById("productQuantity").value);

    if (!name || !category || !Number.isFinite(price) ||
        price <= 0 || !Number.isInteger(quantity) || quantity < 0) {
        alert("Enter valid product details.");
        return;
    }

    products.push({
        id: Date.now(),
        name,
        category,
        price,
        quantity
    });

    productForm.reset();
    updateDashboard();
    displayProducts(searchInput.value);
});

function deleteProduct(id) {
    products = products.filter(product => product.id !== id);

    updateDashboard();
    displayProducts(searchInput.value);
}

searchInput.addEventListener("input", function() {
    displayProducts(this.value);
});

updateDashboard();
displayProducts();
