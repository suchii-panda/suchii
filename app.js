/* Sushi Panda — menu, filters, cart and WhatsApp ordering. */
const PRODUCTS = [
  // BOXES & SHARING
  {id:'panda-mix-box',name:'Panda Mix Box',category:'boxes',price:3990,image:'box-mix-hero.webp',label:'À partager',description:'1 nouille poulet · 1 nouille bœuf · 4 crispy roll poulet · 4 crispy roll surimi · 2 gyoza bœuf · 2 gyoza poulet.'},
  {id:'just-crunchy-box',name:'Box Just The Crunchy',category:'boxes',price:4500,image:'box-crunchy-hero.webp',label:'24 pièces',description:'8 crispy roll poulet · 8 crispy roll saumon frais · 8 crispy roll surimi. Coca-Cola 1 L offert.'},
  {id:'crispy-panda-box',name:'Box Crispy Panda',category:'boxes',price:310000,priceLabel:'310,000',priceNote:'Le visuel source affiche « 310,000 DA » — prix à confirmer.',image:'box-crispy-hero.webp',label:'18 pièces',description:'4 crispy roll poulet crispy · 4 crispy roll surimi · 5 maki crispy saumon · 5 maki crispy crevettes.'},
  {id:'box-panda',name:'Box Panda',category:'boxes',price:1990,image:'box-panda-hero.webp',label:'Pour 2 personnes',description:'18 pièces : 4 crispy roll surimi · 4 crispy roll végétarien · 5 maki avocat · 5 maki thon.'},
  // NIGIRI
  {id:'nigiri-dorade',name:'Nigiri Dorade',category:'nigiri',price:490,image:'nigiri-1.webp',label:'2 pièces',description:'Dorade · riz vinaigré · wasabi.'},
  {id:'nigiri-saumon',name:'Nigiri Saumon',category:'nigiri',price:550,image:'nigiri-2.webp',label:'2 pièces',description:'Saumon · riz vinaigré · wasabi.'},
  {id:'nigiri-avocat',name:'Nigiri Avocat',category:'nigiri',price:390,image:'nigiri-3.webp',label:'2 pièces',description:'Avocat · riz vinaigré · nori.'},
  {id:'nigiri-crevette',name:'Nigiri Crevette',category:'nigiri',price:490,image:'nigiri-4.webp',label:'2 pièces',description:'Crevette · riz vinaigré · wasabi.'},
  // NEMS
  {id:'nems-vegetarien',name:'Nems Végétarien',category:'nems',price:690,image:'nems-1.webp',label:'3 pièces'},
  {id:'nems-poulet',name:'Nems Poulet',category:'nems',price:820,image:'nems-2.webp',label:'3 pièces'},
  {id:'nems-dorade',name:'Nems Dorade',category:'nems',price:920,image:'nems-3.webp',label:'3 pièces'},
  {id:'nems-crevette',name:'Nems Crevette',category:'nems',price:1090,image:'nems-4.webp',label:'3 pièces'},
  // CRISPY ROLL
  {id:'crispy-vegetarien',name:'Crispy Roll Végétarien',category:'crispy',price:990,image:'crispy-1.webp'},
  {id:'crispy-avocat',name:'Crispy Roll Avocat',category:'crispy',price:1190,image:'crispy-2.webp'},
  {id:'crispy-thon',name:'Crispy Roll Thon',category:'crispy',price:1290,image:'crispy-3.webp'},
  {id:'crispy-poulet',name:'Crispy Roll Poulet Crispy',category:'crispy',price:1390,image:'crispy-4.webp'},
  {id:'crispy-saumon',name:'Crispy Roll Saumon',category:'crispy',price:1790,image:'crispy-5.webp'},
  {id:'crispy-tempura',name:'Crispy Roll Crevette Tempura',category:'crispy',price:1790,image:'crispy-6.webp'},
  {id:'crispy-surimi',name:'Crispy Roll Surimi',category:'crispy',price:1390,image:'crispy-7.webp'},
  {id:'crispy-dorade',name:'Crispy Roll Dorade',category:'crispy',price:1690,image:'crispy-8.webp'},
  // GYOZA
  {id:'gyoza-crevette',name:'Gyoza Crevette',category:'gyoza',price:1290,image:'gyoza-1.webp'},
  {id:'gyoza-poulet',name:'Gyoza Poulet',category:'gyoza',price:890,image:'gyoza-2.webp'},
  {id:'gyoza-boeuf',name:'Gyoza Bœuf',category:'gyoza',price:890,image:'gyoza-3.webp'},
  // SIGNATURE
  {id:'volcano-roll',name:'Volcano Roll',category:'signature',price:1990,image:'signature-1.webp',label:'Signature',description:'Saumon · avocat · concombre · fromage frais · épices volcano · sauce spicy mayo.'},
  {id:'golden-roll',name:'Golden Roll',category:'signature',price:1990,image:'signature-2.webp',label:'Signature',description:'Crevette tempura · avocat · concombre · fromage frais · sauce cheese · oignons frits.'},
  {id:'dragon-roll',name:'Dragon Roll',category:'signature',price:2090,image:'signature-3.webp',label:'Signature',description:'Crevette tempura · avocat · concombre · sauce teriyaki · sésame · avocat en topping.'},
  {id:'rainbow-roll',name:'Rainbow Roll',category:'signature',price:2090,image:'signature-4.webp',label:'Signature',description:'Thon · saumon · crevette · avocat · concombre · fromage frais.'},
  // MAKI
  {id:'maki-vegetarien',name:'Maki Végétarien',category:'maki',price:790,image:'maki-1.webp',label:'8 pièces'},
  {id:'maki-avocat',name:'Maki Avocat',category:'maki',price:890,image:'maki-2.webp',label:'8 pièces'},
  {id:'maki-thon',name:'Maki Thon',category:'maki',price:1090,image:'maki-3.webp',label:'8 pièces'},
  {id:'maki-poulet',name:'Maki Poulet Crispy',category:'maki',price:1190,image:'maki-4.webp',label:'8 pièces'},
  {id:'maki-saumon',name:'Maki Saumon',category:'maki',price:1590,image:'maki-5.webp',label:'8 pièces'},
  {id:'maki-crevette',name:'Maki Crevette Tempura',category:'maki',price:1590,image:'maki-6.webp',label:'8 pièces'},
  {id:'maki-surimi',name:'Maki Surimi',category:'maki',price:1090,image:'maki-7.webp',label:'8 pièces'},
  {id:'maki-dorade',name:'Maki Dorade',category:'maki',price:1490,image:'maki-8.webp',label:'8 pièces'},
  // NOODLES
  {id:'noodles-legumes',name:'Nouille Légumes',category:'noodles',price:690,image:'noodles-1.webp'},
  {id:'noodles-poulet',name:'Nouille Poulet',category:'noodles',price:890,image:'noodles-2.webp'},
  {id:'noodles-boeuf',name:'Nouille Bœuf',category:'noodles',price:990,image:'noodles-3.webp'},
  {id:'noodles-crevette',name:'Nouille Crevette',category:'noodles',price:1290,image:'noodles-4.webp'},
  // ONIGIRI — the source poster repeats the spicy tuna entry, so it is listed once.
  {id:'onigiri-thon',name:'Onigiri Thon',category:'onigiri',price:690,image:'onigiri-1.webp',label:'3 pièces'},
  {id:'onigiri-thon-epice',name:'Onigiri Thon Épicé',category:'onigiri',price:690,image:'onigiri-2.webp',label:'3 pièces'},
  {id:'onigiri-saumon',name:'Onigiri Saumon',category:'onigiri',price:990,image:'onigiri-3.webp',label:'3 pièces'},
  // CALIFORNIA
  {id:'california-vegetarien',name:'California Végétarien',category:'california',price:890,image:'california-1.webp',label:'8 pièces'},
  {id:'california-avocat',name:'California Avocat',category:'california',price:990,image:'california-2.webp',label:'8 pièces'},
  {id:'california-thon',name:'California Thon',category:'california',price:1190,image:'california-3.webp',label:'8 pièces'},
  {id:'california-poulet',name:'California Poulet Crispy',category:'california',price:1290,image:'california-4.webp',label:'8 pièces'},
  {id:'california-saumon',name:'California Saumon',category:'california',price:1690,image:'california-5.webp',label:'8 pièces'},
  {id:'california-crevette',name:'California Crevette Tempura',category:'california',price:1690,image:'california-6.webp',label:'8 pièces'},
  {id:'california-surimi',name:'California Surimi',category:'california',price:1150,image:'california-7.webp',label:'8 pièces'},
  {id:'california-dorade',name:'California Dorade',category:'california',price:1590,image:'california-8.webp',label:'8 pièces'},
  // POKE BOWL
  {id:'poke-salmon',name:'Poke Bowl Saumon Frais',category:'poke',price:1980,image:'poke-1.webp',label:'Poke bowl'},
  {id:'poke-poulet',name:'Poke Bowl Poulet Crispy',category:'poke',price:1390,image:'poke-2.webp',label:'Poke bowl'},
  {id:'poke-crevette',name:'Poke Bowl Crevette Tempura',category:'poke',price:1890,image:'poke-3.webp',label:'Poke bowl'},
  {id:'poke-dorade',name:'Poke Bowl Dorade',category:'poke',price:1690,image:'poke-4.webp',label:'Poke bowl'},
  {id:'poke-vegetarien',name:'Poke Bowl Végétarien',category:'poke',price:1090,image:'poke-5.webp',label:'Poke bowl'},
  // SIDES
  {id:'mozza-sticks',name:'Croquettes Mozza Sticks',category:'sides',price:690,image:'side-1.webp'},
  {id:'merlan-pane',name:'Merlan Pané',category:'sides',price:790,image:'side-2.webp'},
  {id:'crevettes-tempura',name:'Crevettes Tempura',category:'sides',price:1190,image:'side-3.webp'}
];

