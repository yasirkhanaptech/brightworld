// --- Product Data ---
const products = [
    { id: 1, title: 'Eco LED Bulb 9W', type: 'bulbs', price: 450, img: './Images & Icons/Eco LED Bulb 9W.jpg', desc: '9W, 800lm, 2700K warm white', specs: ['9 Watts', '800 Lumens', '2700K (Warm White)', '2 years warranty'], stock: 10 },
    { id: 2, title: 'Spot Light 12W', type: 'spotlights', price: 1200, img: './Images & Icons/Spot Light 12W 2.jpg', desc: '12W LED Spot, adjustable beam', specs: ['12 Watts', 'Adjustable Beam', 'Cool White', '3 years warranty'], stock: 5 },
    { id: 3, title: 'Party String Lights', type: 'decor', price: 800, img: './Images & Icons/Party String Lights.jpg', desc: '10m decorative string lights', specs: ['10 meters', 'Multi-color', 'Waterproof IP44', '1 year warranty'], stock: 20 },
    { id: 4, title: 'Smart Bulb A1', type: 'smart', price: 1500, img: './Images & Icons/Smart LED Wifi.PNG', desc: 'WiFi controllable smart bulb', specs: ['App control', 'Voice compatible', 'RGB+Warm white', '1 year warranty'], stock: 8 },
    { id: 5, title: 'Tube Lights 18W', type: 'bulbs', price: 1500, img: './Images & Icons/Tube Lights 2.jpg', desc: 'Energy-efficient LED tube light', specs: ['18 Watts', 'Daylight White', 'Long lifespan', '2 years warranty'], stock: 15 },
    { id: 6, title: 'Outdoor Flood Light', type: 'spotlights', price: 2500, img: './Images & Icons/outdoor flood light.jpg', desc: 'Weatherproof flood light for outdoor use', specs: ['30 Watts', 'IP65 Waterproof', 'Bright illumination', '3 years warranty'], stock: 7 },
    { id: 7, title: 'Fairy Lights USB', type: 'decor', price: 600, img: './Images & Icons/Fairy String Light USB.jpg', desc: 'USB powered fairy lights for ambiance', specs: ['5 meters', 'Warm White', 'USB powered', '6 months warranty'], stock: 30 },
    { id: 8, title: 'Smart Strip Light', type: 'smart', price: 2000, img: './Images & Icons/Smart Strip Light.jpg', desc: 'App controlled RGB LED strip light', specs: ['5 meters', 'RGB Color', 'WiFi control', '1 year warranty'], stock: 12 },
    { id: 9, title: 'Vintage Edison Bulb', type: 'decor', price: 750, img: './Images & Icons/Vintage Edison Bulb.jpg', desc: 'Classic filament design for aesthetic appeal', specs: ['40 Watts', 'Warm Amber', 'Dimmable', '1 year warranty'], stock: 18 },
    { id: 10, title: 'Panel Light 60x60cm', type: 'bulbs', price: 3500, img: './Images & Icons/Panel Light.jpg', desc: 'Ultra-slim LED panel for uniform lighting', specs: ['48 Watts', 'Cool White', 'Recessed/Surface Mount', '3 years warranty'], stock: 6 },
    { id: 11, title: 'Garden Spike Light', type: 'spotlights', price: 1800, img: './Images & Icons/Garden Spike Light.jpg', desc: 'Adjustable spike light for garden accents', specs: ['7 Watts', 'Warm White', 'IP65 Outdoor', '2 years warranty'], stock: 11 },
    { id: 12, title: 'Smart Downlight', type: 'smart', price: 2200, img: './Images & Icons/Smart Down Light.jpg', desc: 'App-controlled recessed downlight', specs: ['10 Watts', 'Tunable White', 'Voice Control', '2 years warranty'], stock: 9 },
    { id: 13, title: 'Solar Pathway Lights (4-pack)', type: 'decor', price: 1200, img: './Images & Icons/Solar Pathway Lights.jpg', desc: 'Automatic solar-powered pathway illumination', specs: ['Solar Powered', 'Warm Glow', 'Weather Resistant', '1 year warranty'], stock: 25 },
    { id: 14, title: 'High Bay Light', type: 'spotlights', price: 8500, img: './Images & Icons/HighBay Lights.jpg', desc: 'Industrial-grade lighting for high ceilings', specs: ['100 Watts', 'Daylight White', 'Durable Aluminum', '5 years warranty'], stock: 3 },
    { id: 15, title: 'LED Strip Connector Kit', type: 'bulbs', price: 300, img: './Images & Icons/LED Strip Connector Kit.jpg', desc: 'Accessories for easy LED strip installation', specs: ['Solderless', 'Flexible', 'Universal Fit', '6 months warranty'], stock: 50 },
    { id: 16, title: 'Smart Plug (2-pack)', type: 'smart', price: 1000, img: './Images & Icons/Smart Plug 2 Pack.jpg', desc: 'Turn any appliance into a smart device', specs: ['WiFi Enabled', 'Timer Function', 'Voice Control', '1 year warranty'], stock: 15 }
];


