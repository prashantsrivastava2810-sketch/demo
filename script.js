/* ==========================================================================
   WineKart — Interactive Storefront, Animations & Cart Controller
   ========================================================================== */

(() => {
  'use strict';

  /* -------------------- 1. Product Catalog (12 Curated Reserves) -------------------- */
  const PRODUCTS = [
    {
      id: 'velvet-noir-reserve',
      name: 'Velvet Noir Reserve',
      category: 'Red Grape',
      price: 2450,
      volume: '750 ml • 0.0% ABV',
      description:
        'Late-harvest Cabernet grape infusion rested on toasted French oak staves with dark cherry and cocoa undertones.',
      image: 'images/red-velvet-noir.jpg'
    },
    {
      id: 'crimson-estate-blend',
      name: 'Crimson Estate Blend',
      category: 'Red Grape',
      price: 2150,
      volume: '750 ml • 0.0% ABV',
      description:
        'Silky cold-pressed ruby grape nectar layered with wild black plum, roasted cacao nib, and gentle clove spice.',
      image: 'images/red-crimson-estate.jpg'
    },
    {
      id: 'imperial-shiraz-infusion',
      name: 'Imperial Shiraz Infusion',
      category: 'Red Grape',
      price: 2850,
      volume: '750 ml • 0.0% ABV',
      description:
        'Full-bodied dark grape vintage macerated with blackcurrant skin, Tellicherry peppercorn, and cedar essence.',
      image: 'images/red-imperial-shiraz.jpg'
    },
    {
      id: 'ivory-estate-reserve',
      name: 'Ivory Estate Reserve',
      category: 'White Grape',
      price: 2200,
      volume: '750 ml • 0.0% ABV',
      description:
        'Crisp golden Chardonnay grape press brightened with white peach, wild elderflower, and alpine mineral clarity.',
      image: 'images/white-ivory-reserve.jpg'
    },
    {
      id: 'aurelia-muscat-nectar',
      name: 'Aurelia Muscat Nectar',
      category: 'White Grape',
      price: 2600,
      volume: '750 ml • 0.0% ABV',
      description:
        'Aromatic sun-ripened Muscat elixir perfumed with Seville orange blossom, poached pear, and night-blooming jasmine.',
      image: 'images/white-aurelia-muscat.jpg'
    },
    {
      id: 'solstice-blanc-press',
      name: 'Solstice Blanc Press',
      category: 'White Grape',
      price: 1950,
      volume: '750 ml • 0.0% ABV',
      description:
        'Vibrant green-gold grape expression balanced with crisp yuzu zest, crushed lemongrass, and bright herbal lift.',
      image: 'images/white-solstice-blanc.jpg'
    },
    {
      id: 'etoile-zero-brut',
      name: 'Étoile Zero Brut',
      category: 'Sparkling',
      price: 3200,
      volume: '750 ml • 0.0% ABV',
      description:
        'Fine micro-effervescent white grape cuvée with brioche aromatics, crisp green apple, and chalky dry finish.',
      image: 'images/sparkling-etoile-brut.jpg'
    },
    {
      id: 'lumiere-rose-fizz',
      name: 'Lumière Rosé Fizz',
      category: 'Sparkling',
      price: 2950,
      volume: '750 ml • 0.0% ABV',
      description:
        'Delicate blush Pinot grape sparkler infused with wild strawberry, rosehip petal, and ruby grapefruit zest.',
      image: 'images/sparkling-lumiere-rose.jpg'
    },
    {
      id: 'nocturne-sparkling-noir',
      name: 'Nocturne Sparkling Noir',
      category: 'Sparkling',
      price: 3400,
      volume: '750 ml • 0.0% ABV',
      description:
        'Dramatic ruby effervescent grape cuvée sparkling with crushed blackberry, hibiscus, and luminous dark acidity.',
      image: 'images/sparkling-nocturne-noir.jpg'
    },
    {
      id: 'rubis-pomegranate-reserve',
      name: 'Rubis Pomegranate Reserve',
      category: 'Fruit Collection',
      price: 1850,
      volume: '750 ml • 0.0% ABV',
      description:
        'Cold-pressed Kandahar pomegranate and black fig nectar finished with aged Modena botanicals and dry tannin.',
      image: 'images/fruit-rubis-pomegranate.jpg'
    },
    {
      id: 'sicilia-blood-orange-elixir',
      name: 'Sicilia Blood Orange Elixir',
      category: 'Fruit Collection',
      price: 1750,
      volume: '750 ml • 0.0% ABV',
      description:
        'Sun-cured Moro blood orange, bitter gentian root, and fresh rosemary crafted as a zero-proof dinner aperitif.',
      image: 'images/fruit-sicilia-orange.jpg'
    },
    {
      id: 'orchard-pear-saffron',
      name: 'Orchard Pear & Saffron',
      category: 'Fruit Collection',
      price: 2050,
      volume: '750 ml • 0.0% ABV',
      description:
        'Slow-pressed Bartlett pear cuvée steeped with Kashmiri saffron threads, green cardamom, and warm vanilla bean.',
      image: 'images/fruit-orchard-pear.jpg'
    }
  ];

  const STORAGE_KEY = 'winekart_cart_v1';

  /* -------------------- 2. State -------------------- */
  let activeCategory = 'All';
  let searchQuery = '';
  let cart = loadCart();
  let toastTimeout = null;

  /* -------------------- 3. DOM References -------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const productGrid = document.getElementById('productGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const collectionStatusText = document.getElementById('collectionStatusText');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchInput = document.getElementById('searchInput');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchResults = document.getElementById('searchResults');

  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartBody = document.getElementById('cartBody');
  const cartFooter = document.getElementById('cartFooter');
  const cartCountBadge = document.getElementById('cartCount');
  const drawerItemCount = document.getElementById('drawerItemCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartTotalEl = document.getElementById('cartTotal');
  const clearCartBtn = document.getElementById('clearCartBtn');
  const demoCheckoutBtn = document.getElementById('demoCheckoutBtn');
  const cartDemoNote = document.getElementById('cartDemoNote');

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  const heroStage = document.getElementById('heroStage');
  const heroParticlesCanvas = document.getElementById('heroParticles');
  const toastEl = document.getElementById('toast');

  /* -------------------- 4. Utilities -------------------- */
  function formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  // Clean fallback placeholder if any bottle image fails to load
  window.handleWineKartImageError = function (imgEl) {
    const parent = imgEl.parentElement;
    if (!parent || parent.querySelector('.bottle-placeholder')) return;
    const label = imgEl.dataset.label || 'WineKart Reserve';
    imgEl.style.display = 'none';

    const placeholder = document.createElement('div');
    placeholder.className = 'bottle-placeholder';
    placeholder.innerHTML = `
      <svg viewBox="0 0 64 128" width="46" height="92" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M26 8h12v18l10 14v76a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V40l10-14V8Z" />
        <path d="M26 16h12M20 56h24v34H20z" opacity="0.65" />
      </svg>
      <span>${escapeHTML(label)}</span>
    `;
    parent.appendChild(placeholder);
  };

  /* -------------------- 5. LocalStorage Cart Helpers -------------------- */
  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((item) => item && item.id && Number(item.qty) > 0)
        : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota restrictions gracefully
    }
  }

  function getTotalItemCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function addToCart(productId, triggerButton = null) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    saveCart();
    renderCart();
    pulseCartBadge();
    showToast(`${product.name} added to your cellar bag`);

    if (triggerButton) {
      const originalText = triggerButton.dataset.originalText || triggerButton.textContent;
      triggerButton.dataset.originalText = originalText;
      triggerButton.classList.add('added');
      triggerButton.textContent = 'Added ✓';
      setTimeout(() => {
        triggerButton.classList.remove('added');
        triggerButton.textContent = originalText;
      }, 1100);
    }
  }

  function updateCartQuantity(productId, delta) {
    const item = cart.find((entry) => entry.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((entry) => entry.id !== productId);
    }
    saveCart();
    renderCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter((entry) => entry.id !== productId);
    saveCart();
    renderCart();
  }

  function clearCart() {
    if (cart.length === 0) return;
    cart = [];
    saveCart();
    renderCart();
    showToast('Your cellar bag has been cleared');
  }

  function pulseCartBadge() {
    cartCountBadge.classList.remove('bump');
    void cartCountBadge.offsetWidth;
    cartCountBadge.classList.add('bump');
  }

  function renderCart() {
    const totalCount = getTotalItemCount();
    cartCountBadge.textContent = String(totalCount);
    drawerItemCount.textContent = String(totalCount);

    if (cart.length === 0) {
      cartFooter.classList.add('hidden');
      cartBody.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.2">
            <path d="M6 8h12l1.2 12H4.8L6 8Z" stroke-linejoin="round" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke-linecap="round" />
          </svg>
          <h3>Your Bag is Empty</h3>
          <p>Explore our twelve small-batch non-alcoholic grape and botanical reserves.</p>
          <a href="#collection" class="btn-gold" id="emptyCartExploreBtn">Explore Collection</a>
        </div>
      `;

      const exploreBtn = document.getElementById('emptyCartExploreBtn');
      if (exploreBtn) {
        exploreBtn.addEventListener('click', () => closeCart());
      }
      return;
    }

    cartFooter.classList.remove('hidden');

    let subtotal = 0;
    cartBody.innerHTML = cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return '';
        const lineTotal = product.price * entry.qty;
        subtotal += lineTotal;

        return `
          <div class="cart-item" data-cart-id="${product.id}">
            <img
              src="${product.image}"
              alt="${escapeHTML(product.name)}"
              class="cart-item-img"
              data-label="${escapeHTML(product.name)}"
              onerror="window.handleWineKartImageError(this)"
            />
            <div class="cart-item-details">
              <div class="cart-item-top">
                <div>
                  <h4 class="cart-item-name">${escapeHTML(product.name)}</h4>
                  <p class="cart-item-cat">${escapeHTML(product.category)} &bull; ${formatINR(product.price)}</p>
                </div>
                <button type="button" class="cart-remove-btn" data-action="remove" data-id="${product.id}">
                  Remove
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper" aria-label="Quantity controls for ${escapeHTML(product.name)}">
                  <button type="button" class="qty-btn" data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity">&minus;</button>
                  <span class="qty-value">${entry.qty}</span>
                  <button type="button" class="qty-btn" data-action="increase" data-id="${product.id}" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-line-total">${formatINR(lineTotal)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    cartSubtotalEl.textContent = formatINR(subtotal);
    cartTotalEl.textContent = formatINR(subtotal);
    cartDemoNote.textContent = 'Showcase preview only — no real payment or delivery is processed.';
  }

  /* -------------------- 6. Product Grid & Category Filtering -------------------- */
  function getFilteredProducts() {
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }

  function renderProducts(animateTransition = false) {
    const renderContent = () => {
      const items = getFilteredProducts();

      if (searchQuery.trim()) {
        resetFilterBtn.classList.remove('hidden');
        collectionStatusText.textContent = `Showing ${items.length} reserve${
          items.length === 1 ? '' : 's'
        } for "${searchQuery.trim()}"`;
      } else {
        resetFilterBtn.classList.add('hidden');
        collectionStatusText.textContent =
          activeCategory === 'All'
            ? 'Showing all 12 curated non-alcoholic reserves'
            : `Showing ${items.length} ${activeCategory} reserves`;
      }

      if (items.length === 0) {
        productGrid.innerHTML = `
          <div class="empty-collection-state">
            <h3>No matching reserves found</h3>
            <p>Try clearing your search or exploring another cellar category.</p>
          </div>
        `;
        productGrid.classList.remove('is-switching');
        return;
      }

      productGrid.innerHTML = items
        .map(
          (product, index) => `
          <article class="product-card" style="transition-delay: ${Math.min(index * 55, 330)}ms">
            <div class="product-media">
              <span class="product-category-pill">${escapeHTML(product.category)}</span>
              <img
                src="${product.image}"
                alt="${escapeHTML(product.name)} luxury non-alcoholic bottle"
                class="product-img"
                loading="lazy"
                data-label="${escapeHTML(product.name)}"
                onerror="window.handleWineKartImageError(this)"
              />
            </div>
            <div class="product-body">
              <h3 class="product-title">${escapeHTML(product.name)}</h3>
              <p class="product-desc">${escapeHTML(product.description)}</p>
              <div class="product-footer">
                <div class="product-price-wrap">
                  <span class="product-vol">${escapeHTML(product.volume)}</span>
                  <span class="product-price">${formatINR(product.price)}</span>
                </div>
                <button
                  type="button"
                  class="btn-add-cart"
                  data-add-id="${product.id}"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </article>
        `
        )
        .join('');

      productGrid.classList.remove('is-switching');

      // Reveal cards smoothly via IntersectionObserver or immediate RAF after category switch
      const cards = productGrid.querySelectorAll('.product-card');
      requestAnimationFrame(() => {
        cards.forEach((card) => {
          if (animateTransition) {
            card.classList.add('is-visible');
          } else {
            revealObserver.observe(card);
          }
        });
      });
    };

    if (animateTransition) {
      productGrid.classList.add('is-switching');
      setTimeout(renderContent, 200);
    } else {
      renderContent();
    }
  }

  function setActiveCategory(category) {
    if (activeCategory === category && !searchQuery) return;
    activeCategory = category;

    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    renderProducts(true);
  }

  /* -------------------- 7. Cart Drawer, Search & Mobile Menu Controls -------------------- */
  function openCart() {
    if (searchOverlay.classList.contains('open')) closeSearch();
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartBackdrop.setAttribute('aria-hidden', 'false');
    cartToggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartBackdrop.setAttribute('aria-hidden', 'true');
    cartToggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openSearch() {
    if (cartDrawer.classList.contains('open')) closeCart();
    searchOverlay.classList.add('open');
    searchOverlay.setAttribute('aria-hidden', 'false');
    searchToggleBtn.setAttribute('aria-expanded', 'true');
    renderSearchResults(searchInput.value);
    setTimeout(() => searchInput.focus(), 100);
  }

  function closeSearch() {
    searchOverlay.classList.remove('open');
    searchOverlay.setAttribute('aria-hidden', 'true');
    searchToggleBtn.setAttribute('aria-expanded', 'false');
  }

  function renderSearchResults(queryText) {
    const q = queryText.trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
      : PRODUCTS.slice(0, 6);

    if (matches.length === 0) {
      searchResults.innerHTML = `<p class="search-empty-msg">No reserves match "${escapeHTML(queryText)}". Try searching for Red Grape, Sparkling, or Saffron.</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (product) => `
        <div class="search-result-card">
          <img
            src="${product.image}"
            alt="${escapeHTML(product.name)}"
            class="search-result-thumb"
            data-label="${escapeHTML(product.name)}"
            onerror="window.handleWineKartImageError(this)"
          />
          <div class="search-result-info">
            <h4>${escapeHTML(product.name)}</h4>
            <p>${escapeHTML(product.category)} &bull; ${formatINR(product.price)}</p>
            <button type="button" class="search-add-link" data-search-add="${product.id}">
              + Add to Bag
            </button>
          </div>
        </div>
      `
      )
      .join('');
  }

  function toggleMobileMenu(forceClose = false) {
    const isOpen = forceClose ? false : !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', isOpen);
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  /* -------------------- 8. Scroll Reveal, Navbar & Parallax -------------------- */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  function initScrollEffects() {
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      revealObserver.observe(el);
    });

    const parallaxEls = document.querySelectorAll('[data-parallax]');
    const sections = ['hero', 'collection', 'story', 'contact'].map((id) =>
      document.getElementById(id)
    );

    const onScroll = () => {
      const scrollY = window.scrollY;
      siteHeader.classList.toggle('scrolled', scrollY > 40);

      // Active navigation link highlighting
      const checkpoint = scrollY + 180;
      let currentId = 'hero';
      sections.forEach((sec) => {
        if (sec && checkpoint >= sec.offsetTop) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const hrefId = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', hrefId === currentId);
      });

      // Subtle lightweight parallax on desktop
      if (window.innerWidth > 900 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0;
          const rect = el.getBoundingClientRect();
          const offset = (rect.top - window.innerHeight * 0.5) * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
      } else {
        parallaxEls.forEach((el) => {
          el.style.transform = '';
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* -------------------- 9. Hero Ambient Gold Particles & Cursor Parallax -------------------- */
  function initHeroParticles() {
    if (!heroParticlesCanvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = heroParticlesCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const particleCount = 34;
    const particles = [];

    const resize = () => {
      const rect = heroParticlesCanvas.parentElement.getBoundingClientRect();
      width = heroParticlesCanvas.width = rect.width;
      height = heroParticlesCanvas.height = rect.height;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < particleCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.9 + 0.6,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.35 + 0.12),
        alpha: Math.random() * 0.48 + 0.14
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(231, 203, 146, ${p.alpha})`;
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }

  function initHeroBottleCursorTilt() {
    if (!heroStage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroStage.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
      heroStage.style.transition = 'transform 0.2s ease-out';
    });

    heroStage.addEventListener('mouseleave', () => {
      heroStage.style.transition = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)';
      heroStage.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* -------------------- 10. Event Bindings -------------------- */
  function bindEvents() {
    // Category filter buttons
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveCategory(btn.dataset.category);
      });
    });

    // Footer category shortcuts
    document.querySelectorAll('[data-footer-category]').forEach((link) => {
      link.addEventListener('click', () => {
        const cat = link.dataset.footerCategory;
        setActiveCategory(cat);
      });
    });

    // Reset search filter button
    resetFilterBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      renderProducts(true);
    });

    // Product grid Add-to-Cart delegation
    productGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (!btn) return;
      addToCart(btn.dataset.addId, btn);
    });

    // Featured collection Add-to-Cart button
    document.querySelectorAll('.add-featured-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.productId, btn);
      });
    });

    // Cart Drawer open/close & actions
    cartToggleBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);
    clearCartBtn.addEventListener('click', clearCart);

    demoCheckoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      cartDemoNote.textContent =
        'Reservation preview ready! WineKart is a front-end showcase — no real payments or orders are placed.';
      showToast('Reservation preview generated (front-end demo)');
    });

    cartBody.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) return;
      const { action, id } = actionBtn.dataset;
      if (action === 'increase') updateCartQuantity(id, 1);
      if (action === 'decrease') updateCartQuantity(id, -1);
      if (action === 'remove') removeFromCart(id);
    });

    // Search overlay controls
    searchToggleBtn.addEventListener('click', openSearch);
    searchCloseBtn.addEventListener('click', closeSearch);
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });

    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderSearchResults(searchQuery);
      renderProducts(false);
    });

    searchResults.addEventListener('click', (e) => {
      const addLink = e.target.closest('[data-search-add]');
      if (!addLink) return;
      addToCart(addLink.dataset.searchAdd, addLink);
    });

    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    // Escape key closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (cartDrawer.classList.contains('open')) closeCart();
        if (searchOverlay.classList.contains('open')) closeSearch();
        if (mobileNav.classList.contains('open')) toggleMobileMenu(true);
      }
    });

    // Newsletter subscription
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterEmail.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!emailValid) {
        newsletterFeedback.classList.add('error');
        newsletterFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      newsletterFeedback.classList.remove('error');
      newsletterFeedback.textContent = `Thank you — ${email} has been noted for our seasonal cellar dispatches.`;
      newsletterEmail.value = '';
      showToast('Subscribed to WineKart Dispatches');
    });
  }

  /* -------------------- 11. Initialize App -------------------- */
  function init() {
    renderProducts(false);
    renderCart();
    bindEvents();
    initScrollEffects();
    initHeroParticles();
    initHeroBottleCursorTilt();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
