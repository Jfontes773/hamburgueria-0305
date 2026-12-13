/* ===== CONFIGURAÇÃO (edite aqui) ===== */
const CONFIG = {
  whatsapp: '5562984812048',      // DDI + DDD + número da hamburgueria
  pixKey: '',                      // chave Pix (CPF/CNPJ, e-mail, telefone +55... ou aleatória)
  pixName: '0305 HAMBURGUERIA',    // nome do recebedor (sem acento)
  pixCity: 'GOIANIA',              // cidade (sem acento)
  cardLink: '',                    // link de pagamento (Mercado Pago, InfinitePay, etc.). Vazio = maquininha na entrega
};

const STORAGE_KEY = 'cart0305';
const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s) => document.querySelector(s);

/* ===== MENU MOBILE ===== */
$('#menu-btn').addEventListener('click', () => $('#navbar').classList.toggle('active'));
document.querySelectorAll('.navbar a').forEach((a) => a.addEventListener('click', () => $('#navbar').classList.remove('active')));

const waBase = `https://wa.me/${CONFIG.whatsapp}`;
document.querySelectorAll('[data-wa]').forEach((a) => (a.href = `${waBase}?text=${encodeURIComponent('Olá! Gostaria de fazer um pedido.')}`));

/* ===== CARDÁPIO (dados) ===== */
const ADDONS = [
  { key: 'bacon', label: 'Bacon', price: 4 },
  { key: 'ovo', label: 'Ovo', price: 3 },
  { key: 'queijo', label: 'Queijo extra', price: 3 },
  { key: 'burger', label: 'Burger extra', price: 8 },
];

const CATEGORIES = [
  { id: 'burgers', tab: 'Hambúrgueres', title: 'Hambúrgueres', blurb: 'Pão brioche tostado, carne na chapa e queijo derretido. Monte com adicionais.', photo: 'images/foto1.png' },
  { id: 'combos', tab: 'Combos', title: 'Combos', blurb: 'Hambúrguer, batata frita e refrigerante lata.', photo: 'images/foto6.png' },
  { id: 'porcoes', tab: 'Porções', title: 'Porções', blurb: 'Para dividir ou para matar a fome.', photo: 'images/foto4.png' },
  { id: 'bebidas', tab: 'Bebidas', title: 'Bebidas', blurb: 'Geladas, para acompanhar.' },
];

// Preços e descrições de exemplo: ajuste para o seu cardápio real
const ITEMS = [
  { id: 'h1', name: 'Clássico 0305', desc: 'Burger 150 g, queijo prato, alface, tomate e maionese da casa.', price: 28, cat: 'burgers', addons: true, photo: 'images/foto6.png' },
  { id: 'h2', name: 'Cheddar Duplo', desc: 'Dois burgers 120 g, cheddar derretido, rúcula e cebola caramelizada.', price: 36, cat: 'burgers', addons: true, photo: 'images/foto1.png' },
  { id: 'h3', name: 'Bacon Egg', desc: 'Burger 150 g, bacon crocante, ovo, queijo, cebola roxa, tomate e maionese.', price: 34, cat: 'burgers', addons: true, photo: 'images/foto2.png' },
  { id: 'h4', name: 'Bacon Duplo', desc: 'Dois burgers 120 g, bacon, cheddar e alface.', price: 38, cat: 'burgers', addons: true, photo: 'images/foto4.png' },
  { id: 'h5', name: 'Smash Rúcula', desc: 'Dois burgers smash, cheddar e rúcula fresca no brioche.', price: 32, cat: 'burgers', addons: true, photo: 'images/foto5.png' },
  { id: 'c1', name: 'Combo Clássico', desc: 'Clássico 0305 + batata frita + refrigerante lata.', price: 42, cat: 'combos', photo: 'images/foto6.png' },
  { id: 'c2', name: 'Combo Duplo', desc: 'Cheddar Duplo + batata frita + refrigerante lata.', price: 50, cat: 'combos', photo: 'images/foto4.png' },
  { id: 'p1', name: 'Batata frita P', desc: 'Porção individual, sequinha e crocante.', price: 12, cat: 'porcoes' },
  { id: 'p2', name: 'Batata frita G', desc: 'Para dividir.', price: 20, cat: 'porcoes' },
  { id: 'b1', name: 'Coca-Cola lata', desc: '350 ml.', price: 6, cat: 'bebidas' },
  { id: 'b2', name: 'Coca-Cola Zero lata', desc: '350 ml.', price: 6, cat: 'bebidas' },
  { id: 'b3', name: 'Guaraná lata', desc: '350 ml.', price: 6, cat: 'bebidas' },
  { id: 'b4', name: 'Suco natural', desc: 'Copo de 400 ml. Pergunte os sabores do dia.', price: 8, cat: 'bebidas' },
  { id: 'b5', name: 'Água', desc: '500 ml.', price: 4, cat: 'bebidas' },
];

/* ===== CARDÁPIO (tela) ===== */
const tabsEl = $('#menu-tabs');
const panelEl = $('#menu-panel');

