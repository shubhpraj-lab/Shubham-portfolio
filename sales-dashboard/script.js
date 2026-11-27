
const salesData = [
    { month: "Jan", revenue: 45000, orders: 120 },
    { month: "Feb", revenue: 58000, orders: 145 },
    { month: "Mar", revenue: 52000, orders: 132 },
    { month: "Apr", revenue: 72000, orders: 180 },
    { month: "May", revenue: 65000, orders: 165 },
    { month: "Jun", revenue: 85000, orders: 210 }
];

const products = [
    { name: "Laptop", revenue: 125000 },
    { name: "Smartphone", revenue: 98000 },
    { name: "Headphones", revenue: 65000 },
    { name: "Accessories", revenue: 42000 }
];

const regions = [
    { name: "Ahmedabad", revenue: 95000 },
    { name: "Mumbai", revenue: 82000 },
    { name: "Delhi", revenue: 72000 },
    { name: "Bangalore", revenue: 68000 }
];

function formatCurrency(value) {
    return "₹" + value.toLocaleString("en-IN");
}

function updateDashboard() {
    const filter = document.getElementById("periodFilter").value;

    let filteredData = salesData;

    if (filter === "first") {
        filteredData = salesData.slice(0, 3);
    } else if (filter === "second") {
        filteredData = salesData.slice(3, 6);
    }

    const totalRevenue = filteredData.reduce(
        (sum, item) => sum + item.revenue, 0
    );

    const totalOrders = filteredData.reduce(
        (sum, item) => sum + item.orders, 0
    );

    const averageOrder = totalOrders
        ? Math.round(totalRevenue / totalOrders)
        : 0;

    document.getElementById("revenue").textContent =
        formatCurrency(totalRevenue);

    document.getElementById("orders").textContent =
        totalOrders.toLocaleString("en-IN");

    document.getElementById("average").textContent =
        formatCurrency(averageOrder);

    const maxRevenue = Math.max(
        ...filteredData.map(item => item.revenue)
    );

    document.getElementById("salesChart").innerHTML =
        filteredData.map(item => {
            const height = (item.revenue / maxRevenue) * 100;

            return `
                <div class="bar"
                     style="height: ${height}%"
                     title="${item.month}: ${formatCurrency(item.revenue)}">
                </div>
            `;
        }).join("");

    document.getElementById("chartLabels").innerHTML =
        filteredData.map(item =>
            `<span>${item.month}</span>`
        ).join("");
}

function displayProducts() {
    document.getElementById("productList").innerHTML =
        products.map(product => `
            <div class="product-row">
                <span>${product.name}</span>
                <span>${formatCurrency(product.revenue)}</span>
            </div>
        `).join("");
}

function displayRegions() {
    document.getElementById("regionList").innerHTML =
        regions.map(region => `
            <div class="region-row">
                <span>${region.name}</span>
                <span>${formatCurrency(region.revenue)}</span>
            </div>
        `).join("");
}

document.getElementById("periodFilter")
    .addEventListener("change", updateDashboard);

updateDashboard();
displayProducts();
displayRegions();
