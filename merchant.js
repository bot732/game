'use strict';

const SHOP_KEY = 'lucky_loop_merchant_state_v1';
const SAVE_KEY = 'lucky_loop_save_v3';

const RELIC_DEFS = {
  raven:   { name: '黑羽鸦符', glyph: 'RAV', rarity: '精良', cost: 120, desc: '高倍率符号权重 +18%' },
  orb:     { name: '占卜水晶', glyph: 'ORB', rarity: '稀有', cost: 210, desc: '全部高倍率符号权重再翻倍' },
  dice:    { name: '命运骰子', glyph: 'DIC', rarity: '稀有', cost: 190, desc: '每轮重摇 1 次未命中的列' },
  chalice: { name: '黄金圣杯', glyph: 'CHL', rarity: '传说', cost: 340, desc: '高倍率符号权重 +40%，爆奖额外掉落' },
  clover:  { name: '四叶草',   glyph: 'CLV', rarity: '普通', cost: 32,  desc: '命中积分 +10%' },
  coinpurse:{ name:'钱袋',     glyph: 'PUR', rarity: '普通', cost: 30,  desc: '每次命中额外 +1 金币' },
  lens:    { name: '瞄准镜',   glyph: 'LNS', rarity: '稀有', cost: 55,  desc: '每轮必中列 +1' },
  fever:   { name: '发烧齿轮', glyph: 'GER', rarity: '稀有', cost: 50,  desc: '连击上限 +2' },
  vault:   { name: '金库',     glyph: 'VLT', rarity: '稀有', cost: 60,  desc: '金币获取 +30%' },
  crown:   { name: '幸运王冠', glyph: 'CRN', rarity: '传说', cost: 130, desc: '爆奖积分 +60%' },
  heart:   { name: '不灭之心', glyph: 'HRT', rarity: '传说', cost: 120, desc: '危险度失败免罚 1 次/层' }
};

const WEAPON_DEFS = {
  copper:  { name: '铜剑',   glyph: '铜', rarity: '普通', cost: 70,  desc: '火力加成 +12% · 唯一火力来源', mul: 1.12 },
  iron:    { name: '铁剑',   glyph: '铁', rarity: '精良', cost: 150, desc: '火力加成 +26%', mul: 1.26 },
  silver:  { name: '银剑',   glyph: '银', rarity: '稀有', cost: 260, desc: '火力加成 +45%', mul: 1.45 },
  gold:    { name: '金剑',   glyph: '金', rarity: '稀有', cost: 370, desc: '火力加成 +65%', mul: 1.65 },
  flame:   { name: '火剑',   glyph: '火', rarity: '史诗', cost: 520, desc: '火力加成 +90%', mul: 1.9 },
  frost:   { name: '冰剑',   glyph: '冰', rarity: '史诗', cost: 640, desc: '火力加成 +115%', mul: 2.15 },
  thunder: { name: '雷剑',   glyph: '雷', rarity: '传说', cost: 820, desc: '火力加成 +150%', mul: 2.5 },
  dragon:  { name: '龙牙剑', glyph: '龙', rarity: '神话', cost: 1100, desc: '火力加成 +200%', mul: 3 }
};

const POTION_DEFS = {
  heal:   { name: '生命药水', glyph: 'HP',  rarity: '普通', cost: 28, desc: '恢复 40 点生命值', hp: 40 },
  elixir: { name: '秘制药剂', glyph: 'ELX', rarity: '精良', cost: 65, desc: '生命上限 +20 并回满', hpMax: 20 },
  ward:   { name: '护甲碎片', glyph: 'ARM', rarity: '普通', cost: 35, desc: '护甲上限 +1（永久本局）', armor: 1 },
  plate:  { name: '重甲板',   glyph: 'PLT', rarity: '稀有', cost: 85, desc: '护甲上限 +2（永久本局）', armor: 2 }
};