// --- Global Variables & Initial Setup ---
let currentUser = null; // Stores logged-in user's email

// Get current page name for conditional script execution
const currentPage = window.location.pathname.split('/').pop();

// --- User Authentication (Simulated) ---
function saveUsers(users) {
    localStorage.setItem('brightworld_users', JSON.stringify(users));
}

function getUsers() {
    return JSON.parse(localStorage.getItem('brightworld_users') || '[]');
}

function saveCurrentUser(userEmail) {
    localStorage.setItem('brightworld_currentUser', userEmail);
    currentUser = userEmail;
    updateUserNav();
    updateCartDisplay(); // Update cart for the new user
}

function loadCurrentUser() {
    currentUser = localStorage.getItem('brightworld_currentUser');
    updateUserNav();
    updateCartDisplay(); // Load cart for the current user
}

function updateUserNav() {
    const userNav = document.getElementById('userNav');
    if (!userNav) return; // Only run if userNav element exists on the page

    if (currentUser) {
        userNav.innerHTML = `
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                    Welcome, ${currentUser.split('@')[0]}
                </a>
                <ul class="dropdown-menu" aria-labelledby="userDropdown">
                    <li><a class="dropdown-item" href="#">My Orders (Simulated)</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item" href="#" id="logoutBtn">Logout</a></li>
                </ul>
            </li>
        `;
        document.getElementById('logoutBtn').addEventListener('click', logout);
    } else {
        userNav.innerHTML = `
            <a class="nav-link" href="HTML/auth.html">Login / Sign Up</a>
        `;
    }
}

function logout() {
    localStorage.removeItem('brightworld_currentUser');
    localStorage.removeItem(`brightworld_cart_${currentUser}`); // Clear user-specific cart
    currentUser = null;
    updateUserNav();
    updateCartDisplay(); // Clear cart display
    alert('You have been logged out.');
    // Redirect to home or login page after logout
    if (currentPage === 'cart.html' || currentPage === 'auth.html') {
        window.location.href = '../index.html';
    } else {
        window.location.reload(); // Reload current page to reflect logout
    }
}

// --- Cart Management ---
function getCartKey() {
    return currentUser ? `brightworld_cart_${currentUser}` : 'brightworld_cart_guest';
}

function saveCart(cart) {
    localStorage.setItem(getCartKey(), JSON.stringify(cart));
}

function getCart() {
    return JSON.parse(localStorage.getItem(getCartKey()) || '[]');
}

function updateCartDisplay() {
    const cart = getCart();
    const cartCountElement = document.getElementById('cartItemCount');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        cartCountElement.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
    // If on the cart page, re-render it
    if (currentPage === 'cart.html') {
        renderCartPage();
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    if (product.stock === 0) {
        alert('Sorry, this item is currently out of stock.');
        return;
    }

    let cart = getCart();
    let cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity++;
            alert(`${product.title} quantity updated in cart!`);
        } else {
            alert(`Cannot add more ${product.title}. Maximum stock reached.`);
        }
    } else {
        cart.push({ id: productId, title: product.title, price: product.price, quantity: 1, img: product.img });
        alert(`${product.title} added to cart!`);
    }

    saveCart(cart);
    updateCartDisplay();
}

function updateCartItemQuantity(productId, newQuantity) {
    let cart = getCart();
    const product = products.find(p => p.id === productId);

    if (!product) return;

    cart = cart.map(item => {
        if (item.id === productId) {
            const quantity = Math.max(1, Math.min(newQuantity, product.stock)); // Ensure quantity is between 1 and stock
            item.quantity = quantity;
        }
        return item;
    }).filter(item => item.quantity > 0); // Remove if quantity becomes 0 (though buttons prevent this)

    saveCart(cart);
    updateCartDisplay();
}

function removeCartItem(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartDisplay();
}

