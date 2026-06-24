// Product Detail Page JavaScript

let currentProduct = null;
let selectedProductRating = 0;
let currentQuantity = 1;

// Get product ID from URL
function getProductIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id'));
}

// Load product details
function loadProductDetails() {
    const productId = getProductIdFromURL();
    
    if (!productId) {
        window.location.href = 'index.html';
        return;
    }
    
    currentProduct = products.find(p => p.id === productId);
    
    if (!currentProduct) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.getElementById('pageTitle').textContent = `${currentProduct.name} - TrueCart`;
    
    // Update breadcrumb
    document.getElementById('breadcrumbCategory').textContent = currentProduct.category;
    
    // Update product image
    document.getElementById('productImage').src = currentProduct.image;
    document.getElementById('productImage').alt = currentProduct.name;
    
    // Update product info
    document.getElementById('productCategory').textContent = currentProduct.category;
    document.getElementById('productName').textContent = currentProduct.name;
    document.getElementById('productRating').textContent = currentProduct.rating;
    document.getElementById('productPrice').textContent = `PKR ${currentProduct.price.toLocaleString()}`;
    document.getElementById('productDescription').textContent = currentProduct.description;
    
    // Update stock status
    const stockStatus = document.getElementById('stockStatus');
    const stockInfo = document.getElementById('stockInfo');
    
    if (currentProduct.stock > 0) {
        stockStatus.innerHTML = `
            <span class="flex items-center gap-2">
                <span class="w-3 h-3 bg-green-500 rounded-full"></span>
                <span class="font-semibold text-green-700">In Stock</span>
            </span>
        `;
        stockInfo.textContent = `${currentProduct.stock} items available • ${currentProduct.sold} sold`;
        
        // Show purchase section
        document.getElementById('purchaseSection').classList.remove('hidden');
        document.getElementById('soldOutSection').classList.add('hidden');
        
        // Set max quantity
        document.getElementById('quantity').max = currentProduct.stock;
    } else {
        stockStatus.innerHTML = `
            <span class="flex items-center gap-2">
                <span class="w-3 h-3 bg-red-500 rounded-full"></span>
                <span class="font-semibold text-red-700">Out of Stock</span>
            </span>
        `;
        stockInfo.textContent = `${currentProduct.sold} sold • Currently unavailable`;
        
        // Show sold out section
        document.getElementById('purchaseSection').classList.add('hidden');
        document.getElementById('soldOutSection').classList.remove('hidden');
    }
    
    // Update specifications
    const specsList = document.getElementById('productSpecifications');
    if (currentProduct.specifications && currentProduct.specifications.length > 0) {
        specsList.innerHTML = currentProduct.specifications.map(spec => `
            <li class="flex items-start gap-2">
                <svg class="w-5 h-5 text-slate-900 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700">${spec}</span>
            </li>
        `).join('');
    } else {
        specsList.innerHTML = '<li class="text-gray-500 italic">No specifications available</li>';
    }
    
    // Load product reviews
    loadProductReviews();
}

// Quantity controls
function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    const currentValue = parseInt(quantityInput.value);
    const maxValue = parseInt(quantityInput.max) || currentProduct.stock;
    
    if (currentValue < maxValue) {
        quantityInput.value = currentValue + 1;
        currentQuantity = currentValue + 1;
    } else {
        showToast(`Maximum ${maxValue} items available`);
    }
}

function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    const currentValue = parseInt(quantityInput.value);
    
    if (currentValue > 1) {
        quantityInput.value = currentValue - 1;
        currentQuantity = currentValue - 1;
    }
}

// Add to cart from product detail page
function addProductToCart() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('quantity').value);
    let cart = storage.get('cart') || [];
    const existing = cart.find(item => item.id === currentProduct.id);
    
    if (existing) {
        const newQuantity = existing.quantity + quantity;
        if (newQuantity > currentProduct.stock) {
            showToast(`Only ${currentProduct.stock} items available in stock`);
            return;
        }
        existing.quantity = newQuantity;
    } else {
        if (quantity > currentProduct.stock) {
            showToast(`Only ${currentProduct.stock} items available in stock`);
            return;
        }
        cart.push({ ...currentProduct, quantity: quantity });
    }
    
    storage.set('cart', cart);
    updateCartCount();
    showToast(`${quantity} x ${currentProduct.name} added to cart!`);
    
    // Reset quantity to 1
    document.getElementById('quantity').value = 1;
    currentQuantity = 1;
}

// Product-specific rating
function setProductRating(rating) {
    selectedProductRating = rating;
    document.getElementById('reviewRating').value = rating;
    const stars = document.querySelectorAll('.product-rating-star');
    stars.forEach((star, index) => {
        star.style.color = index < rating ? '#FBBF24' : '#D1D5DB';
    });
}

