const API_BASE = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', async () => {
    const path = window.location.pathname;

    // ==========================================
    // HOME PAGE LOGIC
    // ==========================================
    if (path.endsWith('index.html') || path.endsWith('/') || path === '') {
        const gridContainer = document.getElementById('iceCreamGrid');
        const openModalBtn = document.getElementById('openAddModalBtn');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const addModal = document.getElementById('addModal');
        const addForm = document.getElementById('addIceCreamForm');

        // --- Load and render cards ---
        async function loadIceCreams() {
            try {
                gridContainer.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color:#94a3b8;">Loading flavors...</p>';
                const response = await fetch(`${API_BASE}/api/icecreams`);
                if (!response.ok) throw new Error('Server error');
                const iceCreams = await response.json();

                gridContainer.innerHTML = '';
                if (iceCreams && iceCreams.length > 0) {
                    iceCreams.forEach(item => renderCard(item));
                } else {
                    gridContainer.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color:#94a3b8;">No flavors available. Add one!</p>';
                }
            } catch (error) {
                console.error("Failed to load ice creams:", error);
                gridContainer.innerHTML = '<p style="color:#f87171; text-align:center; grid-column: 1/-1;">Error loading flavors. Make sure the server is running on port 3000.</p>';
            }
        }

        // --- Render a single card ---
        function renderCard(item) {
            const card = document.createElement('div');
            card.className = 'ice-cream-card';
            card.setAttribute('data-id', item.id);
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1559182574-d4b9015cfa25?auto=format&fit=crop&q=80&w=800'">
                <div class="card-content">
                    <h3>${item.name}</h3>
                    <p class="price">$${parseFloat(item.price).toFixed(2)}</p>
                    <div class="card-actions">
                        <a href="details.html?id=${item.id}" class="btn btn-details">View Details</a>
                        <button class="btn btn-delete" data-id="${item.id}" title="Delete flavor">🗑 Delete</button>
                    </div>
                </div>
            `;

            // Wire delete button
            card.querySelector('.btn-delete').addEventListener('click', async (e) => {
                e.preventDefault();
                if (!confirm(`Are you sure you want to delete "${item.name}"?`)) return;

                const btn = e.currentTarget;
                btn.disabled = true;
                btn.textContent = 'Deleting...';

                try {
                    const res = await fetch(`${API_BASE}/api/icecreams/${item.id}`, { method: 'DELETE' });
                    const result = await res.json();
                    if (res.ok) {
                        card.style.transition = 'all 0.4s ease';
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        setTimeout(() => card.remove(), 400);
                    } else {
                        alert('Error deleting: ' + result.error);
                        btn.disabled = false;
                        btn.textContent = '🗑 Delete';
                    }
                } catch (err) {
                    alert('Server error while deleting. Please try again.');
                    btn.disabled = false;
                    btn.textContent = '🗑 Delete';
                }
            });

            gridContainer.appendChild(card);
        }

        // --- Modal open/close ---
        if (openModalBtn) {
            openModalBtn.addEventListener('click', () => {
                addModal.style.display = 'flex';
            });
        }
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                addModal.style.display = 'none';
                addForm.reset();
            });
        }
        // Close on outside click
        if (addModal) {
            addModal.addEventListener('click', (e) => {
                if (e.target === addModal) {
                    addModal.style.display = 'none';
                    addForm.reset();
                }
            });
        }

        // --- Add new flavor ---
        if (addForm) {
            addForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const submitBtn = document.getElementById('addSubmitBtn');
                submitBtn.textContent = 'Adding...';
                submitBtn.disabled = true;

                const formData = new FormData(addForm);
                const rawIngredients = formData.get('ingredients');
                const ingredientsArray = rawIngredients.split(',').map(s => s.trim()).filter(Boolean);

                const payload = {
                    name: formData.get('name'),
                    description: formData.get('description'),
                    ingredients: ingredientsArray,
                    price: parseFloat(formData.get('price')),
                    image: formData.get('image')
                };

                try {
                    const res = await fetch(`${API_BASE}/api/icecreams`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    const result = await res.json();
                    if (res.ok) {
                        // Fetch the newly created record to get its ID back
                        const newRes = await fetch(`${API_BASE}/api/icecreams/${result.id}`);
                        const newItem = await newRes.json();
                        renderCard(newItem);
                        addModal.style.display = 'none';
                        addForm.reset();
                    } else {
                        alert('Error adding flavor: ' + result.error);
                    }
                } catch (err) {
                    alert('Server error while adding. Please try again.');
                } finally {
                    submitBtn.textContent = 'Add Flavor';
                    submitBtn.disabled = false;
                }
            });
        }

        // Initial load
        await loadIceCreams();
    }

    
    // DETAILS PAGE LOGIC
   
    if (path.endsWith('details.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const flavorId = urlParams.get('id');
        const detailsContainer = document.getElementById('flavorDetails');

        if (detailsContainer && flavorId) {
            try {
                detailsContainer.innerHTML = '<p style="text-align:center; color:#94a3b8;">Loading details...</p>';
                const response = await fetch(`${API_BASE}/api/icecreams/${flavorId}`);

                if (response.ok) {
                    const flavor = await response.json();
                    detailsContainer.innerHTML = `
                        <div class="details-layout">
                            <div class="details-image">
                                <img src="${flavor.image}" alt="${flavor.name}" onerror="this.src='https://images.unsplash.com/photo-1559182574-d4b9015cfa25?auto=format&fit=crop&q=80&w=800'">
                            </div>
                            <div class="details-info">
                                <h2>${flavor.name}</h2>
                                <p class="price-large">$${parseFloat(flavor.price).toFixed(2)}</p>
                                <p class="desc">${flavor.description}</p>
                                <h4>Ingredients</h4>
                                <ul class="ingredients-list">
                                    ${flavor.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                                </ul>
                                
                                <a href="index.html" class="back-link">&larr; Back to flavors</a>
                            </div>
                        </div>
                    `;
                } else {
                    detailsContainer.innerHTML = `<p class="error">Flavor not found. <a href="index.html">Go back</a>.</p>`;
                }
            } catch (error) {
                console.error("Failed to fetch flavor:", error);
                detailsContainer.innerHTML = `<p class="error">Error loading details. <a href="index.html">Go back</a>.</p>`;
            }
        }
    }

    
    // CONTACT PAGE LOGIC
   
    if (path.endsWith('contact.html')) {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData.entries());

                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;
                submitBtn.innerText = 'Sending...';
                submitBtn.disabled = true;

                try {
                    const response = await fetch(`${API_BASE}/api/contact`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data)
                    });
                    const result = await response.json();
                    if (response.ok) {
                        alert('Thank you for reaching out! We will get back to you soon.');
                        contactForm.reset();
                    } else {
                        alert('Failed to send message: ' + (result.error || 'Unknown error'));
                    }
                } catch (error) {
                    alert('Error connecting to the server. Please try again later.');
                } finally {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                }
            });
        }
    }
});