const CATEGORIES = [
  {id:'all',label:'Tout le menu'},
  {id:'boxes',label:'Boxes'},
  {id:'nigiri',label:'Nigiri'},
  {id:'nems',label:'Nems'},
  {id:'crispy',label:'Crispy Roll'},
  {id:'gyoza',label:'Gyoza'},
  {id:'signature',label:'Signature'},
  {id:'maki',label:'Maki'},
  {id:'noodles',label:'Noodles'},
  {id:'onigiri',label:'Onigiri'},
  {id:'california',label:'California'},
  {id:'poke',label:'Poke Bowl'},
  {id:'sides',label:'Accompagnements'}
];
const CATEGORY_NAMES = Object.fromEntries(CATEGORIES.map(c => [c.id,c.label]));
const CART_STORAGE_KEY = 'sushiPandaCartV1';
const WHATSAPP_NUMBER = '213698056366'; // Main contact shown on the supplied Instagram profile screenshot.

let activeCategory = 'all';
let searchTerm = '';
let cart = loadCart();
let toastTimer;

const productGrid = document.getElementById('productGrid');
const categoryChips = document.getElementById('categoryChips');
const productSearch = document.getElementById('productSearch');
const resultCount = document.getElementById('resultCount');
const menuEmpty = document.getElementById('menuEmpty');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

