/**
 * GRAND LUXE - Hotel Billing Script
 */

// =====================
// Data
// =====================
const menuItems = [
    // Starters
    { id: 1, name: "idli", category: "starters", price: 240, image: "https://i.pinimg.com/736x/6e/ce/8d/6ece8d9a9ad234ea9813cd29397ae44f.jpg" },
    { id: 2, name: "Van pongal", category: "starters", price: 280, image: "https://i.pinimg.com/1200x/f6/96/98/f69698a26bac4f460c86d7108532cfa2.jpg" },
    { id: 3, name: "Poori", category: "starters", price: 190, image: "https://i.pinimg.com/1200x/7f/06/05/7f060524ae0644bc28a83d69884e0013.jpg" },
    { id: 3, name: "vadai", category: "starters", price: 190, image: "https://i.pinimg.com/1200x/2d/b4/77/2db4776752d02a797abbc9479a0da903.jpg" },
    
    // Main Course
    { id: 4, name: "Sambar Rice", category: "main", price: 350, image: "https://i.pinimg.com/736x/28/b7/b7/28b7b7ec23f59c2c13b0b7a2a030add0.jpg" },
    { id: 5, name: "Curd Rise", category: "main", price: 290, image: "https://i.pinimg.com/1200x/81/8b/8f/818b8f807c1b81cde4d08148edd02eaf.jpg" },
    { id: 6, name: "Mutton Biryani", category: "main", price: 450, image: "https://i.pinimg.com/736x/a8/45/7c/a8457c3dc609efeef3b9715c50e9c2cc.jpg" },
    { id: 7, name: "Lemon Rice", category: "main", price: 220, image: "https://i.pinimg.com/736x/ee/ea/29/eeea29d211dc84d5770fbf76d6794d9f.jpg" },
    
    // Beverages
    { id: 8, name: "Tea", category: "drinks", price: 150, image: "https://i.pinimg.com/1200x/5c/b8/8a/5cb88a02e013987379378009ba8d7eb2.jpg" },
    { id: 9, name: "Fresh Lemon juice", category: "drinks", price: 90, image: "https://i.pinimg.com/1200x/ff/02/5b/ff025bc01db3a954679604c06cd73b00.jpg" },
    
    // Desserts
    { id: 10, name: "Sizzling Brownie", category: "dessert", price: 210, image: "https://i.pinimg.com/736x/f2/20/17/f22017bee748eeaad775c6177aedfaca.jpg" },
    { id: 11, name: "Gulab Jamun", category: "dessert", price: 120, image: "https://i.pinimg.com/736x/9c/64/1f/9c641f34a51c3d39c254f34acfb25011.jpg" }
];

let cart = [];
const TAX_RATE = 0.05;

// =====================
// Init
// =====================
document.addEventListener('DOMContentLoaded', () => {
    displayDate();
    renderMenu('all');
});

function displayDate() {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    document.getElementById('currentDate').innerText = new Date().toLocaleDateString('en-US', options);
}

// =====================
// Menu Logic
// =====================
function renderMenu(category) {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = '';

    const filtered = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'col';
        card.innerHTML = `
            <div class="card menu-card h-100" onclick="addToCart(${item.id})">
                <img src="${item.image}" class="card-img-top" alt="${item.name}">
                <div class="card-body">
                    <h5 class="card-title font-cinzel text-white mb-1">${item.name}</h5>
                    <div class="d-flex justify-content-between align-items-center mt-2">
                        <span class="text-gold fw-bold">₹${item.price}</span>
                        <button class="btn btn-sm btn-outline-gold rounded-circle">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterMenu(category) {
    // Update active tab
    document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderMenu(category);
}

// =====================
// Cart Logic
// =====================
function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateCartUI();
}

function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
}

function updateCartUI() {
    const tbody = document.getElementById('cartItems');
    const printBtn = document.getElementById('printBtn');
    
    if (cart.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted py-5">
                    <i class="fa-solid fa-basket-shopping fa-2x mb-2 opacity-50"></i>
                    <p class="mb-0 small">No items added yet</p>
                </td>
            </tr>`;
        printBtn.disabled = true;
        updateTotals();
        return;
    }

    printBtn.disabled = false;
    tbody.innerHTML = cart.map(item => `
        <tr>
            <td class="ps-3">
                <div class="fw-bold text-white">${item.name}</div>
                <small class="text-light-50">₹${item.price}</small>
            </td>
            <td class="text-center">
                <div class="btn-group btn-group-sm bg-dark rounded-pill border border-secondary">
                    <button class="btn btn-link text-white text-decoration-none py-0 px-2" onclick="updateQty(${item.id}, -1)">-</button>
                    <span class="px-2 py-1 text-gold fw-bold" style="font-size: 0.9rem">${item.qty}</span>
                    <button class="btn btn-link text-white text-decoration-none py-0 px-2" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </td>
            <td class="text-end pe-3 text-gold fw-bold">₹${item.price * item.qty}</td>
            <td class="text-end pe-2">
                <i class="fa-solid fa-xmark text-danger cursor-pointer" onclick="updateQty(${item.id}, -100)" style="cursor: pointer;"></i>
            </td>
        </tr>
    `).join('');

    updateTotals();
}

function updateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    document.getElementById('subtotal').innerText = formatMoney(subtotal);
    document.getElementById('tax').innerText = formatMoney(tax);
    document.getElementById('total').innerText = formatMoney(total);
}

function formatMoney(amount) {
    return '₹' + amount.toFixed(2);
}

// =====================
// Print Logic
// =====================
function showPreview() {
    const printItems = document.getElementById('printItems');
    const now = new Date();
    
    document.getElementById('billDate').innerText = 'Date: ' + now.toLocaleDateString();
    document.getElementById('billTime').innerText = 'Time: ' + now.toLocaleTimeString();

    printItems.innerHTML = cart.map(item => `
        <tr>
            <td>${item.name}</td>
            <td class="text-center">${item.qty}</td>
            <td class="text-end">₹${item.price * item.qty}</td>
        </tr>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    document.getElementById('printTotal').innerText = formatMoney(total);

    // Show Modal
    const modal = new bootstrap.Modal(document.getElementById('printModal'));
    modal.show();
}

function printBill() {
    window.print();
}

function resetBill() {
    if(confirm("Start a new bill? Current items will be cleared.")) {
        cart = [];
        updateCartUI();
    }
}