function renderCartPage() {
    const cart = getCart();
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const cartSummary = document.getElementById('cartSummary');
    const cartTotalElement = document.getElementById('cartTotal');

    if (!cartItemsContainer) return; // Only run if on cart.html

    cartItemsContainer.innerHTML = ''; // Clear previous items
    let total = 0;

    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartSummary.style.display = 'none';
    } else {
        emptyCartMessage.style.display = 'none';
        cartSummary.style.display = 'block';

        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (!product) return;

            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <img src="${item.img}" alt="${item.title}">
                <div class="cart-item-details">
                    <h6>${item.title}</h6>
                    <p class="text-muted mb-1">Price: PKR ${item.price.toLocaleString()}</p>
                    <p class="price">Subtotal: PKR ${(item.price * item.quantity).toLocaleString()}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="btn btn-outline-secondary btn-sm decrease-quantity" data-product-id="${item.id}" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                    <input type="number" class="form-control form-control-sm quantity-input" value="${item.quantity}" min="1" max="${product.stock}" data-product-id="${item.id}">
                    <button class="btn btn-outline-secondary btn-sm increase-quantity" data-product-id="${item.id}" ${item.quantity >= product.stock ? 'disabled' : ''}>+</button>
                    <button class="btn btn-danger btn-sm remove-item" data-product-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
            total += item.price * item.quantity;
        });

        cartTotalElement.textContent = `PKR ${total.toLocaleString()}`;

        // Add event listeners for cart item actions
        cartItemsContainer.querySelectorAll('.decrease-quantity').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                const input = e.target.nextElementSibling;
                updateCartItemQuantity(productId, parseInt(input.value) - 1);
            });
        });
        cartItemsContainer.querySelectorAll('.increase-quantity').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                const input = e.target.previousElementSibling;
                updateCartItemQuantity(productId, parseInt(input.value) + 1);
            });
        });
        cartItemsContainer.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                updateCartItemQuantity(productId, parseInt(e.target.value));
            });
        });
        cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('button').dataset.productId);
                if (confirm('Are you sure you want to remove this item from your cart?')) {
                    removeCartItem(productId);
                }
            });
        });
    }
}