function loadCart(){
  try{
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '{}');
    if(!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    const safe = {};
    for(const [id,qty] of Object.entries(saved)){
      if(PRODUCTS.some(p => p.id === id) && Number.isInteger(qty) && qty > 0 && qty <= 50) safe[id] = qty;
    }
    return safe;
  }catch(error){ return {}; }
}
function persistCart(){
  try{ localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); }
  catch(error){ console.warn('Le panier ne peut pas être sauvegardé sur cet appareil.', error); }
}
function formatPrice(value){
  return new Intl.NumberFormat('fr-FR').format(value).replace(/\u202f/g,' ');
}
function productPriceText(product){ return product.priceLabel || formatPrice(product.price); }
function getProduct(id){ return PRODUCTS.find(product => product.id === id); }
function getCartEntries(){
  return Object.entries(cart).map(([id,qty]) => ({product:getProduct(id),qty})).filter(entry => entry.product && entry.qty > 0);
}
function cartQuantity(){ return Object.values(cart).reduce((sum,qty) => sum + qty,0); }
function cartTotal(){ return getCartEntries().reduce((sum,entry) => sum + entry.product.price * entry.qty,0); }
function renderCategoryChips(){
  categoryChips.innerHTML = CATEGORIES.map(category => `
    <button class="category-chip ${activeCategory === category.id ? 'active' : ''}" data-category="${category.id}" aria-pressed="${activeCategory === category.id}">${category.label}</button>
  `).join('');
}
function renderProducts(){
  const filtered = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const haystack = `${product.name} ${product.description || ''} ${CATEGORY_NAMES[product.category] || ''}`.toLocaleLowerCase('fr');
    const matchesSearch = !searchTerm || haystack.includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  resultCount.textContent = `${filtered.length} ${filtered.length > 1 ? 'créations' : 'création'}`;
  menuEmpty.hidden = filtered.length !== 0;
  productGrid.hidden = filtered.length === 0;
  productGrid.innerHTML = filtered.map(product => {
    const badge = product.label ? `<span class="product-label ${['Signature','À partager'].includes(product.label) ? 'hot' : ''}">${product.label}</span>` : '';
    const description = product.description || 'Une création de la carte Sushi Panda.';
    const note = product.priceNote ? `<div class="price-note">${product.priceNote}</div>` : '';
    return `
      <article class="product-card ${product.priceNote ? 'featured-product' : ''}" data-product="${product.id}">
        <div class="product-media">
          <img src="assets/${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
          ${badge}
        </div>
        <div class="product-body">
          <span class="product-category">${CATEGORY_NAMES[product.category]}</span>
          <h3 class="product-name">${escapeHtml(product.name)}</h3>
          <p class="product-description">${escapeHtml(description)}</p>
          <div class="product-footer">
            <strong class="product-price">${productPriceText(product)} <small>DA</small></strong>
            <button class="product-add" data-add="${product.id}" aria-label="Ajouter ${escapeHtml(product.name)} au panier">+</button>
          </div>
          ${note}
        </div>
      </article>`;
  }).join('');
}
function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function refreshCartBadges(){
  const count = cartQuantity();
  document.getElementById('cartCount').textContent = count;
  document.getElementById('floatingCartCount').textContent = count;
}
function renderCart(){
  const entries = getCartEntries();
  const items = document.getElementById('cartItems');
  const empty = document.getElementById('cartEmpty');
  const summary = document.getElementById('cartSummary');
  empty.hidden = entries.length > 0;
  summary.hidden = entries.length === 0;
  items.innerHTML = entries.map(({product,qty}) => `
    <article class="cart-item">
      <img src="assets/${product.image}" alt="${escapeHtml(product.name)}" />
      <div>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${productPriceText(product)} DA / pièce</p>
        <div class="quantity-control">
          <button data-qty="${product.id}" data-delta="-1" aria-label="Retirer une unité de ${escapeHtml(product.name)}">−</button>
          <span>${qty}</span>
          <button data-qty="${product.id}" data-delta="1" aria-label="Ajouter une unité de ${escapeHtml(product.name)}">+</button>
          <button class="remove-item" data-remove="${product.id}">Supprimer</button>
        </div>
      </div>
      <strong class="cart-item-price">${formatPrice(product.price * qty)} DA</strong>
    </article>`).join('');
  document.getElementById('cartSubtotal').textContent = `${formatPrice(cartTotal())} DA`;
  refreshCartBadges();
  persistCart();
}
function showToast(message){
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
function addToCart(id){
  const product = getProduct(id);
  if(!product) return;
  cart[id] = Math.min(50,(cart[id] || 0) + 1);
  renderCart();
  showToast(`${product.name} ajouté au panier !`);
  const bubble = document.getElementById('pandaHelperBubble');
  bubble.textContent = 'Excellent choix ! Le Panda valide. ✦';
  bubble.classList.add('show');
  setTimeout(() => bubble.classList.remove('show'),2600);
}
function changeQuantity(id,delta){
  if(!cart[id]) return;
  const next = cart[id] + delta;
  if(next <= 0) delete cart[id];
  else cart[id] = Math.min(50,next);
  renderCart();
}
function openCart(){
  cartOverlay.hidden = false;
  requestAnimationFrame(() => cartOverlay.classList.add('visible'));
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden','false');
  document.body.classList.add('drawer-open');
  document.getElementById('closeCart').focus();
}
function closeCart(){
  cartOverlay.classList.remove('visible');
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden','true');
  document.body.classList.remove('drawer-open');
  setTimeout(() => { cartOverlay.hidden = true; },300);
}
function buildOrderMessage(formData){
  const lines = getCartEntries().map(({product,qty}) => {
    const warning = product.priceNote ? ' — prix à confirmer' : '';
    return `• ${product.name} x${qty} — ${productPriceText(product)} DA${warning}`;
  });
  const total = formatPrice(cartTotal());
  return [
    'Bonjour Sushi Panda 🐼🍣',
    '',
    'Je souhaite commander :',
    ...lines,
    '',
    `Sous-total indicatif : ${total} DA`,
    '',
    `Nom : ${formData.name}`,
    `Téléphone : ${formData.phone}`,
    `Adresse : ${formData.address}`,
    formData.note ? `Note : ${formData.note}` : '',
    '',
    'Merci de confirmer la disponibilité et les détails de livraison.'
  ].filter(Boolean).join('\n');
}

categoryChips.addEventListener('click', event => {
  const chip = event.target.closest('[data-category]');
  if(!chip) return;
  activeCategory = chip.dataset.category;
  renderCategoryChips();
  renderProducts();
});
productSearch.addEventListener('input', event => {
  searchTerm = event.target.value.trim().toLocaleLowerCase('fr');
  renderProducts();
});
document.getElementById('resetFilters').addEventListener('click', () => {
  activeCategory = 'all'; searchTerm = ''; productSearch.value = '';
  renderCategoryChips(); renderProducts();
});
productGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if(button) addToCart(button.dataset.add);
});
document.querySelectorAll('[data-add]').forEach(button => {
  if(button.closest('#productGrid')) return;
  button.addEventListener('click', () => addToCart(button.dataset.add));
});
document.getElementById('headerCart').addEventListener('click',openCart);
document.getElementById('floatingCart').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCart);
cartOverlay.addEventListener('click',closeCart);
document.getElementById('continueShopping').addEventListener('click',closeCart);
document.getElementById('cartItems').addEventListener('click',event => {
  const qtyButton = event.target.closest('[data-qty]');
  const removeButton = event.target.closest('[data-remove]');
  if(qtyButton) changeQuantity(qtyButton.dataset.qty,Number(qtyButton.dataset.delta));
  if(removeButton){ delete cart[removeButton.dataset.remove]; renderCart(); }
});
document.getElementById('checkoutForm').addEventListener('submit',event => {
  event.preventDefault();
  const form = event.currentTarget;
  if(!form.reportValidity()) return;
  const formData = {
    name:document.getElementById('customerName').value.trim(),
    phone:document.getElementById('customerPhone').value.trim(),
    address:document.getElementById('customerAddress').value.trim(),
    note:document.getElementById('customerNote').value.trim()
  };
  if(!getCartEntries().length){ showToast('Ton panier est vide.'); return; }
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage(formData))}`;
  window.open(whatsappUrl,'_blank','noopener,noreferrer');
});

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mainNav = document.getElementById('mainNav');
mobileMenuToggle.addEventListener('click',() => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuToggle.classList.toggle('open',isOpen);
  mobileMenuToggle.setAttribute('aria-expanded',String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click',() => {
  mainNav.classList.remove('open'); mobileMenuToggle.classList.remove('open'); mobileMenuToggle.setAttribute('aria-expanded','false');
}));
document.getElementById('floatingPanda').addEventListener('click',() => {
  document.getElementById('pandaHelperBubble').classList.toggle('show');
});
document.getElementById('closePandaBubble').addEventListener('click',() => {
  document.getElementById('pandaHelperBubble').classList.remove('show');
});
document.addEventListener('keydown',event => {
  if(event.key === 'Escape'){
    if(cartDrawer.classList.contains('open')) closeCart();
    mainNav.classList.remove('open'); mobileMenuToggle.classList.remove('open');
    mobileMenuToggle.setAttribute('aria-expanded','false');
  }
  if(event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){
    event.preventDefault(); document.getElementById('productSearch').focus();
  }
});

document.getElementById('currentYear').textContent = new Date().getFullYear();
renderCategoryChips();
renderProducts();
renderCart();
