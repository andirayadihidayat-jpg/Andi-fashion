// Data produk - GAMBAR ANDA + LINK WA
const products = [
    {
        id: 1,
        name: "Celana Chino Premium",
        price: 180000,
        image: "https://www.image2url.com/r2/default/images/1776915752076-18a9b765-4ad2-4c89-9347-51c9acba9bae.jpg",
        detailLink: "https://wa.me/6281222861298?text=Halo%20Andi%20Rayadi,%20Saya%20mau%20pesan%20Celana%20Chino%20Premium%20Rp180.000"
    },
    {
        id: 2,
        name: "Celana Jeans Slim Fit",
        price: 130000,
        image: "https://www.image2url.com/r2/default/images/1776915829718-5314f05a-f282-4f5a-951c-adbb724ef971.jpg",
        detailLink: "https://wa.me/6281222861298?text=Halo%20Andi%20Rayadi,%20Saya%20mau%20pesan%20Celana%20Jeans%20Slim%20Fit%20Rp130.000"
    },
    {
        id: 3,
        name: "Celana Cargo Tactical",
        price: 194000,
        image: "https://www.image2url.com/r2/default/images/1776915893007-a350282d-57b3-4c29-9981-abd1924db67a.jpg",
        detailLink: "https://wa.me/6281222861298?text=Halo%20Andi%20Rayadi,%20Saya%20mau%20pesan%20Celana%20Cargo%20Tactical%20Rp194.000"
    },
    {
        id: 4,
        name: "Celana Kulot Modern",
        price: 200000,
        image: "https://www.image2url.com/r2/default/images/1776915957695-c57d5543-c44b-44cb-912f-e3fc446bdbcb.jpg",
        detailLink: "https://wa.me/6281222861298?text=Halo%20Andi%20Rayadi,%20Saya%20mau%20pesan%20Celana%20Kulot%20Modern%20Rp200.000"
    }
];

let cart = [];
const productsGrid = document.getElementById('products-grid');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const closeModal = document.querySelector('.close');

document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
});

// 🔥 RENDER DENGAN LINK GAMBAR!
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <!-- 👆 GAMBAR BISA DIKLIK → WA! -->
            <a href="${product.detailLink}" target="_blank" title="Klik untuk chat WA">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </a>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">Rp ${formatRupiah(product.price)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showNotification('✅ Ditambahkan ke keranjang!');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function formatRupiah(angka) {
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

document.getElementById('cart').addEventListener('click', function(e) {
    e.preventDefault();
    renderCart();
    cartModal.style.display = 'block';
});

closeModal.onclick = () => cartModal.style.display = 'none';
window.onclick = (e) => { if (e.target == cartModal) cartModal.style.display = 'none'; }

function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">🛒 Keranjang kosong</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name} (x${item.quantity})</span>
            <span>Rp ${formatRupiah(item.price * item.quantity)}</span>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatRupiah(total);
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; top: 100px; right: 20px;
        background: #27ae60; color: white;
        padding: 1rem 1.5rem; border-radius: 10px;
        z-index: 3000; font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}