// Submit product feedback
function submitProductFeedback(event) {
    event.preventDefault();
    
    if (!currentProduct) return;
    
    const review = {
        productId: currentProduct.id,
        productName: currentProduct.name,
        name: document.getElementById('reviewName').value,
        rating: selectedProductRating,
        message: document.getElementById('reviewMessage').value,
        date: new Date().toLocaleDateString()
    };
    
    // Get existing product reviews
    let productReviews = storage.get('productReviews') || {};
    if (!productReviews[currentProduct.id]) {
        productReviews[currentProduct.id] = [];
    }
    
    productReviews[currentProduct.id].unshift(review);
    storage.set('productReviews', productReviews);
    
    // Reset form
    document.getElementById('productFeedbackForm').reset();
    setProductRating(0);
    
    // Show success message
    document.getElementById('reviewSuccess').classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('reviewSuccess').classList.add('hidden');
    }, 3000);
    
    // Reload reviews
    loadProductReviews();
}

// Random Reviews Data
const randomReviews = [
    { name: 'Alice M.', rating: 5, message: 'Absolutely love this product! exceeded my expectations.' },
    { name: 'John D.', rating: 4, message: 'Great quality for the price. Fast shipping too.' },
    { name: 'Sarah W.', rating: 5, message: 'Exactly what I was looking for. Highly recommend!' },
    { name: 'Michael B.', rating: 3, message: 'Good product but shipping took a bit longer than expected.' },
    { name: 'Emily R.', rating: 5, message: 'Perfect! Will definitely buy again.' },
    { name: 'David K.', rating: 4, message: 'Solid build quality and looks great.' },
    { name: 'Jessica L.', rating: 5, message: 'Five stars! Customer service was also very helpful.' },
    { name: 'Ryan P.', rating: 4, message: 'Very happy with my purchase. value for money.' }
];

// Load product reviews
function loadProductReviews() {
    if (!currentProduct) return;
    
    const productReviews = storage.get('productReviews') || {};
    let reviews = productReviews[currentProduct.id] || [];
    
    // If no real reviews, generate random ones for display
    if (reviews.length === 0) {
        // Deterministic random based on product ID to keep it consistent per product
        const seed = currentProduct.id;
        const count = 3 + (seed % 3); // 3 to 5 reviews
        
        for(let i = 0; i < count; i++) {
            const reviewIndex = (seed + i) % randomReviews.length;
            const review = randomReviews[reviewIndex];
            // Add a fake date relative to today
            const date = new Date();
            date.setDate(date.getDate() - ((seed * (i + 1)) % 30)); 
            
            reviews.push({
                ...review,
                date: date.toLocaleDateString()
            });
        }
    }
    
    const reviewsList = document.getElementById('productReviewsList');
    const reviewCount = document.getElementById('reviewCount');
    
    if(reviewCount) {
        reviewCount.textContent = `(${reviews.length} review${reviews.length !== 1 ? 's' : ''})`;
    }
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p class="text-gray-500 italic">No reviews yet. Be the first to review this product!</p>';
        return;
    }
    
    reviewsList.innerHTML = reviews.map(review => `
        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition bg-gray-50">
            <div class="flex justify-between items-start mb-2">
                <div>
                    <span class="font-bold text-gray-900">${review.name}</span>
                    <p class="text-xs text-gray-500">${review.date}</p>
                </div>
                <div class="flex items-center gap-1">
                    <span class="text-yellow-400 font-bold">${'★'.repeat(review.rating)}</span>
                    <span class="text-gray-300 font-bold">${'★'.repeat(5 - review.rating)}</span>
                </div>
            </div>
            <p class="text-gray-700 text-sm leading-relaxed">"${review.message}"</p>
        </div>
    `).join('');
}

// Initialize page
window.addEventListener('DOMContentLoaded', function() {
    loadProductDetails();
    updateCartCount();
    
    // Auth UI Update
    const user = storage.get('currentUser');
    const authBtn = document.getElementById('authButton');
    const authBtnMobile = document.getElementById('authButtonMobile');
    
    if (user) {
        const name = user.fullName.split(' ')[0];
        if(authBtn) {
            authBtn.textContent = `Hi, ${name}`;
            authBtn.parentElement.onclick = () => window.location.href = 'account.html';
        }
        if(authBtnMobile) {
            authBtnMobile.textContent = `Hi, ${name}`;
            authBtnMobile.onclick = () => window.location.href = 'account.html';
        }
    }
});
