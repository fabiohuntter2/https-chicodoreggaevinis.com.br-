// Catalogo de produtos (edite aqui para trocar imagens, textos e audios)
const PRODUCTS = [
    {
        id: 1,
        title: "I Wanna Be Loved",
        artist: "Winston Groovy",
        price: 150.00,
        image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=2000&auto=format&fit=crop",
        audio: "https://raw.githubusercontent.com/fabiohuntter2/MEUS-AUDIOS/main/amostra%20site%201.mp3",
        category: "vinis",
        featured: true,
        new: true
    },
    {
        id: 2,
        title: "Super Hits Vol. 1",
        artist: "Varios Artistas",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "vinis",
        featured: true,
        new: true
    },
    {
        id: 3,
        title: "Queen Of The Nile",
        artist: "The Studwins",
        price: 180.00,
        image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "vinis",
        featured: true,
        new: false
    },
    {
        id: 4,
        title: "Pave The Way",
        artist: "Mikey Dread",
        price: 200.00,
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "vinis",
        featured: true,
        new: false
    },
    {
        id: 5,
        title: "Reggae Power (LP)",
        artist: "The Gladiators",
        price: 160.00,
        image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "lps",
        featured: true,
        new: false
    },
    {
        id: 6,
        title: "Compacto Roots (7\")",
        artist: "Johnny Clarke",
        price: 80.00,
        image: "https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "compactos",
        featured: false,
        new: true
    },
    {
        id: 7,
        title: "Dub Plate (10\")",
        artist: "King Tubby",
        price: 140.00,
        image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "singles",
        featured: false,
        new: false
    },
    {
        id: 8,
        title: "Super Oferta Reggae",
        artist: "Bob Marley",
        price: 50.00,
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "ofertas",
        featured: true,
        new: false
    },
    {
        id: 9,
        title: "Promocao da Semana",
        artist: "Peter Tosh",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1524678606372-56527bb42c43?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "promocoes",
        featured: false,
        new: false
    },
    {
        id: 10,
        title: "Camiseta Reggae (Diversos)",
        artist: "Chico do Reggae",
        price: 60.00,
        image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2000&auto=format&fit=crop",
        audio: null,
        category: "diversos",
        featured: false,
        new: true
    },
    {
        id: 11,
        title: "Camiseta Reggae (Diversos)",
        artist: "Chico do Reggae",
        price: 60.00,
        image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2000&auto=format&fit=crop",
        audio: null,
        category: "diversos",
        featured: false,
        new: true
    },
    {
        id: 12,
        title: "Roots Selection (LP)",
        artist: "Various",
        price: 175.00,
        image: "https://images.unsplash.com/photo-1507878866276-a947ef722fee?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        category: "lps",
        featured: true,
        new: true
    },
    {
        id: 13,
        title: "Dubwise Anthem (LP)",
        artist: "Scientist",
        price: 190.00,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        category: "lps",
        featured: false,
        new: false
    },
    {
        id: 14,
        title: "Compacto Lovers (7\")",
        artist: "Sugar Minott",
        price: 95.00,
        image: "https://images.unsplash.com/photo-1519996529931-28324d5a6300?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        category: "compactos",
        featured: true,
        new: true
    },
    {
        id: 15,
        title: "Compacto Dub (7\")",
        artist: "Augustus Pablo",
        price: 110.00,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        category: "compactos",
        featured: false,
        new: false
    },
    {
        id: 16,
        title: "12\" Sound System Special",
        artist: "Channel One",
        price: 160.00,
        image: "https://images.unsplash.com/photo-1454922915609-78549ad709bb?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        category: "singles",
        featured: true,
        new: true
    },
    {
        id: 17,
        title: "10\" Dubplate Edition",
        artist: "King Tubby",
        price: 155.00,
        image: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        category: "singles",
        featured: false,
        new: false
    },
    {
        id: 18,
        title: "Rare Studio Cut",
        artist: "Burning Spear",
        price: 420.00,
        image: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        category: "raridades",
        featured: true,
        new: false
    },
    {
        id: 19,
        title: "Collector's Press",
        artist: "The Wailers",
        price: 510.00,
        image: "https://images.unsplash.com/photo-1507878866276-a947ef722fee?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        category: "raridades",
        featured: false,
        new: true
    },
    {
        id: 20,
        title: "Oferta Reggae Mix",
        artist: "Various Artists",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?q=80&w=2000&auto=format&fit=crop",
        audio: null,
        category: "ofertas",
        featured: true,
        new: true
    },
    {
        id: 21,
        title: "Oferta Dub Pack",
        artist: "Lee Perry",
        price: 70.00,
        image: "https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?q=80&w=2000&auto=format&fit=crop",
        audio: null,
        category: "ofertas",
        featured: false,
        new: false
    },
    {
        id: 22,
        title: "Promocao Roots Combo",
        artist: "Jacob Miller",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?q=80&w=2000&auto=format&fit=crop",
        audio: null,
        category: "promocoes",
        featured: true,
        new: true
    },
    {
        id: 23,
        title: "Promocao Dubwise",
        artist: "Prince Jammy",
        price: 58.00,
        image: "https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?q=80&w=2000&auto=format&fit=crop",
        audio: null,
        category: "promocoes",
        featured: false,
        new: false
    },
    {
        id: 301,
        title: "Black Ark Vol. 2 (Original Press)",
        artist: "Lee Perry",
        price: 850.00,
        image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2000&auto=format&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        category: "raridades",
        featured: false,
        new: false
    }
];

// Estado do carrinho (persistência simples em localStorage)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    renderCart();
    alert('Produto adicionado ao carrinho!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartCount();
}