function itemHtml(item) {
  const addons = item.addons
    ? `<div class="addons"><strong>Adicionais</strong>${ADDONS.map((a) => `<label><input type="checkbox" class="addon" value="${a.key}" /> ${a.label} <b>+${brl(a.price)}</b></label>`).join('')}</div>`
    : '';
  return `
    <article class="item" data-id="${item.id}">
      <div class="item-top">
        ${item.photo ? `<img class="item-img" src="${item.photo}" alt="" loading="lazy" />` : ''}
        <div><h3>${esc(item.name)}</h3><p>${esc(item.desc)}</p></div>
      </div>
      ${addons}
      <div class="item-buy">
        <span class="item-price">${brl(item.price)}</span>
        <button type="button" class="btn add-cart">Adicionar</button>
      </div>
    </article>`;
}

function renderPanel(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  tabsEl.innerHTML = CATEGORIES.map((c) => `<button type="button" class="tab" role="tab" data-cat="${c.id}" aria-selected="${c.id === id}">${c.tab}</button>`).join('');
  panelEl.innerHTML = `
    <div class="panel-head">
      ${cat.photo ? `<img src="${cat.photo}" alt="" />` : ''}
      <div><h2>${cat.title}</h2><p>${cat.blurb}</p></div>
    </div>
    <div class="items">${ITEMS.filter((i) => i.cat === id).map(itemHtml).join('')}</div>`;
}

tabsEl.addEventListener('click', (e) => {
  const t = e.target.closest('.tab');
  if (t) renderPanel(t.dataset.cat);
});

function cardPrice(card) {
  const item = ITEMS.find((i) => i.id === card.dataset.id);
  const extra = [...card.querySelectorAll('.addon:checked')].reduce((s, c) => s + ADDONS.find((a) => a.key === c.value).price, 0);
  return item.price + extra;
}

panelEl.addEventListener('change', (e) => {
  if (!e.target.classList.contains('addon')) return;
  const card = e.target.closest('.item');
  card.querySelector('.item-price').textContent = brl(cardPrice(card));
});

/* ===== CARRINHO ===== */
const itemsEl = $('#cart-items');
const totalEl = $('#cart-total');
const countEl = $('#cart-count');
const clearEl = $('#clear-cart');
const checkoutEl = $('#checkout');
const nameEl = $('#cart-name');
const addressEl = $('#cart-address');
const addressWrap = $('#address-wrap');
const notesEl = $('#cart-notes');
const errorEl = $('#cart-error');
const payInfoEl = $('#pay-info');

let cart = [];
try { cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) {} };

const cartTotal = () => cart.reduce((s, i) => s + i.price * i.qty, 0);
const currentDelivery = () => document.querySelector('input[name="delivery"]:checked').value;
const currentPay = () => document.querySelector('input[name="pay"]:checked').value;

/* ===== PIX (BR Code "copia e cola" gerado no navegador) ===== */
const tlv = (id, v) => id + String(v.length).padStart(2, '0') + v;
const clean = (s, n) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]/g, '').toUpperCase().slice(0, n);

