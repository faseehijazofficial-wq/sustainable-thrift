const products = [
  {
    id: 'sunset-knit',
    name: 'Sunset stripe knit',
    category: 'Women',
    type: 'Knitwear',
    size: 'M',
    price: 1850,
    condition: 'Very good',
    note: 'Soft, easy-fit knit with a little bit of texture.',
    measurements: 'Pit to pit 19 in · Length 23 in',
    image: 'sunset-knit',
    socialImage: 'photo-1576566588028-4147f3842f27',
    alt: 'Colorful striped knit sweater on a clothing rack',
    tag: 'ONE-OFF FIND',
  },
  {
    id: 'everyday-denim',
    name: 'Everyday blue denim',
    category: 'Men',
    type: 'Denim',
    size: '32',
    price: 2250,
    condition: 'Good',
    note: 'Classic straight-leg denim with an easy everyday wash.',
    measurements: 'Waist 32 in · Length 40 in',
    image: 'everyday-denim',
    socialImage: 'photo-1542272604-787c3835535d',
    alt: 'Classic blue denim jeans',
    tag: 'ONE-OFF FIND',
  },
  {
    id: 'little-check-shirt',
    name: 'Little check shirt',
    category: 'Kids',
    type: 'Shirt',
    size: '6–7Y',
    price: 950,
    condition: 'Very good',
    note: 'A cheerful checked layer for little weekend plans.',
    measurements: 'Chest 15 in · Length 19 in',
    image: 'category-kids',
    socialImage: 'photo-1519238263530-99bdd11df2ea',
    alt: 'Child wearing a casual outfit outdoors',
    tag: 'ONE-OFF FIND',
  },
  {
    id: 'soft-day-dress',
    name: 'Soft day dress',
    category: 'Women',
    type: 'Dress',
    size: 'S',
    price: 1950,
    condition: 'Good',
    note: 'Lightweight dress with a relaxed shape and gentle drape.',
    measurements: 'Pit to pit 18 in · Length 42 in',
    image: 'soft-day-dress',
    socialImage: 'soft-day-dress',
    alt: 'Woman wearing a modest patterned dress and headscarf',
    tag: 'ONE-OFF FIND',
  },
  {
    id: 'weekend-overshirt',
    name: 'Weekend overshirt',
    category: 'Men',
    type: 'Shirt',
    size: 'L',
    price: 1650,
    condition: 'Very good',
    note: 'A useful layer in a relaxed fit with a soft hand-feel.',
    measurements: 'Chest 22 in · Length 29 in',
    image: 'weekend-overshirt',
    socialImage: 'photo-1598033129183-c4f50c736f10',
    alt: 'Casual overshirt on a hanger',
    tag: 'ONE-OFF FIND',
  },
  {
    id: 'tiny-sun-jacket',
    name: 'Tiny sunshine jacket',
    category: 'Kids',
    type: 'Outerwear',
    size: '4–5Y',
    price: 1250,
    condition: 'Good',
    note: 'An easy layer for breezy afternoons and playground days.',
    measurements: 'Chest 14 in · Length 18 in',
    image: 'category-kids',
    socialImage: 'photo-1519238263530-99bdd11df2ea',
    alt: 'A child in a bright casual jacket',
    tag: 'ONE-OFF FIND',
  },
  {
    id: 'city-layer-blazer',
    name: 'City layer blazer',
    category: 'Women',
    type: 'Outerwear',
    size: 'M',
    price: 2450,
    condition: 'Good',
    note: 'An easy, slightly oversized layer for weekday plans.',
    measurements: 'Pit to pit 20 in · Length 28 in',
    image: 'city-layer-blazer',
    socialImage: 'photo-1591047139829-d91aecb6caea',
    alt: 'A tailored neutral jacket on a clothing rack',
    tag: 'ONE-OFF FIND',
  },
  {
    id: 'campus-crew',
    name: 'Campus crew sweatshirt',
    category: 'Men',
    type: 'Knitwear',
    size: 'M',
    price: 1450,
    condition: 'Very good',
    note: 'A soft, simple crew for relaxed days and cool evenings.',
    measurements: 'Chest 21 in · Length 27 in',
    image: 'campus-crew',
    socialImage: 'photo-1556821840-3a63f95609a7',
    alt: 'A comfortable sweatshirt in a neutral color',
    tag: 'ONE-OFF FIND',
  },
];

