// TrueDeal — Black Friday Deal Finder 2026.
// Renders the deal list, search + filters, sorting, and one detail page per
// deal on a hash route (#/deal/<id>). All data comes from data.js; nothing is
// fetched over the network.

import { DEALS, CATEGORIES, STORES, CHECKED_ON } from './data.js';

const app = document.getElementById('app');
const searchBox = document.getElementById('search');
const storePick = document.getElementById('store');
const discountPick = document.getElementById('discount');
const sortPick = document.getElementById('sort');
const realOnly = document.getElementById('real-only');
const countLine = document.getElementById('count');
const chips = document.getElementById('chips');

let activeCategory = 'All';

function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

function pctOff(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function saved(deal) {
  return deal.usual - deal.sale;
}

// The "is this really a deal" signal: the discount vs the store's own usual
// price, with a plain-English read. A big percentage alone is not proof —
// the note on each card says what the usual price actually is.
function verdict(deal) {
  const p = pctOff(deal);
  if (p >= 50) return { label: 'REAL DEAL', cls: 'v-real', text: p + '% off — deep cut' };
  if (p >= 30) return { label: 'REAL DEAL', cls: 'v-real', text: p + '% off — strong cut' };
  if (p >= 15) return { label: 'Solid deal', cls: 'v-solid', text: p + '% off — decent cut' };
  return { label: 'Small cut', cls: 'v-small', text: p + '% off — check the note' };
}

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function cardHtml(deal) {
  const v = verdict(deal);
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="store">' + esc(deal.store) + '</span>' +
    '<span class="cat">' + esc(deal.category) + '</span></div>' +
    '<h3><a href="#/deal/' + deal.id + '">' + esc(deal.name) + '</a></h3>' +
    '<div class="prices"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span></div>' +
    '<div class="save">Save ' + money(saved(deal)) + ' (' + pctOff(deal) + '% off)</div>' +
    '<div class="verdict ' + v.cls + '">' + v.label + ' · ' + v.text + '</div>' +
    '<p class="note">' + esc(deal.note) + '</p>' +
    '<div class="meta">Checked ' + deal.checked + ' · Source: ' + esc(deal.source) + '</div>' +
    '<div class="actions"><a class="shop" href="' + deal.url + '" target="_blank" rel="noopener">See it at ' + esc(deal.store) + ' →</a>' +
    '<a class="details" href="#/deal/' + deal.id + '">Details</a></div>' +
    '</article>'
  );
}

function filteredDeals() {
  const q = searchBox.value.trim().toLowerCase();
  const store = storePick.value;
  const minPct = Number(discountPick.value);
  const onlyReal = realOnly.checked;
  let list = DEALS.filter((d) => {
    if (activeCategory !== 'All' && d.category !== activeCategory) return false;
    if (store !== 'All' && d.store !== store) return false;
    if (pctOff(d) < minPct) return false;
    if (onlyReal && pctOff(d) < 30) return false;
    if (q && !(d.name + ' ' + d.brand + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const mode = sortPick.value;
  if (mode === 'discount') list = list.slice().sort((a, b) => pctOff(b) - pctOff(a));
  else if (mode === 'saving') list = list.slice().sort((a, b) => saved(b) - saved(a));
  else if (mode === 'price-asc') list = list.slice().sort((a, b) => a.sale - b.sale);
  else if (mode === 'price-desc') list = list.slice().sort((a, b) => b.sale - a.sale);
  return list;
}

function renderList() {
  const list = filteredDeals();
  const best = DEALS.slice().sort((a, b) => pctOff(b) - pctOff(a))[0];
  countLine.textContent =
    'Showing ' + list.length + ' of ' + DEALS.length + ' deals · checked ' + CHECKED_ON +
    ' · biggest cut: ' + best.name + ' at ' + pctOff(best) + '% off';
  app.innerHTML = list.length
    ? '<div class="grid">' + list.map(cardHtml).join('') + '</div>'
    : '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    app.innerHTML = '<p class="empty">That deal is not on this page. <a href="#/">Back to all deals</a>.</p>';
    countLine.textContent = '';
    return;
  }
  const v = verdict(deal);
  const same = DEALS.filter((d) => d.category === deal.category && d.id !== deal.id)
    .slice().sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 3);
  app.innerHTML =
    '<p class="back"><a href="#/">← All deals</a></p>' +
    '<article class="detail">' +
    '<div class="card-top"><span class="store">' + esc(deal.store) + '</span>' +
    '<span class="cat">' + esc(deal.category) + '</span></div>' +
    '<h2>' + esc(deal.name) + '</h2>' +
    '<div class="prices big"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span></div>' +
    '<div class="save">You save ' + money(saved(deal)) + ' — ' + pctOff(deal) + '% off the usual price</div>' +
    '<div class="verdict ' + v.cls + '">' + v.label + ' · ' + v.text + '</div>' +
    '<p class="note">' + esc(deal.note) + '</p>' +
    '<dl class="facts">' +
    '<div><dt>Store</dt><dd>' + esc(deal.store) + '</dd></div>' +
    '<div><dt>Sale price</dt><dd>' + money(deal.sale) + '</dd></div>' +
    '<div><dt>Usual price</dt><dd>' + money(deal.usual) + '</dd></div>' +
    '<div><dt>Checked</dt><dd>' + deal.checked + '</dd></div>' +
    '<div><dt>Source</dt><dd>' + esc(deal.source) + '</dd></div>' +
    '</dl>' +
    '<p class="warn">Prices change during Black Friday week — confirm the price on the store page before you buy.</p>' +
    '<div class="actions"><a class="shop" href="' + deal.url + '" target="_blank" rel="noopener">See it at ' + esc(deal.store) + ' →</a></div>' +
    '</article>' +
    (same.length
      ? '<h3 class="more">More in ' + esc(deal.category) + '</h3><div class="grid">' + same.map(cardHtml).join('') + '</div>'
      : '');
  countLine.textContent = deal.category + ' · ' + deal.store + ' · checked ' + deal.checked;
  window.scrollTo(0, 0);
}

function renderChips() {
  const all = ['All'].concat(CATEGORIES);
  chips.innerHTML = all.map((c) =>
    '<button type="button" class="chip' + (c === activeCategory ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'
  ).join('');
  chips.querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => {
      activeCategory = b.dataset.cat;
      renderChips();
      renderList();
    });
  });
}

function render() {
  const hash = location.hash;
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderList();
}

function fillStores() {
  STORES.forEach((s) => {
    const o = document.createElement('option');
    o.value = s;
    o.textContent = s;
    storePick.appendChild(o);
  });
}

fillStores();
renderChips();
searchBox.addEventListener('input', renderList);
storePick.addEventListener('change', renderList);
discountPick.addEventListener('change', renderList);
sortPick.addEventListener('change', renderList);
realOnly.addEventListener('change', renderList);
window.addEventListener('hashchange', render);
render();
