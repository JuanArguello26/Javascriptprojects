// --- Application State & Data ---

// This object will hold mock data for users and perfumes.
// In a real application, this would come from a server/database.
const database = {
    users: [
        { name: "Admin", email: "admin@example.com", password: "password123" }
    ],
    perfumes: [
        { id: 1, name: "Aventus", brand: "Creed", type: "niche", category: "men", stock: 50, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=Aventus" },
        { id: 2, name: "Sauvage", brand: "Dior", type: "designer", category: "men", stock: 120, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=Sauvage" },
        { id: 3, name: "Baccarat Rouge 540", brand: "Maison Francis Kurkdjian", type: "niche", category: "unisex", stock: 30, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=BR+540" },
        { id: 4, name: "Light Blue", brand: "Dolce & Gabbana", type: "designer", category: "women", stock: 200, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=Light+Blue" },
        { id: 5, name: "Black Orchid", brand: "Tom Ford", type: "designer", category: "women", stock: 80, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=Black+Orchid" },
        { id: 6, name: "Santal 33", brand: "Le Labo", type: "niche", category: "unisex", stock: 45, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=Santal+33" },
        { id: 7, name: "Acqua di Giò", brand: "Giorgio Armani", type: "designer", category: "men", stock: 150, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=Acqua+di+Gio" },
        { id: 8, name: "Good Girl", brand: "Carolina Herrera", type: "designer", category: "women", stock: 95, imageUrl: "https://placehold.co/400x400/EFEFEF/333333?text=Good+Girl" }
    ]
};

// --- DOM Element Selection ---
const loginView = document.getElementById('login-view');
const registerView = document.getElementById('register-view');
const forgotPasswordView = document.getElementById('forgot-password-view');
const dashboardView = document.getElementById('dashboard-view');
const perfumeGrid = document.getElementById('perfume-grid');
const userGreeting = document.getElementById('user-greeting');
const filterContainer = document.getElementById('filters');

// --- Functions ---

/**
 * Manages which view is visible to the user.
 * @param {string} viewToShow - The ID of the view to display.
 */
function switchView(viewToShow) {
    // Hide all views first
    document.querySelectorAll('.view').forEach(view => {
        view.style.display = 'none';
    });
    // Show the requested view
    const activeView = document.getElementById(viewToShow);
    if (activeView) {
        activeView.style.display = 'block';
    }
}

/**
 * Creates the HTML for a single perfume card.
 * @param {object} perfume - The perfume data object.
 * @returns {string} - The HTML string for the card.
 */
function createPerfumeCard(perfume) {
    const typeColor = perfume.type === 'niche' ? 'bg-purple-200 text-purple-800' : 'bg-blue-200 text-blue-800';
    const categoryColor = perfume.category === 'men' ? 'border-blue-500' : perfume.category === 'women' ? 'border-pink-500' : 'border-gray-500';
    
    return `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden transition transform hover:-translate-y-1">
            <img src="${perfume.imageUrl}" alt="${perfume.name}" class="w-full h-48 object-cover">
            <div class="p-4 border-t-4 ${categoryColor}">
                <div class="flex justify-between items-center mb-2">
                    <h3 class="text-lg font-bold text-gray-900">${perfume.name}</h3>
                    <span class="text-xs font-semibold px-2 py-1 rounded-full ${typeColor}">${perfume.type.charAt(0).toUpperCase() + perfume.type.slice(1)}</span>
                </div>
                <p class="text-sm text-gray-600 mb-4">${perfume.brand}</p>
                <div class="flex justify-between items-center">
                    <p class="text-sm font-medium text-gray-800">Stock:</p>
                    <p class="text-lg font-bold text-indigo-600">${perfume.stock}</p>
                </div>
            </div>
        </div>
    `;
}

/**
 * Renders perfumes to the grid based on the current filter.
 * @param {string} filter - The filter to apply ('all', 'niche', 'men', etc.).
 */
function renderPerfumes(filter = 'all') {
    let filteredPerfumes = database.perfumes;

    if (filter !== 'all') {
        filteredPerfumes = database.perfumes.filter(p => p.type === filter || p.category === filter);
    }
    
    if (filteredPerfumes.length === 0) {
        perfumeGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center">No perfumes found for this filter.</p>`;
    } else {
        perfumeGrid.innerHTML = filteredPerfumes.map(createPerfumeCard).join('');
    }
}

/**
 * Handles the login attempt.
 * @param {Event} event - The form submission event.
 */
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const user = database.users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        userGreeting.textContent = `Hello, ${user.name}!`;
        renderPerfumes();
        switchView('dashboard-view');
    } else {
        alert('Invalid email or password.');
    }
}

/**
 * Handles user registration.
 * @param {Event} event - The form submission event.
 */
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    if (database.users.some(u => u.email === email)) {
        alert('An account with this email already exists.');
        return;
    }
    
    const newUser = { name, email, password };
    database.users.push(newUser);
    alert('Registration successful! Please sign in.');
    switchView('login-view');
}

/**
 * Handles forgot password request.
 * @param {Event} event - The form submission event.
 */
function handleForgotPassword(event) {
    event.preventDefault();
    const email = document.getElementById('reset-email').value;
    alert(`If an account exists for ${email}, a password reset link has been sent.`);
    switchView('login-view');
}

/**
 * Logs the user out.
 */
function handleLogout() {
    localStorage.removeItem('loggedInUser');
    switchView('login-view');
}

/**
 * Handles filter button clicks.
 * @param {Event} event - The click event.
 */
function handleFilterClick(event) {
    if (event.target.classList.contains('filter-btn')) {
        // Style the active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('bg-indigo-600', 'text-white');
            btn.classList.add('bg-white', 'text-gray-700');
        });
        event.target.classList.add('bg-indigo-600', 'text-white');
        event.target.classList.remove('bg-white', 'text-gray-700');

        const filter = event.target.dataset.filter;
        renderPerfumes(filter);
    }
}

// --- Event Listeners ---
function setupEventListeners() {
    // Form submissions
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    document.getElementById('forgot-password-form').addEventListener('submit', handleForgotPassword);

    // Navigation links
    document.getElementById('show-register-link').addEventListener('click', () => switchView('register-view'));
    document.getElementById('forgot-password-link').addEventListener('click', () => switchView('forgot-password-view'));
    document.getElementById('show-login-link-from-register').addEventListener('click', () => switchView('login-view'));
    document.getElementById('show-login-link-from-forgot').addEventListener('click', () => switchView('login-view'));
    
    // Dashboard interactions
    document.getElementById('logout-button').addEventListener('click', handleLogout);
    filterContainer.addEventListener('click', handleFilterClick);
}


// --- Application Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    
    // Check if a user is already logged in (from a previous session)
    if (loggedInUser) {
        userGreeting.textContent = `Hello, ${loggedInUser.name}!`;
        renderPerfumes();
        switchView('dashboard-view');
    } else {
        switchView('login-view');
    }
});