const currency = new Intl.NumberFormat('en-PK', {
  style: 'currency',
  currency: 'PKR',
  maximumFractionDigits: 0,
});
const cartStorageKey = 'faseeh-thrift-bag-v1';
const storeName = 'Sustainable Thrifts';
const whatsappNumber = '923354303272';

function readCart() {
  try {
    const saved = localStorage.getItem(cartStorageKey);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError('Saved bag is not a list.');
    return parsed.filter((item) => products.some((product) => product.id === item.id)
      && Number.isInteger(item.quantity) && item.quantity > 0)
      .map((item) => ({ id: item.id, quantity: Math.min(item.quantity, 1) }));
  } catch (error) {
    console.error(`Unable to read the saved ${storeName} bag.`, error);
    return [];
  }
}

let cart = readCart();

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch (error) {
    console.error(`Unable to save the ${storeName} bag in this browser.`, error);
    showToast('Your browser could not save this bag. Keep this page open while browsing.');
  }
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function money(value) {
  return currency.format(value);
}

function productImage(product, width = 480) {
  if (product.image === 'category-kids') return `assets/${product.image}.webp`;
  return `assets/${product.image}-${width}.webp`;
}

function productImageSrcset(product) {
  if (product.image === 'category-kids') return 'assets/category-kids.webp 650w';
  return `assets/${product.image}-480.webp 480w, assets/${product.image}-800.webp 800w`;
}

function productCard(product, index = 0) {
  return `
    <article class="product-card" style="--card-index:${index}">
      <a class="product-image" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${product.name}">
        <img src="${productImage(product)}" srcset="${productImageSrcset(product)}" sizes="(max-width: 720px) calc((100vw - 50px) / 2), (max-width: 980px) calc((100vw - 70px) / 3), 300px" width="800" height="950" alt="${product.alt}" loading="lazy" decoding="async">
        <span class="product-tag">${product.tag}</span>
      </a>
      <div class="product-card-meta"><span>${product.category} / ${product.type}</span><span>${product.size}</span></div>
      <div class="product-card-line"><a href="product.html?id=${encodeURIComponent(product.id)}"><h3>${product.name}</h3></a><span class="product-price">${money(product.price)}</span></div>
      <button class="quick-add" type="button" data-add-to-bag="${product.id}"><span aria-hidden="true">+</span> Add to bag</button>
    </article>`;
}