function crc16(str) {
  let crc = 0xffff;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function pixPayload(amount) {
  const base =
    tlv('00', '01') +
    tlv('26', tlv('00', 'br.gov.bcb.pix') + tlv('01', CONFIG.pixKey)) +
    tlv('52', '0000') + tlv('53', '986') + tlv('54', amount.toFixed(2)) + tlv('58', 'BR') +
    tlv('59', clean(CONFIG.pixName, 25)) + tlv('60', clean(CONFIG.pixCity, 15)) +
    tlv('62', tlv('05', '0305')) + '6304';
  return base + crc16(base);
}

function renderPayInfo() {
  const pay = currentPay();
  const total = cartTotal();
  payInfoEl.innerHTML = '';
  payInfoEl.hidden = cart.length === 0;
  if (cart.length === 0) return;

  if (pay === 'Pix') {
    if (!CONFIG.pixKey) {
      payInfoEl.innerHTML = '<p>Ao enviar o pedido, enviaremos a chave Pix pelo WhatsApp.</p>';
      return;
    }
    const code = pixPayload(total);
    payInfoEl.innerHTML = `
      <p>Pague <b>${brl(total)}</b> com Pix e envie o comprovante no WhatsApp.</p>
      <div id="pix-qr" class="pix-qr"></div>
      <textarea id="pix-code" rows="3" readonly aria-label="Pix copia e cola">${code}</textarea>
      <button type="button" class="btn btn-outline" id="pix-copy">Copiar código Pix</button>`;
    if (window.QRCode) new QRCode($('#pix-qr'), { text: code, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.M });
    $('#pix-copy').addEventListener('click', (e) => {
      const ta = $('#pix-code');
      ta.select();
      (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.resolve(document.execCommand('copy'))).then(() => (e.target.textContent = 'Código copiado'));
    });
  } else if (pay === 'Dinheiro') {
    payInfoEl.innerHTML = '<p>Informe nas observações se precisa de troco.</p>';
  } else if (CONFIG.cardLink) {
    payInfoEl.innerHTML = `<p>Pague online com ${pay.toLowerCase()} ou use a maquininha na entrega ou retirada.</p>
      <a class="btn btn-outline" href="${CONFIG.cardLink}" target="_blank" rel="noopener">Pagar com cartão online</a>`;
  } else {
    payInfoEl.innerHTML = `<p>Pagamento com ${pay.toLowerCase()} na maquininha, na entrega ou na retirada.</p>`;
  }
}

function updateWhatsappLink() {
  if (cart.length === 0) {
    checkoutEl.href = '#cart';
    checkoutEl.setAttribute('aria-disabled', 'true');
    return;
  }
  checkoutEl.removeAttribute('aria-disabled');
  const delivery = currentDelivery();
  const notes = notesEl.value.trim();
  let msg = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
  cart.forEach((i) => (msg += `• ${i.qty}x ${i.name} - ${brl(i.price * i.qty)}\n`));
  msg += `\nTotal: ${brl(cartTotal())}`;
  msg += `\n\nNome: ${nameEl.value.trim()}`;
  msg += `\nReceber por: ${delivery}`;
  if (delivery === 'Entrega') msg += `\nEndereço: ${addressEl.value.trim()}`;
  msg += `\nPagamento: ${currentPay()}`;
  if (currentPay() === 'Pix') msg += ' (enviarei o comprovante)';
  if (notes) msg += `\nObservações: ${notes}`;
  checkoutEl.href = `${waBase}?text=${encodeURIComponent(msg)}`;
}

function render() {
  itemsEl.innerHTML = cart.length === 0
    ? '<p class="cart-empty">Seu carrinho está vazio. Escolha um hambúrguer no cardápio.</p>'
    : cart.map((item, i) => `
      <div class="cart-item">
        <span class="item-name">${esc(item.name)}</span>
        <div class="qty">
          <button type="button" data-action="minus" data-index="${i}" aria-label="Diminuir quantidade">−</button>
          <span>${item.qty}</span>
          <button type="button" data-action="plus" data-index="${i}" aria-label="Aumentar quantidade">+</button>
        </div>
        <span>${brl(item.price * item.qty)}</span>
        <button type="button" class="remove" data-action="remove" data-index="${i}" aria-label="Remover item">×</button>
      </div>`).join('');
  totalEl.textContent = brl(cartTotal());
  countEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
  clearEl.style.display = cart.length ? 'inline-block' : 'none';
  renderPayInfo();
  updateWhatsappLink();
  save();
}

itemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const i = Number(btn.dataset.index);
  if (btn.dataset.action === 'plus') cart[i].qty++;
  if (btn.dataset.action === 'minus' && --cart[i].qty <= 0) cart.splice(i, 1);
  if (btn.dataset.action === 'remove') cart.splice(i, 1);
  render();
});

clearEl.addEventListener('click', () => { cart = []; render(); });

function showError(message, field) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  if (field) { field.classList.add('invalid'); field.focus(); }
}
function clearError() {
  errorEl.hidden = true;
  [nameEl, addressEl].forEach((f) => f.classList.remove('invalid'));
}

checkoutEl.addEventListener('click', (e) => {
  clearError();
  if (cart.length === 0) { e.preventDefault(); return showError('Seu carrinho está vazio. Adicione um item do cardápio.'); }
  if (!nameEl.value.trim()) { e.preventDefault(); return showError('Informe seu nome para enviar o pedido.', nameEl); }
  if (currentDelivery() === 'Entrega' && !addressEl.value.trim()) { e.preventDefault(); showError('Informe o endereço de entrega.', addressEl); }
});

[nameEl, addressEl, notesEl].forEach((f) => f.addEventListener('input', () => { clearError(); updateWhatsappLink(); }));
document.querySelectorAll('input[name="delivery"]').forEach((r) => r.addEventListener('change', () => {
  clearError();
  addressWrap.hidden = currentDelivery() !== 'Entrega';
  updateWhatsappLink();
}));
document.querySelectorAll('input[name="pay"]').forEach((r) => r.addEventListener('change', () => { renderPayInfo(); updateWhatsappLink(); }));

panelEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-cart');
  if (!btn) return;
  const card = btn.closest('.item');
  const item = ITEMS.find((i) => i.id === card.dataset.id);
  const picked = [...card.querySelectorAll('.addon:checked')].map((c) => ADDONS.find((a) => a.key === c.value));
  const name = picked.length ? `${item.name} (+ ${picked.map((a) => a.label.toLowerCase()).join(', ')})` : item.name;
  const key = item.id + '-' + picked.map((a) => a.key).sort().join('+');
  const found = cart.find((c) => c.key === key);
  if (found) found.qty++;
  else cart.push({ key, name, price: cardPrice(card), qty: 1 });
  card.querySelectorAll('.addon').forEach((c) => (c.checked = false));
  card.querySelector('.item-price').textContent = brl(item.price);
  render();
});

/* ===== INÍCIO ===== */
renderPanel('burgers');
addressWrap.hidden = false;
render();