const LINES_IDLE = [
  '「活着走到这儿，算你有胆。掏钱吧，我的货，配得上你的命。」',
  '「别摸，看就行。摸坏了你赔不起。」',
  '「运气这玩意儿，我这有卖。要不要来点？」',
  '「金币在你兜里是死物，在我这儿能变命。」'
];
const LINES_BUY = [
  '「爽快。识货的人，我不亏待。」',
  '「拿去吧，愿它替你挡一刀。」',
  '「这笔买卖，你赚了。下次还来。」',
  '「好东西就该跟活人走。」'
];
const LINES_POOR = [
  '「穷鬼。攒够了再来，别浪费我口水。」',
  '「没钱？那你就只剩命了，省着点用。」'
];

let shop = { gold: 0, hp: 100, hpMax: 100, armor: 0, boughtArmor: 0, relics: [], owned: [], bought: [] };

const els = {
  stall: document.getElementById('stall'),
  sayText: document.getElementById('sayText'),
  pbGold: document.getElementById('pbGold'),
  pbHp: document.getElementById('pbHp'),
  pbArmor: document.getElementById('pbArmor'),
  pbOwned: document.getElementById('pbOwned'),
  leaveBtn: document.getElementById('leaveBtn'),
  toast: document.getElementById('toast')
};

function loadState() {
  try {
    const raw = localStorage.getItem(SHOP_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      shop = Object.assign(shop, p);
    }
  } catch (e) { console.warn('merchant state load failed', e); }
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (typeof p.unlockedSwords === 'object') shop.gameSwords = p.unlockedSwords;
    }
  } catch (e) {}
  if (!Array.isArray(shop.relics)) shop.relics = [];
  if (!Array.isArray(shop.owned)) shop.owned = [];
  if (!Array.isArray(shop.bought)) shop.bought = [];
}

function saveState() {
  try { localStorage.setItem(SHOP_KEY, JSON.stringify(shop)); } catch (e) {}
}

function buildGoods() {
  const goods = [];

  const relicPick = pickRandom(Object.keys(RELIC_DEFS), 3);
  relicPick.forEach(id => {
    const d = RELIC_DEFS[id];
    goods.push({ kind: 'relic', id, ...d, icon: 'relic', iconTxt: d.glyph });
  });

  const weaponPick = pickRandom(Object.keys(WEAPON_DEFS), 2);
  weaponPick.forEach(id => {
    const d = WEAPON_DEFS[id];
    goods.push({ kind: 'weapon', id, ...d, icon: 'weapon', iconTxt: d.glyph });
  });

  const potionPick = pickRandom(Object.keys(POTION_DEFS), 2);
  potionPick.forEach(id => {
    const d = POTION_DEFS[id];
    goods.push({ kind: 'potion', id, ...d, icon: id === 'ward' || id === 'plate' ? 'armor' : 'potion', iconTxt: d.glyph });
  });

  return goods;
}

function pickRandom(arr, n) {
  const copy = arr.slice();
  const out = [];
  while (out.length < n && copy.length) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
}

let currentGoods = [];

function renderStall() {
  currentGoods = buildGoods();
  els.stall.innerHTML = '';
  currentGoods.forEach((g, idx) => {
    const card = document.createElement('div');
    const bought = shop.bought.includes(g.kind + ':' + g.id);
    const poor = shop.gold < g.cost;
    card.className = 'goods' + (bought ? ' bought' : poor ? ' poor' : '');
    card.innerHTML =
      '<div class="goods-top">' +
        '<div class="goods-icon ' + g.icon + '">' + g.iconTxt + '</div>' +
        '<div class="goods-main">' +
          '<div class="goods-name">' + g.name + '<span class="goods-rarity">' + g.rarity + '</span></div>' +
          '<div class="goods-desc">' + g.desc + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="goods-foot">' +
        '<span class="goods-price' + (poor ? ' poor' : '') + '">' + g.cost + ' 金</span>' +
        '<button class="goods-buy" ' + (bought || poor ? 'disabled' : '') + '>' +
          (bought ? '已售' : poor ? '买不起' : '买下') +
        '</button>' +
      '</div>';
    const btn = card.querySelector('.goods-buy');
    btn.addEventListener('click', (ev) => { ev.stopPropagation(); buy(g, card); });
    els.stall.appendChild(card);
  });
}