function renderHeader() {
  const header = document.querySelector('[data-site-header]');
  if (!header) return;
  const page = document.body.dataset.page;
  const links = [
    ['Shop all', 'shop.html', 'shop'],
    ['Women', 'shop.html?category=Women', 'women'],
    ['Men', 'shop.html?category=Men', 'men'],
    ['Kids', 'shop.html?category=Kids', 'kids'],
    ['Our story', 'about.html', 'about'],
    ['Contact', 'contact.html', 'contact'],
  ];
  header.innerHTML = `
    <div class="announcement"><span>FIND A GOOD ONE. GIVE IT ANOTHER GO.</span><span>PAKISTAN · PKR</span></div>
    <header class="site-header">
      <div class="header-inner wrap">
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-menu-toggle><span aria-hidden="true">☰</span><span class="visually-hidden">Open menu</span></button>
        <a class="brand" href="index.html" aria-label="Sustainable Thrifts home"><span class="brand-symbol">ST</span><span class="brand-name">sustainable <b>thrifts</b><small>PRE-LOVED · RE-LOVED</small></span></a>
        <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">
          ${links.map(([label, href, key]) => `<a href="${href}"${page === key ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <a class="header-about" href="help.html">Help</a>
          <a class="bag-link" href="bag.html" aria-label="Shopping bag, ${getCartCount()} items"><span>Bag</span><span class="bag-count" data-cart-count>${getCartCount()}</span></a>
        </div>
      </div>
    </header>`;

  const toggle = header.querySelector('[data-menu-toggle]');
  const nav = header.querySelector('.primary-nav');
  const closeMenu = (restoreFocus = false) => {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.visually-hidden').textContent = 'Open menu';
    toggle.querySelector('[aria-hidden="true"]').textContent = '☰';
    nav.classList.remove('is-open');
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.visually-hidden').textContent = open ? 'Close menu' : 'Open menu';
    toggle.querySelector('[aria-hidden="true"]').textContent = open ? '×' : '☰';
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu(true);
  });
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
}

function renderFooter() {
  const footer = document.querySelector('[data-site-footer]');
  if (!footer) return;
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="wrap footer-main">
        <div class="footer-brand-block"><a class="brand brand-light" href="index.html"><span class="brand-symbol">ST</span><span class="brand-name">sustainable <b>thrifts</b><small>PRE-LOVED · RE-LOVED</small></span></a><p>Good finds deserve another life. Find your next favourite in the Sustainable Thrifts edit.</p><a class="footer-contact-link" href="https://wa.me/${whatsappNumber}" target="_blank" rel="noopener noreferrer">WhatsApp · +92 335 4303272 ↗</a></div>
        <div class="footer-column"><h2>Shop</h2><a href="shop.html">All pieces</a><a href="shop.html?category=Women">Women</a><a href="shop.html?category=Men">Men</a><a href="shop.html?category=Kids">Kids</a></div>
        <div class="footer-column"><h2>Discover</h2><a href="about.html">Our story</a><a href="help.html">Shopping guide & FAQs</a><a href="help.html#delivery-options">Delivery & returns</a><a href="contact.html">Contact us</a></div>
        <div class="footer-note"><span class="footer-flower" aria-hidden="true">✳</span><p>One-off pieces.<br>Whole new stories.</p><a href="shop.html">Find your find ↗</a></div>
      </div>
      <div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} Sustainable Thrifts</span><span>Storefront preview · Listings, prices and policies need confirmation before launch.</span></div>
    </footer>`;
}

function showToast(message) {
  let toast = document.querySelector('[data-toast]');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.dataset.toast = '';
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function updateCartBadges() {
  document.querySelectorAll('[data-cart-count]').forEach((badge) => { badge.textContent = String(getCartCount()); });
  document.querySelectorAll('.bag-link').forEach((link) => link.setAttribute('aria-label', `Shopping bag, ${getCartCount()} items`));
}

function addToBag(id) {
  const product = products.find((item) => item.id === id);
  if (!product) {
    console.error(`Cannot add unknown ${storeName} item "${id}" to the bag.`);
    return;
  }
  if (cart.some((item) => item.id === id)) {
    showToast('This one-off is already in your bag.');
    return;
  }
  cart.push({ id, quantity: 1 });
  saveCart();
  updateCartBadges();
  showToast(`${product.name} added to your bag.`);
}

function renderShop() {
  const target = document.querySelector('[data-shop-products]');
  if (!target) return;
  const query = new URLSearchParams(location.search);
  let category = query.get('category') || 'All';
  const allowedCategories = ['All', 'Women', 'Men', 'Kids'];
  if (!allowedCategories.includes(category)) category = 'All';
  const search = document.querySelector('[data-shop-search]');
  const sort = document.querySelector('[data-shop-sort]');
  const count = document.querySelector('[data-results-count]');
  const tabs = [...document.querySelectorAll('[data-category-tabs] a')];

  function update() {
    const term = search.value.trim().toLocaleLowerCase();
    let visible = products.filter((product) => (category === 'All' || product.category === category)
      && `${product.name} ${product.type} ${product.category} ${product.size}`.toLocaleLowerCase().includes(term));
    if (sort.value === 'price-low') visible = visible.sort((a, b) => a.price - b.price);
    if (sort.value === 'price-high') visible = visible.sort((a, b) => b.price - a.price);
    if (sort.value === 'newest') visible = [...visible].reverse();
    tabs.forEach((tab) => tab.setAttribute('aria-current', String(tab.dataset.category === category)));
    count.textContent = `${visible.length} ${visible.length === 1 ? 'piece' : 'pieces'} to explore`;
    target.innerHTML = visible.length
      ? visible.map(productCard).join('')
      : '<div class="empty-results"><span aria-hidden="true">✳</span><h2>No finds this time.</h2><p>Try another search or take a look at all pieces.</p><a class="button button-dark" href="shop.html">See all pieces</a></div>';
  }
  search.addEventListener('input', update);
  sort.addEventListener('change', update);
  update();
}

function renderProduct() {
  const target = document.querySelector('[data-product-detail]');
  if (!target) return;
  const id = new URLSearchParams(location.search).get('id');
  const product = products.find((item) => item.id === id);
  if (!product) {
    target.innerHTML = '<div class="not-found"><p class="eyebrow">That find has wandered off</p><h1>Piece not found.</h1><p>It may have sold or the link may be incorrect.</p><a class="button button-dark" href="shop.html">Browse all pieces</a></div>';
    return;
  }
  document.title = `${product.name} — ${storeName}`;
  const productDescription = `${product.name}: ${product.note} Size ${product.size}, ${product.condition} condition. Sample listing only; not available to order.`;
  const productShareImage = product.socialImage.startsWith('http')
    ? product.socialImage
    : new URL(`assets/${product.image}-800.webp`, window.location.href).href;
  document.querySelector('meta[name="description"]').content = productDescription;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = productDescription;
  document.querySelector('meta[name="twitter:title"]').content = document.title;
  document.querySelector('meta[name="twitter:description"]').content = productDescription;
  document.querySelector('meta[property="og:image"]').content = productShareImage;
  document.querySelector('meta[name="twitter:image"]').content = productShareImage;
  target.innerHTML = `
    <div class="breadcrumbs"><a href="index.html">Home</a><span>/</span><a href="shop.html?category=${encodeURIComponent(product.category)}">${product.category}</a><span>/</span><span>${product.name}</span></div>
    <div class="product-detail">
      <div class="detail-image"><img src="${productImage(product, 800)}" srcset="${productImageSrcset(product)}" sizes="(max-width: 720px) calc(100vw - 36px), (max-width: 1240px) 53vw, 650px" width="800" height="950" alt="${product.alt}" fetchpriority="high" decoding="async"><span class="product-tag">${product.tag}</span><span class="detail-photo-note">Sample listing photo</span></div>
      <section class="detail-copy">
        <p class="eyebrow">${product.category} / ${product.type} / SAMPLE PIECE</p>
        <h1>${product.name}</h1>
        <p class="detail-price">${money(product.price)} <span>PKR</span></p>
        <p class="detail-description">${product.note}</p>
        <div class="detail-rule"></div>
        <dl class="detail-facts"><div><dt>Size on label</dt><dd>${product.size}</dd></div><div><dt>Condition</dt><dd>${product.condition}</dd></div><div><dt>Measurements</dt><dd>${product.measurements}</dd></div></dl>
        <div class="condition-note"><span aria-hidden="true">✳</span><p><strong>Please note</strong><br>Sample product details for preview only. Replace with verified photos, condition notes and measurements before publishing or taking orders.</p></div>
        <button class="button button-dark add-detail" type="button" data-add-to-bag="${product.id}">Add to bag <span aria-hidden="true">↗</span></button>
        <p class="detail-stock">One piece in this sample listing. Adding it to your bag does not reserve or purchase it.</p>
        <a class="detail-help" href="help.html">Read our shopping guide <span aria-hidden="true">→</span></a>
      </section>
    </div>
    <section class="related-products"><div class="section-heading"><div><p class="eyebrow">Keep looking</p><h2>More good finds.</h2></div><a class="text-link" href="shop.html">Shop all ↗</a></div><div class="product-grid">${products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 3).map(productCard).join('')}</div></section>`;
}

function renderBag() {
  const target = document.querySelector('[data-bag-content]');
  if (!target) return;
  const items = cart.map((entry) => ({ ...entry, product: products.find((product) => product.id === entry.id) })).filter((entry) => entry.product);
  if (!items.length) {
    target.innerHTML = '<section class="empty-bag"><span class="empty-bag-mark" aria-hidden="true">ST</span><p class="eyebrow">Room for a good find</p><h2>Your bag is taking<br><em>a little breather.</em></h2><p>Have a look around. The next one-off might be your kind of thing.</p><a class="button button-dark" href="shop.html">Find your find <span aria-hidden="true">↗</span></a></section>';
    return;
  }
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  target.innerHTML = `
    <div class="bag-layout">
      <section class="bag-items" aria-label="Items in your bag">
        ${items.map(({ product, quantity }) => `
          <article class="bag-item">
            <a class="bag-item-image" href="product.html?id=${encodeURIComponent(product.id)}"><img src="${productImage(product)}" srcset="${productImageSrcset(product)}" sizes="125px" width="800" height="950" alt="${product.alt}" loading="lazy" decoding="async"></a>
            <div class="bag-item-info"><p class="eyebrow">${product.category} / ${product.type}</p><h2><a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h2><p>Size ${product.size} · ${product.condition}</p><button class="remove-item" type="button" data-remove-item="${product.id}">Remove</button></div>
            <div class="bag-item-price"><strong>${money(product.price)}</strong><span>Qty ${quantity}</span></div>
          </article>`).join('')}
      </section>
      <aside class="bag-summary"><p class="eyebrow">The numbers</p><h2>Bag summary</h2><div class="summary-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-row"><span>Delivery</span><span>Confirmed before launch</span></div><div class="summary-row summary-total"><span>Sample total</span><strong>${money(subtotal)}</strong></div><p class="summary-note">Sample prices only. Delivery, payment and order submission are not connected in this preview.</p><p class="checkout-notice" role="status"><strong>Checkout is not available yet.</strong> This preview does not accept or reserve orders.</p><a class="summary-continue" href="shop.html">← Keep browsing</a></aside>
    </div>`;
}

function addStructuredData(data) {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.append(script);
}

function installSeoMetadata() {
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
  if (!canonicalLink || !isHttp) return;

  const canonicalUrl = new URL(canonicalLink.getAttribute('href'), location.href);
  const siteUrl = new URL('./', canonicalUrl).href;
  canonicalLink.href = canonicalUrl.href;
  const ogUrl = document.createElement('meta');
  ogUrl.setAttribute('property', 'og:url');
  ogUrl.content = canonicalUrl.href;
  document.head.append(ogUrl);

  const page = document.body.dataset.page;
  const breadcrumbNames = {
    shop: 'Shop',
    about: 'Our Story',
    help: 'Shopping Guide & FAQs',
    contact: 'Contact',
  };
  if (breadcrumbNames[page]) {
    addStructuredData({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: breadcrumbNames[page], item: canonicalUrl.href },
      ],
    });
  }
}