// --- Product Rendering (for index.html) ---
function renderProducts(filter = null, targetContainerId = 'productList-all') {
    const container = document.getElementById(targetContainerId);
    if (!container) {
        // This function might be called on pages without product lists, so just return
        return;
    }
    container.innerHTML = ''; // Clear previous products

    const list = products.filter(p => !filter || p.type === filter);
    if (list.length === 0) {
        container.innerHTML = '<p class="text-center text-muted mt-4">No products found in this category.</p>';
        return;
    }

    list.forEach(p => {
        const col = document.createElement('div');
        col.className = 'col-sm-6 col-md-3';
        col.innerHTML = `
            <div class="card product-card h-100">
                <img src="${p.img}" class="card-img-top" alt="${p.title}">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${p.title}</h6>
                    <p class="card-text text-muted small mb-2">${p.desc}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center">
                        <span class="badge bg-light text-dark badge-price">PKR ${p.price.toLocaleString()}</span>
                        <div>
                            <button class="btn btn-sm btn-outline-primary me-1 view-product-btn" data-product-id="${p.id}">View</button>
                            <button class="btn btn-sm btn-primary add-to-cart-btn" data-product-id="${p.id}" ${p.stock === 0 ? 'disabled' : ''}>
                                ${p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
        container.appendChild(col);
    });

    // Add event listeners for view and add to cart buttons
    container.querySelectorAll('.view-product-btn').forEach(button => {
        button.addEventListener('click', (e) => openProduct(parseInt(e.target.dataset.productId)));
    });
    container.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (e) => addToCart(parseInt(e.target.dataset.productId)));
    });
}

function openProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;

    const productModal = document.getElementById('productModal');
    if (!productModal) {
        // If product modal doesn't exist (e.g., on other pages), just alert
        alert(`Product: ${p.title}\nPrice: PKR ${p.price.toLocaleString()}\nDescription: ${p.desc}\nStock: ${p.stock}`);
        return;
    }

    document.getElementById('pmImg').src = p.img;
    document.getElementById('pmTitle').textContent = p.title;
    document.getElementById('pmDesc').textContent = p.desc;
    document.getElementById('pmPrice').textContent = `PKR ${p.price.toLocaleString()}`;

    const pmStock = document.getElementById('pmStock');
    if (pmStock) {
        pmStock.textContent = `In Stock: ${p.stock}`;
        pmStock.className = `badge ${p.stock > 0 ? 'bg-success' : 'bg-danger'}`;
    }

    const ul = document.getElementById('pmSpecs');
    ul.innerHTML = '';
    p.specs.forEach(s => {
        const li = document.createElement('li');
        li.textContent = s;
        ul.appendChild(li);
    });

    const addToCartBtnModal = document.getElementById('addToCartBtn');
    addToCartBtnModal.dataset.productId = p.id;
    addToCartBtnModal.disabled = p.stock === 0;
    addToCartBtnModal.textContent = p.stock === 0 ? 'Out of Stock' : 'Add to Cart';

    const modal = new bootstrap.Modal(productModal);
    modal.show();
}

// --- Event Listeners and Initializations ---
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    loadCurrentUser(); // Load user and update nav/cart on every page load

    // Conditional script execution based on current page
    if (currentPage === 'index.html' || currentPage === '') { // Home page
        // Event listener for the modal's Add to Cart button (only if modal exists)
        const addToCartBtn = document.getElementById('addToCartBtn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                addToCart(productId);
            });
        }

        // Initial render of all products into the 'all' tab
        renderProducts(null, 'productList-all');

        // Product Tabs Filtering
        const productTabButtons = document.querySelectorAll('#productTabs [data-bs-toggle="pill"]');
        productTabButtons.forEach(btn => {
            btn.addEventListener('shown.bs.tab', (event) => {
                const targetId = event.target.getAttribute('data-bs-target'); // e.g., "#bulbs-tab"
                const filterType = targetId.replace('-tab', '').replace('#', ''); // e.g., "bulbs"
                const containerId = `productList-${filterType}`; // e.g., "productList-bulbs"

                if (filterType === 'all') {
                    renderProducts(null, containerId); // Render all products into the 'all' tab
                } else {
                    renderProducts(filterType, containerId); // Render filtered products into specific tab
                }
            });
        });

        // Handle dropdown filter links (for index.html)
        document.querySelectorAll('.product-filter-link').forEach(link => {
            link.addEventListener('click', (e) => {
                // This is handled by the href directly now, but we can add a scroll behavior
                // e.preventDefault(); // Don't prevent default if we want the link to navigate
                const filterType = e.target.dataset.filter; // e.g., "bulbs"
                const targetTabId = `${filterType}-tab`; // e.g., "bulbs-tab"

                // If on the index page, activate the tab and scroll
                if (currentPage === 'index.html' || currentPage === '') {
                    const tabButton = document.querySelector(`#productTabs button[data-bs-target="#${targetTabId}"]`);
                    if (tabButton) {
                        const bsTab = new bootstrap.Tab(tabButton);
                        bsTab.show();
                    }
                    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
                }
                // If on another page, the href will take them to index.html#products and the script will handle the tab activation
            });
        });

        // Check URL hash and filter parameter for product tab activation on load
        const urlParams = new URLSearchParams(window.location.search);
        const filterFromUrl = urlParams.get('filter');
        if (filterFromUrl) {
            const tabButton = document.querySelector(`#productTabs button[data-bs-target="#${filterFromUrl}-tab"]`);
            if (tabButton) {
                const bsTab = new bootstrap.Tab(tabButton);
                bsTab.show();
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            }
        }


    } else if (currentPage === 'auth.html') { // Auth page
        document.getElementById('signupForm').addEventListener('submit', e => {
            e.preventDefault();
            const username = document.getElementById('signupUsername').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            const signupMessage = document.getElementById('signupMessage');

            if (password !== confirmPassword) {
                signupMessage.innerHTML = '<div class="alert alert-danger">Passwords do not match!</div>';
                return;
            }

            let users = getUsers();
            if (users.some(user => user.email === email)) {
                signupMessage.innerHTML = '<div class="alert alert-warning">Email already registered. Please login.</div>';
                return;
            }

            const hashedPassword = btoa(password);
            users.push({ username, email, password: hashedPassword });
            saveUsers(users);
            signupMessage.innerHTML = '<div class="alert alert-success">Sign up successful! Please login.</div>';
            e.target.reset();
            const loginTab = new bootstrap.Tab(document.getElementById('login-tab'));
            loginTab.show();
        });

        document.getElementById('loginForm').addEventListener('submit', e => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const loginMessage = document.getElementById('loginMessage');

            const users = getUsers();
            const user = users.find(u => u.email === email && u.password === btoa(password));

            if (user) {
                saveCurrentUser(user.email);
                loginMessage.innerHTML = '<div class="alert alert-success">Login successful! Redirecting...</div>';
                setTimeout(() => {
                    window.location.href = '../index.html'; // Redirect to home page
                }, 1500);
            } else {
                loginMessage.innerHTML = '<div class="alert alert-danger">Invalid email or password.</div>';
            }
        });
    } else if (currentPage === 'cart.html') { // Cart page
        renderCartPage(); // Render cart items on page load
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                if (!currentUser) {
                    alert('Please login to proceed with checkout.');
                    window.location.href = 'auth.html'; // Redirect to auth page
                    return;
                }
                const cart = getCart();
                if (cart.length === 0) {
                    alert('Your cart is empty!');
                    return;
                }
                alert('Simulating checkout... Your order has been placed! (This is a demo, no actual transaction occurred).');
                localStorage.removeItem(getCartKey()); // Clear cart after "checkout"
                updateCartDisplay();
                // Optionally redirect to an order confirmation page or home
                window.location.href = '../index.html';
            });
        }
    } else if (currentPage === 'contact.html') { // Contact page
        document.getElementById('contactForm').addEventListener('submit', e => {
            e.preventDefault();
            document.getElementById('cMessage').innerHTML = '<div class="alert alert-success">Message sent — thank you! We will get back to you shortly.</div>';
            e.target.reset();
        });
    }

    // Common event listeners for feedback and queries (if forms exist on the page)
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('fbName').value,
                email = document.getElementById('fbEmail').value,
                text = document.getElementById('fbText').value;
            const fb = JSON.parse(localStorage.getItem('brightworld_feedback') || '[]');
            fb.push({ name, email, text, ts: new Date().toISOString() });
            localStorage.setItem('brightworld_feedback', JSON.stringify(fb));
            document.getElementById('fbMessage').innerHTML = '<div class="alert alert-success">Thanks for your feedback — saved.</div>';
            e.target.reset();
        });
    }

    const queryForm = document.getElementById('queryForm');
    if (queryForm) {
        queryForm.addEventListener('submit', e => {
            e.preventDefault();
            const q = {
                name: document.getElementById('qName').value,
                email: document.getElementById('qEmail').value,
                subject: document.getElementById('qSubject').value,
                text: document.getElementById('qText').value,
                ts: new Date().toISOString()
            };
            const qs = JSON.parse(localStorage.getItem('brightworld_queries') || '[]');
            qs.push(q);
            localStorage.setItem('brightworld_queries', JSON.stringify(qs));
            document.getElementById('qMessage').innerHTML = '<div class="alert alert-info">Query sent — we will get back to you via email.</div>';
            e.target.reset();
        });
    }

    // Download Description Functions (if buttons exist on the page)
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');
    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener('click', async () => {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            const text = document.getElementById('fullDescription').value;
            const lines = doc.splitTextToSize(text, 180);
            doc.setFontSize(12);
            doc.text(lines, 10, 10);
            doc.save('BrightWorld-description.pdf');
        });
    }

    const downloadDocBtn = document.getElementById('downloadDocBtn');
    if (downloadDocBtn) {
        downloadDocBtn.addEventListener('click', () => {
            const text = document.getElementById('fullDescription').value.replace(/\n/g, '\r\n');
            const blob = new Blob(['\ufeff', text], { type: 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'BrightWorld-description.doc';
            document.body.appendChild(a);
            a.click();
            a.remove();
        });
    }

    function display_location_enabled() {
    var str = 'geolocation is not supported in this browser'
    if (navigator.geolocation) {
        str = 'geolocation is supported in this browser'
        alert(str)
    } else {
        alert(str)
    }
}


});

 // Geolocation function
        document.getElementById('locationBtn').addEventListener('click', () => {
            const status = document.getElementById('locationStatus');
            const map = document.getElementById('map');

            if ('geolocation' in navigator) {
                status.textContent = "Fetching your location...";
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        status.textContent = `Latitude: ${latitude.toFixed(5)}, Longitude: ${longitude.toFixed(5)}`;
                        const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.01}%2C${latitude - 0.01}%2C${longitude + 0.01}%2C${latitude + 0.01}&layer=mapnik&marker=${latitude}%2C${longitude}`;
                        map.innerHTML = `<iframe src="${mapUrl}" width="100%" height="350" style="border:0;" allowfullscreen="" loading="lazy"></iframe>`;
                    },
                    (error) => {
                        switch (error.code) {
                            case 1:
                                status.textContent = "Permission denied. Please allow location access.";
                                break;
                            case 2:
                                status.textContent = "Location unavailable.";
                                break;
                            case 3:
                                status.textContent = "Request timed out.";
                                break;
                            default:
                                status.textContent = "An unknown error occurred.";
                        }
                    }
                );
            } else {
                status.textContent = "Geolocation is not supported by your browser.";
            }
        });