function buy(g, card) {
  const key = g.kind + ':' + g.id;
  if (shop.bought.includes(key)) return;
  if (shop.gold < g.cost) {
    say(pickOne(LINES_POOR));
    showToast('金币不足', 'bad');
    return;
  }

  shop.gold -= g.cost;
  shop.bought.push(key);
  shop.owned.push(key);

  if (g.kind === 'relic') {
    shop.relics.push(g.id);
  } else if (g.kind === 'weapon') {
    shop.gameSwords = shop.gameSwords || {};
    shop.gameSwords[g.id] = true;
    const prevMul = shop.weaponMul || 0;
    shop.weaponMul = Math.max(prevMul, g.mul || 1);
    shop.weaponName = g.name;
  } else if (g.kind === 'potion') {
    if (g.hp) shop.hp = Math.min(shop.hpMax, shop.hp + g.hp);
    if (g.hpMax) { shop.hpMax += g.hpMax; shop.hp = shop.hpMax; }
    if (g.armor) { shop.boughtArmor += g.armor; shop.armor += g.armor; }
  }

  saveState();
  syncToGame();
  renderStall();
  renderPlayerBar();
  say(pickOne(LINES_BUY));
  showToast('购得 ' + g.name, 'good');
  sfxBuy();
}

function syncToGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (shop.gameSwords) p.unlockedSwords = Object.assign({}, p.unlockedSwords || {}, shop.gameSwords);
    if (shop.weaponMul) { p.weaponMul = shop.weaponMul; p.weaponName = shop.weaponName || ''; }
    localStorage.setItem(SAVE_KEY, JSON.stringify(p));
  } catch (e) {}
}

function renderPlayerBar() {
  els.pbGold.textContent = shop.gold;
  els.pbHp.textContent = shop.hp + ' / ' + shop.hpMax;
  els.pbHp.classList.toggle('low', shop.hp / shop.hpMax <= 0.3);
  els.pbArmor.textContent = shop.armor;
  els.pbOwned.textContent = shop.owned.filter(k => !k.startsWith('potion')).length;
}

function say(text) {
  els.sayText.textContent = text;
}

function pickOne(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

let toastTimer = 0;
function showToast(msg, tone) {
  els.toast.textContent = msg;
  els.toast.className = 'toast show' + (tone ? ' ' + tone : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.className = 'toast'; }, 1600);
}

function sfxBuy() {
  try {
    if (!window._ac) window._ac = new (window.AudioContext || window.webkitAudioContext)();
    const ac = window._ac;
    const o = ac.createOscillator();
    const gn = ac.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(720, ac.currentTime);
    o.frequency.exponentialRampToValueAtTime(1180, ac.currentTime + 0.1);
    gn.gain.setValueAtTime(0.05, ac.currentTime);
    gn.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.18);
    o.connect(gn); gn.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + 0.18);
  } catch (e) {}
}

els.leaveBtn.addEventListener('click', () => {
  saveState();
  syncToGame();
  window.location.href = 'index.html';
});

loadState();
renderStall();
renderPlayerBar();
spawnCampfireParticles(document.getElementById('campfireParticles'), 34);
say(pickOne(LINES_IDLE));

setInterval(() => {
  if (Math.random() < 0.3) say(pickOne(LINES_IDLE));
}, 9000);

function spawnCampfireParticles(host, count) {
  if (!host) return;
  host.innerHTML = '';
  const kinds = ['ember', 'ember', 'ember', 'spark', 'spark', 'smoke'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i');
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    p.className = 'cf-p ' + kind;
    const size = kind === 'smoke' ? 10 + Math.random() * 14
               : kind === 'spark' ? 2 + Math.random() * 2
               : 3 + Math.random() * 4;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = (42 + Math.random() * 16) + '%';
    p.style.setProperty('--dx', (Math.random() * 70 - 35).toFixed(0) + 'px');
    p.style.setProperty('--dy', (-(60 + Math.random() * 80)).toFixed(0) + 'px');
    p.style.setProperty('--sc', (kind === 'smoke' ? 1.6 + Math.random() * 0.8 : 0.4 + Math.random() * 0.5).toFixed(2));
    p.style.setProperty('--dur', (kind === 'spark' ? 0.7 + Math.random() * 0.5 : 1.8 + Math.random() * 1.6).toFixed(2) + 's');
    p.style.setProperty('--delay', (Math.random() * 2.4).toFixed(2) + 's');
    host.appendChild(p);
  }
}