function initializePage() {
  renderHeader();
  renderFooter();
  installSeoMetadata();
  renderShop();
  renderProduct();
  renderBag();
  document.querySelectorAll('[data-whatsapp-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.elements.namedItem('name');
      const topic = form.elements.namedItem('topic');
      const messageField = form.elements.namedItem('message');
      const trimmedName = name.value.trim();
      const trimmedMessage = messageField.value.trim();
      name.setCustomValidity(trimmedName.length < 2 ? 'Please enter at least 2 non-space characters.' : '');
      messageField.setCustomValidity(trimmedMessage.length < 5 ? 'Please enter at least 5 non-space characters.' : '');
      if (!form.reportValidity()) return;

      const message = [
        'Assalam-o-alaikum Sustainable Thrifts,',
        `My name is ${trimmedName}.`,
        `Topic: ${topic.value}.`,
        `Message: ${trimmedMessage}`,
      ].join('\n');
      location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    });
    form.addEventListener('input', (event) => {
      if (event.target.name === 'name' || event.target.name === 'message') event.target.setCustomValidity('');
    });
  });
  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add-to-bag]');
    if (addButton) addToBag(addButton.dataset.addToBag);
    const removeButton = event.target.closest('[data-remove-item]');
    if (removeButton) {
      cart = cart.filter((item) => item.id !== removeButton.dataset.removeItem);
      saveCart();
      updateCartBadges();
      renderBag();
      showToast('Piece removed from your bag.');
    }
  });
}

document.addEventListener('DOMContentLoaded', initializePage);