function updateQuantity(productId, change) {
    const item = cart.find(entry => entry.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    renderCart();
    updateCartCount();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(badge => {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    });
}

function renderProductGrid(containerId, products) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="card">
            <div class="image-container">
                <img src="${product.image}" alt="${product.title}" class="card-image">
            </div>
            <div class="card-content">
                <h3 class="product-title">${product.title}</h3>
                <p class="artist">${product.artist}</p>

                ${product.audio ? `
                <div class="audio-player" style="margin-bottom: 1rem;">
                    <audio controls style="width: 100%; height: 30px;">
                        <source src="${product.audio}" type="audio/mpeg">
                        Seu navegador nao suporta o elemento de audio.
                    </audio>
                </div>
                ` : ''}

                <div class="card-footer">
                    <span class="price">${formatCurrency(product.price)}</span>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');
    const totalElement = document.getElementById('cart-total');

    if (!container) return;

    if (cart.length === 0) {
        container.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        if (totalElement) totalElement.textContent = formatCurrency(0);
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    container.style.display = 'flex';
    if (cartSummary) cartSummary.style.display = 'block';

    let total = 0;

    container.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
        <div class="cart-item" style="display: flex; gap: 1rem; background: var(--card-bg); padding: 1rem; border-radius: var(--radius); border: 1px solid var(--card-border);">
            <img src="${item.image}" alt="${item.title}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 4px;">
            <div style="flex: 1;">
                <h3 style="font-size: 1rem; margin-bottom: 0.25rem;">${item.title}</h3>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 0.5rem;">${item.artist}</p>
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <span style="font-weight: 700; color: var(--primary);">${formatCurrency(item.price)}</span>
                    <div style="display: flex; align-items: center; gap: 0.5rem; background: var(--background); padding: 0.25rem; border-radius: 4px;">
                        <button onclick="updateQuantity(${item.id}, -1)" style="background: none; border: none; color: var(--foreground); cursor: pointer; padding: 0 0.5rem;">-</button>
                        <span style="font-size: 0.9rem;">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" style="background: none; border: none; color: var(--foreground); cursor: pointer; padding: 0 0.5rem;">+</button>
                    </div>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; align-self: flex-start;">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
        </div>
    `;
    }).join('');

    if (totalElement) {
        totalElement.textContent = formatCurrency(total);
    }
}

function calculateShipping() {
    const cep = document.getElementById('cep-input');
    const result = document.getElementById('shipping-result');
    const cost = document.getElementById('shipping-cost');
    const providerLabel = document.getElementById('shipping-provider-label');
    const provider = document.getElementById('shipping-provider')?.value || 'correios';

    if (!cep) return;

    const sanitizedCep = cep.value.replace(/\D/g, '');
    if (sanitizedCep.length >= 8) {
        const simulatedCost = provider === 'melhor-envio' ? 19.9 : 24.9;
        if (result && cost) {
            if (providerLabel) {
                providerLabel.textContent = provider === 'melhor-envio' ? 'Melhor Envio' : 'Correios';
            }
            cost.textContent = formatCurrency(simulatedCost);
            result.style.display = 'flex';
        }
    } else {
        alert('Por favor, digite um CEP valido.');
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Seu carrinho esta vazio!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    startMercadoPagoCheckout(total);
}

function startMercadoPagoCheckout(totalAmount) {
    if (!MERCADO_PAGO_PUBLIC_KEY || MERCADO_PAGO_PUBLIC_KEY === 'SUA_CHAVE_PUBLICA_MERCADO_PAGO') {
        alert(`Configure sua chave publica do Mercado Pago em script.js para habilitar o checkout.\nTotal: ${formatCurrency(totalAmount)}`);
        return;
    }

    // Aqui voce deve usar a SDK do Mercado Pago com o preferenceId gerado no backend
    // Exemplo (quando tiver preferenceId):
    // const mp = new MercadoPago(MERCADO_PAGO_PUBLIC_KEY, { locale: 'pt-BR' });
    // mp.checkout({ preference: { id: 'SUA_PREFERENCE_ID' } });

    alert(`Checkout Mercado Pago iniciado.\nTotal: ${formatCurrency(totalAmount)}\n(Troque a chave no topo do script e use um backend para gerar preferenceId.)`);
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // Menu mobile
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (mobileBtn && nav) {
        mobileBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => nav.classList.remove('active'));
        });
    } else if (nav && window.innerWidth <= 1024) {
        // Se a página não tiver botão mobile, mantemos o menu visível em telas pequenas
        nav.classList.add('active');
    }

    // Home grids
    renderProductGrid('novidades-grid', PRODUCTS.filter(p => p.new));
    renderProductGrid('destaques-grid', PRODUCTS.filter(p => p.featured));

    // Paginas de categoria
    renderProductGrid('vinis-grid', PRODUCTS.filter(p => p.category === 'vinis'));
    renderProductGrid('lps-grid', PRODUCTS.filter(p => p.category === 'lps'));
    renderProductGrid('compactos-grid', PRODUCTS.filter(p => p.category === 'compactos'));
    renderProductGrid('singles-grid', PRODUCTS.filter(p => p.category === 'singles'));
    renderProductGrid('raridades-grid', PRODUCTS.filter(p => p.category === 'raridades'));
    renderProductGrid('ofertas-grid', PRODUCTS.filter(p => p.category === 'ofertas'));
    renderProductGrid('promocoes-grid', PRODUCTS.filter(p => p.category === 'promocoes'));
    renderProductGrid('diversos-grid', PRODUCTS.filter(p => p.category === 'diversos'));
    renderProductGrid('acessorios-grid', PRODUCTS.filter(p => p.category === 'diversos'));

    // Carrinho
    renderCart();
});

