'use strict';

const RARITY = {
  common:    { key: 'common',    name: '普通', weight: 1000, c1: '#9aa3ad', c2: '#5d666f' },
  uncommon:  { key: 'uncommon',  name: '精良', weight: 520,  c1: '#6fd66f', c2: '#2c7a34' },
  rare:      { key: 'rare',      name: '稀有', weight: 240,  c1: '#5aa8ff', c2: '#1f4f9e' },
  epic:      { key: 'epic',      name: '史诗', weight: 96,   c1: '#b782ff', c2: '#5c2a9e' },
  legend:    { key: 'legend',    name: '传说', weight: 30,   c1: '#ffb03a', c2: '#9c5a00' },
  mythic:    { key: 'mythic',    name: '神话', weight: 8,    c1: '#ff5470', c2: '#8c0f2a' },
  divine:    { key: 'divine',    name: '神铸', weight: 2,    c1: '#ffe95c', c2: '#a87c00' }
};

const SWORDS = [
  { id: 'wood',    name: '木剑',   glyph: '木', bonus: 2,  cls: 'sw-wood',    tier: 0,  rarity: 'common',   shape: 'short', tint: '#9a6b3a', blade: '#b98a4c', guard: '#7a5228', gem: '#c9a86a' },
  { id: 'stone',   name: '石剑',   glyph: '石', bonus: 4,  cls: 'sw-stone',   tier: 1,  rarity: 'common',   shape: 'short', tint: '#8b8b8b', blade: '#a8a8a8', guard: '#6c6c6c', gem: '#b9b9b9' },
  { id: 'copper',  name: '铜剑',   glyph: '铜', bonus: 7,  cls: 'sw-copper',  tier: 2,  rarity: 'uncommon', shape: 'basic', tint: '#c07a3a', blade: '#d9975b', guard: '#8f5a26', gem: '#e8b877' },
  { id: 'iron',    name: '铁剑',   glyph: '铁', bonus: 11, cls: 'sw-iron',    tier: 3,  rarity: 'uncommon', shape: 'basic', tint: '#9aa6b6', blade: '#c3cedd', guard: '#6f7c8d', gem: '#dde6f2' },
  { id: 'silver',  name: '银剑',   glyph: '银', bonus: 16, cls: 'sw-silver',  tier: 4,  rarity: 'rare',     shape: 'basic', tint: '#cdd6e4', blade: '#eef3fa', guard: '#98a4b4', gem: '#ffffff' },
  { id: 'gold',    name: '金剑',   glyph: '金', bonus: 22, cls: 'sw-gold',    tier: 5,  rarity: 'rare',     shape: 'long',  tint: '#e8b23a', blade: '#ffd964', guard: '#b47f18', gem: '#fff2a8' },
  { id: 'flame',   name: '火剑',   glyph: '火', bonus: 30, cls: 'sw-flame',   tier: 6,  rarity: 'epic',     shape: 'long',  tint: '#ff6a2b', blade: '#ff9448', guard: '#a83c14', gem: '#ffe08a' },
  { id: 'frost',   name: '冰剑',   glyph: '冰', bonus: 38, cls: 'sw-frost',   tier: 7,  rarity: 'epic',     shape: 'long',  tint: '#67d6ff', blade: '#a8ecff', guard: '#2f7fa8', gem: '#e8fbff' },
  { id: 'thunder', name: '雷剑',   glyph: '雷', bonus: 48, cls: 'sw-thunder', tier: 8,  rarity: 'legend',   shape: 'great', tint: '#9d7bff', blade: '#c7b2ff', guard: '#5a3fa8', gem: '#efe7ff' },
  { id: 'void',    name: '虚空剑', glyph: '虚', bonus: 60, cls: 'sw-void',    tier: 9,  rarity: 'legend',   shape: 'great', tint: '#6a3fb8', blade: '#9a6adf', guard: '#3a1f6b', gem: '#d8b8ff' },
  { id: 'dragon',  name: '龙牙剑', glyph: '龙', bonus: 76, cls: 'sw-dragon',  tier: 10, rarity: 'mythic',   shape: 'great', tint: '#ff3a5c', blade: '#ff7a92', guard: '#a81430', gem: '#ffd0d8' },
  { id: 'divine',  name: '神铸剑', glyph: '神', bonus: 96, cls: 'sw-divine',  tier: 11, rarity: 'divine',   shape: 'divine', tint: '#ffe95c', blade: '#fffbe0', guard: '#c9a428', gem: '#ffffff' }
];


const RARITY_ORDER = ['common','uncommon','rare','epic','legend','mythic','divine'];

const SLOT_SYMBOLS = [
  { id: 'coin',   name: '铜币',   glyph: '¢',  pay: 1,   weight: 1180, c1: '#c98a4b', c2: '#7a4a1e', tier: 0 },
  { id: 'silver', name: '银币',   glyph: 'S',  pay: 2,   weight: 700,  c1: '#cdd6e4', c2: '#7a8494', tier: 1 },
  { id: 'gold',   name: '金币',   glyph: '$',  pay: 4,   weight: 390,  c1: '#ffd964', c2: '#a87c00', tier: 2 },
  { id: 'bag',    name: '钱袋',   glyph: 'BAG', pay: 7,  weight: 170,  c1: '#b98a4c', c2: '#6b4a1e', tier: 3 },
  { id: 'gem',    name: '宝石',   glyph: 'GEM', pay: 12, weight: 68,   c1: '#5fe0ff', c2: '#1f7f9e', tier: 4 },
  { id: 'crown',  name: '王冠',   glyph: 'CRN', pay: 22, weight: 22,   c1: '#ffb03a', c2: '#9c5a00', tier: 5 },
  { id: 'seven',  name: '幸运7',  glyph: '7',  pay: 45, weight: 6,    c1: '#ff5470', c2: '#8c0f2a', tier: 6 },
  { id: 'diamond',name: '钻石',   glyph: 'DIA', pay: 90, weight: 2,    c1: '#fffbe0', c2: '#a87c00', tier: 7 }
];

function slotSymbolById(id) { return SLOT_SYMBOLS.find(s => s.id === id) || SLOT_SYMBOLS[0]; }

function rarityOf(sword) { return RARITY[sword.rarity] || RARITY.common; }
function rarityRank(sword) { return Math.max(0, RARITY_ORDER.indexOf(rarityOf(sword).key)); }

function luckBonus() {
  let sum = 0;
  (state.relics || []).forEach(r => { if (r.luck) sum += r.luck; });
  return sum;
}

function symbolWeight(sym) {
  const base = sym.weight;
  const luck = luckBonus() + upgradeLuck();
  if (luck <= 0) return base;
  const boost = sym.tier >= 5 ? 1 + luck * 2.2 : sym.tier >= 4 ? 1 + luck * 1.2 : 1;
  return base * boost;
}

function rollSymbolIndex() {
  let total = 0;
  SLOT_SYMBOLS.forEach(s => { total += symbolWeight(s); });
  let r = Math.random() * total;
  for (let i = 0; i < SLOT_SYMBOLS.length; i++) {
    r -= symbolWeight(SLOT_SYMBOLS[i]);
    if (r <= 0) return i;
  }
  return 0;
}

const SYMBOLS = SLOT_SYMBOLS;

function swordById(id) { return SWORDS.find(s => s.id === id) || SWORDS[0]; }

const REEL_COUNT = 5;
const CELL_HEIGHT = 150;
const REPEAT = 14;
const VISIBLE_CELLS = 7;
const BASE_INDEX = REPEAT * 0.5 * SYMBOLS.length;
const MAX_FLOOR = 9999;
const AUTO_SPIN_LIMIT = 10;
const HEAT_STEP = 0.25;
const HEAT_MAX = 3;
const SAVE_KEY = 'lucky_loop_save_v3';

const BRANCHES = {
  aim: { name: '精准系', tint: 'aim', desc: '把运气变成概率：更多必中列、更快的连击积累。' },
  wealth: { name: '财富系', tint: 'wealth', desc: '让每一枚金币都生息：金币获取、商店折扣、赌注倍率。' },
  luck: { name: '幸运系', tint: 'luck', desc: '冲向爆发：爆奖倍率、遗物掉落、危险度上限提升。' }
};

const SKILL_TREE = [
  { id: 'aim1', branch: 'aim', tier: 1, name: '稳准瞄准', max: 3, cost: 1, dir: '每轮必中箭位列 +1', effect: 'steady' },
  { id: 'aim2', branch: 'aim', tier: 2, req: 'aim1', name: '猎手直觉', max: 3, cost: 2, dir: '每列 25% 概率重抽更优结果', effect: 'instinct' },
  { id: 'aim3', branch: 'aim', tier: 3, req: 'aim2', name: '鹰眼', max: 2, cost: 3, dir: '每层箭位 +2', effect: 'arrows' },
  { id: 'aim4', branch: 'aim', tier: 4, req: 'aim3', name: '贯穿弹道', max: 2, cost: 4, dir: '命中积分额外 +40%', effect: 'dmg' },
  { id: 'aim5', branch: 'aim', tier: 5, req: 'aim4', name: '连击引擎', max: 3, cost: 5, dir: '连击上限 +3', effect: 'comboCap' },
  { id: 'aim6', branch: 'aim', tier: 6, req: 'aim5', name: '必中之眼', max: 1, cost: 8, dir: '每轮必中箭位列 +2（终极）', effect: 'steady2' },
  { id: 'aim7', branch: 'aim', tier: 7, req: 'aim6', name: '命运裁决', max: 1, cost: 12, dir: '每层通关可重抽构筑 +2 次', effect: 'reroll' },

  { id: 'rich1', branch: 'wealth', tier: 1, name: '拾金者', max: 3, cost: 1, dir: '金币获取 +20%', effect: 'goldMul' },
  { id: 'rich2', branch: 'wealth', tier: 2, req: 'rich1', name: '商人慧眼', max: 3, cost: 2, dir: '商店商品价格 −15%', effect: 'discount' },
  { id: 'rich3', branch: 'wealth', tier: 3, req: 'rich2', name: '开局资本', max: 3, cost: 3, dir: '开局金币 +30', effect: 'startGold' },
  { id: 'rich4', branch: 'wealth', tier: 4, req: 'rich3', name: '复利合约', max: 2, cost: 4, dir: '每层通关额外 +40% 金币', effect: 'clearGold' },
  { id: 'rich5', branch: 'wealth', tier: 5, req: 'rich4', name: '风险对冲', max: 2, cost: 5, dir: '危险度失败损失金币减半', effect: 'hedge' },
  { id: 'rich6', branch: 'wealth', tier: 6, req: 'rich5', name: '黄金账户', max: 1, cost: 8, dir: '金币获取 +100%（终极）', effect: 'goldMul2' },
  { id: 'rich7', branch: 'wealth', tier: 7, req: 'rich6', name: '人民银行', max: 1, cost: 12, dir: '开局自带 25% 目标积分', effect: 'headstart' },

  { id: 'luck1', branch: 'luck', tier: 1, name: '幸运余烬', max: 3, cost: 1, dir: '三列以上命中金币 +1', effect: 'luckGold' },
  { id: 'luck2', branch: 'luck', tier: 2, req: 'luck1', name: '爆奖火花', max: 3, cost: 2, dir: '爆奖（全中）积分 +30%', effect: 'jackpot' },
  { id: 'luck3', branch: 'luck', tier: 3, req: 'luck2', name: '遗物嗅觉', max: 2, cost: 3, dir: '每层通关随机获得遗物概率 +25%', effect: 'relicChance' },
  { id: 'luck4', branch: 'luck', tier: 4, req: 'luck3', name: '过热核心', max: 2, cost: 4, dir: '危险度上限 +0.5', effect: 'heatCap' },
  { id: 'luck5', branch: 'luck', tier: 5, req: 'luck4', name: '命运之风', max: 2, cost: 5, dir: '未命中仍有 20% 概率得小额积分', effect: 'fee' },
  { id: 'luck6', branch: 'luck', tier: 6, req: 'luck5', name: '金色浪潮', max: 1, cost: 8, dir: '钻石与幸运7 积分 +100%（终极）', effect: 'bonusSym' },
  { id: 'luck7', branch: 'luck', tier: 7, req: 'luck6', name: '轮回眷顾', max: 1, cost: 12, dir: '天赋点获取 +50%', effect: 'tpMul' }
];

const DRAFTS = [
  { id: 'lucky', name: '幸运之箭', type: 'common', glyph: 'AR', desc: '命中箭位额外 +2 积分', stack: 5 },
  { id: 'surekill', name: '一击必杀', type: 'common', glyph: 'KO', desc: '爆奖（全中）时积分 +100%', stack: 3 },
  { id: 'bonus', name: '丰厚馈赠', type: 'common', glyph: 'GIFT', desc: '钻石与幸运7 积分 +50%', stack: 4 },
  { id: 'needle', name: '灵巧指法', type: 'common', glyph: 'DEX', desc: '未命中时连击只衰减一半', stack: 2 },
  { id: 'squirrel', name: '囤积松鼠', type: 'common', glyph: 'STASH', desc: '每层箭位 +1', stack: 3 },
  { id: 'instinct', name: '猎手本能', type: 'rare', glyph: 'INS', desc: '每列 35% 概率重抽取更优结果', stack: 2 },
  { id: 'steady', name: '稳定瞄准', type: 'rare', glyph: 'AIM', desc: '每轮必有 1 列命中箭位', stack: 2 },
  { id: 'fee', name: '过路费', type: 'rare', glyph: 'TOLL', desc: '未命中仍有 30% 概率获得小额积分', stack: 2 },
  { id: 'greed', name: '贪婪之心', type: 'rare', glyph: 'GREED', desc: '命中时金币 +1（可叠加）', stack: 3 },
  { id: 'frost', name: '冰霜', type: 'legendary', glyph: 'ICE', desc: '命中积分翻倍（可叠加）', stack: 2 },
  { id: 'recombine', name: '组合大师', type: 'legendary', glyph: 'CHAIN', desc: '连击倍率从 +25% 提升为 +50%', stack: 2 },
  { id: 'jackpot', name: '爆奖核心', type: 'legendary', glyph: 'JPOT', desc: '爆奖额外奖励金币 +5', stack: 2 }
];

const RELICS = [
  { id: 'clover', name: '四叶草', glyph: 'CLV', desc: '命中积分 +10%', rarity: 'common' },
  { id: 'coinpurse', name: '钱袋', glyph: 'PURSE', desc: '每次命中额外 +1 金币', rarity: 'common' },
  { id: 'lens', name: '瞄准镜', glyph: 'LENS', desc: '每轮必中列 +1', rarity: 'rare' },
  { id: 'fever', name: '发烧齿轮', glyph: 'GEAR', desc: '连击上限 +2', rarity: 'rare' },
  { id: 'vault', name: '金库', glyph: 'VAULT', desc: '金币获取 +30%', rarity: 'rare' },
  { id: 'crown', name: '幸运王冠', glyph: 'CROWN', desc: '爆奖积分 +60%', rarity: 'legendary' },
  { id: 'heart', name: '不灭之心', glyph: 'HEART', desc: '危险度失败免罚 1 次/层', rarity: 'legendary' },

  { id: 'focus', name: '战术目镜', glyph: 'FOCUS', desc: '流派·连击：连击积累翻倍', rarity: 'rare' },
  { id: 'bloodedge', name: '嗜血刃', glyph: 'BLOOD', desc: '流派·连击：每 10 连击额外 +8% 伤害', rarity: 'legendary' },
  { id: 'warhammer', name: '攻城锤', glyph: 'HAMMER', desc: '流派·暴击：25% 概率造成 2.2 倍伤害', rarity: 'rare' },
  { id: 'thorns', name: '荆棘甲', glyph: 'THORN', desc: '流派·生存：受击时反弹 30% 给敌人', rarity: 'rare' },
  { id: 'aegis', name: '埃癸斯盾', glyph: 'AEGIS', desc: '流派·生存：减伤额外 +18%（可超上限）', rarity: 'legendary' },
  { id: 'mint', name: '铸币模具', glyph: 'MINT', desc: '流派·金币：金币获取 +45%，但伤害 −10%', rarity: 'rare' },

  { id: 'raven', name: '黑羽鸦符', glyph: 'RAVEN', desc: '稀有武器出现率 +18%', rarity: 'uncommon', luck: 0.18 },
  { id: 'orb', name: '占卜水晶', glyph: 'ORB', desc: '全部高稀有度武器权重翻倍', rarity: 'rare', luck: 0.35 },
  { id: 'dice', name: '命运骰子', glyph: 'DICE', desc: '每轮重摇 1 次未命中的列', rarity: 'rare', luck: 0.12, reroll: 1 },
  { id: 'chalice', name: '黄金圣杯', glyph: 'CHALICE', desc: '稀有武器出现率 +40%，爆奖时额外掉落', rarity: 'legendary', luck: 0.4 }
];

const SCHOOLS = {
  focus:    { key: 'combo',  name: '连击流' },
  bloodedge:{ key: 'combo',  name: '连击流' },
  warhammer:{ key: 'crit',   name: '暴击流' },
  thorns:   { key: 'survive',name: '生存流' },
  aegis:    { key: 'survive',name: '生存流' },
  mint:     { key: 'gold',   name: '金币流' }
};

const EVENTS = [
  {
    id: 'treasure', title: '宝箱房间', desc: '地上散落着金币与机会，你决定……',
    options: [
      { label: '撬开宝箱', effect: 'gold+', amount: 18, sub: '获得 18 金币' },
      { label: '先翻找暗格', effect: 'relic-chance', sub: '40% 概率获得一件遗物' },
      { label: '绕道而行', effect: 'chips+', amount: 0.1, sub: '获得目标 10% 积分' }
    ]
  },
  {
    id: 'greed', title: '贪婪之路', desc: '牌桌上摆着加倍的赌注，风险与回报并肩而立。',
    options: [
      { label: '加注危险度', effect: 'heat+', sub: '危险度 +0.5（收益上升）' },
      { label: '稳健收手', effect: 'gold+', amount: 12, sub: '获得 12 金币' },
      { label: '梭哈一把', effect: 'gamble', sub: '50% 额外 25 金币，50% 损失 10 金币' }
    ]
  },
  {
    id: 'fate', title: '命运拷问', desc: '一个声音问你：要稳妥，还是要奇迹？',
    options: [
      { label: '求稳', effect: 'chips+', amount: 0.15, sub: '获得目标 15% 积分' },
      { label: '求奇', effect: 'relic-chance', sub: '55% 概率获得遗物' },
      { label: '求财', effect: 'gold+', amount: 22, sub: '获得 22 金币' }
    ]
  },
  {
    id: 'merchant', title: '商人的吆喝', desc: '一个神秘的摊主向你招手。',
    options: [
      { label: '逛逛摊位', effect: 'shop', sub: '进入流浪商人商店' },
      { label: '买一瓶幸运药水', effect: 'gold-', amount: 20, sub: '花费 20 金币，获得 25% 目标积分' },
      { label: '婉拒离开', effect: 'tp+', amount: 1, sub: '获得 1 天赋点' }
    ]
  },
  {
    id: 'storm', title: '金雨突袭', desc: '天空中飘下金色的雨滴……',
    options: [
      { label: '原地收集', effect: 'gold+', amount: 15, sub: '获得 15 金币' },
      { label: '冒雨冲刺', effect: 'heat&gold', sub: '金币 +10，危险度 +0.5' },
      { label: '躲进屋檐', effect: 'heal', sub: '本层失败免罚 1 次' }
    ]
  }
];

const SHOP_POOL = [
  { id: 'chipbooster', name: '积分增幅', glyph: 'CHIP', cost: 35, desc: '本层立即获得目标 20% 积分', type: 'instant' },
  { id: 'goldmine', name: '小金矿', glyph: 'MINE', cost: 28, desc: '永久收入遗物：命中 +1 金币', type: 'relic', relic: 'coinpurse' },
  { id: 'lens2', name: '精密瞄准镜', glyph: 'LENS', cost: 45, desc: '永久遗物：必中列 +1', type: 'relic', relic: 'lens' },
  { id: 'cloverbuy', name: '四叶草', glyph: 'CLV', cost: 32, desc: '永久遗物：命中积分 +10%', type: 'relic', relic: 'clover' },
  { id: 'vaultbuy', name: '金库', glyph: 'VAULT', cost: 55, desc: '永久遗物：金币获取 +30%', type: 'relic', relic: 'vault' },
  { id: 'arrowbuy', name: '多点箭位', glyph: 'ARROW', cost: 30, desc: '本层箭位 +1', type: 'arrows' },
  { id: 'heatreset', name: '冷却剂', glyph: 'COOL', cost: 22, desc: '危险度归零（减轻风险）', type: 'heatReset' },
  { id: 'tpbuy', name: '天赋结晶', glyph: 'TP', cost: 60, desc: '立即获得 2 天赋点', type: 'tp' }
];

const DEFAULTS = { tp: 0, skills: {}, bestFloor: 0, runs: 0, totalSpins: 0, bankGold: 0, forged: {}, unlockedSwords: { wood: true } };

function forgedLevel(id) {
  return (save.forged && save.forged[id]) || 0;
}

function forgeCost(id) {
  const sword = swordById(id);
  const lv = forgedLevel(id);
  const tierK = 1 + sword.tier * 0.55;
  return Math.round((50 + sword.tier * 40) * tierK * Math.pow(1.62, lv));
}

function forgeMaxLevel(id) {
  return 8;
}

function forgeSword(id) {
  if (!save.unlockedSwords || !save.unlockedSwords[id]) {
    showToast('尚未解锁 ' + swordById(id).name + '，先在轮盘凑齐 4 把相同剑', 'loss');
    return false;
  }
  const lv = forgedLevel(id);
  if (lv >= forgeMaxLevel(id)) { showToast('已是最高锻造等级', 'loss'); return false; }
  const cost = forgeCost(id);
  if (state.gold < cost) { showToast('金币不足，需 ' + cost + ' 金币', 'loss'); return false; }
  state.gold -= cost;
  save.forged = save.forged || {};
  save.forged[id] = lv + 1;
  persist();
  sfxCrit();
  bump(els.goldVal);
  render();
  showToast(swordById(id).name + ' 锻造至 Lv.' + (lv + 1) + ' · 威力 +' + ((lv + 1) * 8) + '%', 'jackpot');
  return true;
}

function unlockSword(id) {
  if (!save.unlockedSwords) save.unlockedSwords = { wood: true };
  if (save.unlockedSwords[id]) return false;
  save.unlockedSwords[id] = true;
  persist();
  const sword = swordById(id);
  const rk = rarityRank(sword);
  showSwordUnlockBanner(sword);
  showToast('解锁新剑种：' + sword.name + '（' + rarityOf(sword).name + '）！可上阵与锻造', 'jackpot');
  sfxJackpotWin();
  flashSweep('jackpot');
  goldRain(30 + rk * 10);
  launchConfetti(40 + rk * 12);
  return true;
}

function unlockedSwordList() {
  const u = save.unlockedSwords || { wood: true };
  return SWORDS.filter(sw => u[sw.id]);
}

function swordBonusFor(id) {
  return 1 + forgedLevel(id) * 0.12 + Math.max(0, forgedLevel(id) - 5) * 0.06;
}

const ACTIVE_SKILLS = [
  { id: 'pierce', name: '穿甲弹', glyph: 'AP', color: '#ff6b6b', desc: '命中列造成 1.5 倍伤害', mult: 1.5 },
  { id: 'burst', name: '散射', glyph: 'BURST', color: '#f6c445', desc: '每命中列额外再伤一次', extra: 1 },
  { id: 'frost', name: '冰霜', glyph: 'ICE', color: '#5fe0ff', desc: '命中列冻结敌人，暂停其反击', freeze: 1 },
  { id: 'venom', name: '毒刃', glyph: 'VEN', color: '#7ad17a', desc: '命中后敌人持续掉血 2 点', dot: 2 },
  { id: 'crit', name: '暴击', glyph: 'CRIT', color: '#ff3d81', desc: '25% 概率造成三倍伤害', crit: 3 },
  { id: 'leech', name: '吸血', glyph: 'LEECH', color: '#b07ad1', desc: '命中时恢复 1 点护甲', leech: 1 }
];

const state = {
  running: false,
  spinning: false,
  autoRunning: false,
  autoLeft: 0,
  soundOn: true,
  floor: 0,
  chips: 0,
  goal: 100,
  gold: 0,
  arrows: [],
  combos: 0,
  maxCombos: 0,
  heat: 1,
  spinsThisFloor: 0,
  draftPicks: [],
  relics: [],
  banner: [],
  rerollsLeft: 0,
  currentChoices: [],
  awaitingDraft: false,
  awaitingEvent: false,
  awaitingShop: false,
  shopItems: [],
  pendingDraft: null,
  heatFailGuard: 0,
  lastOutcomeName: '',
  enemy: null,
  enemies: [],
  kills: 0,
  killGoal: 3,
  enemyTimer: null,
  heroHp: 100,
  heroHpMax: 100,
  heroArmor: 3,
  enemyFrozen: 0,
  enemyDot: 0,
  skillsOwned: [],
  activeSkill: null,
  autoQueue: [],
  autoResultMode: false,
  autoPendingClear: false,
  enemyKick: 0,
  autoSpinOn: false,
  autoSpinTimer: null,
  betTier: 1,
  upgrades: {},
  awaitingCampfire: false,
  campPending: false,
  campTimer: 0,
  waveDeferred: false,
  runId: '',
  pausedForModal() {
    return this.awaitingCampfire || this.awaitingEvent || this.awaitingDraft || this.awaitingShop;
  },
  campPending: false,
  boughtArmor: 0,
  wave: 0,
  waveTimer: null,
  killStreak: 0,
  lastKillAt: 0,
  congrats: false,
  march: null,
  marchRaf: 0,
  fieldW: 0,
  enemyEls: new Map()
};

let save = loadSave();
let audioCtx = null;

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...DEFAULTS, skills: {} };
    const data = JSON.parse(raw);
    return { ...DEFAULTS, ...data, skills: data.skills || {} };
  } catch (e) {
    return { ...DEFAULTS, skills: {} };
  }
}

function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch (e) {}
}

function snapshotRun() {
  try {
    const data = {
      runId: state.runId,
      wave: state.wave,
      kills: state.kills,
      killGoal: state.killGoal,
      gold: state.gold,
      chips: state.chips,
      heroHp: state.heroHp,
      heroHpMax: state.heroHpMax,
      boughtArmor: state.boughtArmor || 0,
      upgradeLevels: state.upgrades || {},
      relics: (state.relics || []).map(r => r.id),
      arrows: state.arrows || [],
      activeBet: state.activeBet,
      heat: state.heat,
      killsTotal: state.killsTotal || 0,
      ts: Date.now()
    };
    localStorage.setItem(RUN_KEY + '_state', JSON.stringify(data));
  } catch (e) {}
}

function clearRunSnapshot() {
  try { localStorage.removeItem(RUN_KEY + '_state'); } catch (e) {}
}

function restoreRunSnapshot() {
  try {
    const raw = localStorage.getItem(RUN_KEY + '_state');
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d || d.runId !== state.runId) return false;
    state.wave = d.wave || 0;
    state.kills = d.kills || 0;
    state.killGoal = d.killGoal || killGoalFor(state.wave);
    state.gold = d.gold || 0;
    state.chips = d.chips || 0;
    state.heroHpMax = d.heroHpMax || 100;
    state.heroHp = Math.min(state.heroHpMax, d.heroHp || state.heroHpMax);
    state.boughtArmor = d.boughtArmor || 0;
    state.upgrades = d.upgradeLevels || {};
    state.killsTotal = d.killsTotal || 0;
    if (typeof d.activeBet !== 'undefined') state.activeBet = d.activeBet;
    if (typeof d.heat === 'number') state.heat = d.heat;
    if (Array.isArray(d.relics)) {
      state.relics = d.relics.map(id => RELICS.find(o => o.id === id)).filter(Boolean);
    }
    if (Array.isArray(d.arrows) && d.arrows.length) state.arrows = d.arrows;
    return true;
  } catch (e) { return false; }
}

function skillRank(id) {
  return save.skills[id] || 0;
}

function skillDef(id) {
  return SKILL_TREE.find(s => s.id === id);
}

function skillPoints(effect) {
  let sum = 0;
  SKILL_TREE.forEach(sk => {
    if (sk.effect === effect) sum += skillRank(sk.id);
  });
  return sum;
}

function relicCount(id) {
  return state.relics.filter(r => r.id === id).length;
}

function passive() {
  const capBonus = skillPoints('heatCap') * 0.5;
  return {
    steady: skillPoints('steady') + skillPoints('steady2') * 2,
    instinct: skillPoints('instinct') * 0.25,
    arrows: skillPoints('arrows') * 2,
    dmg: skillPoints('dmg') * 0.55,
    comboCap: skillPoints('comboCap') * 3,
    rerolls: skillPoints('reroll') * 2,
    goldMul: 1 + skillPoints('goldMul') * 0.2 + skillPoints('goldMul2') * 1 + relicCount('vault') * 0.3,
    discount: Math.min(0.6, skillPoints('discount') * 0.15),
    startGold: skillPoints('startGold') * 30,
    clearGold: skillPoints('clearGold') * 0.4,
    hedge: skillPoints('hedge') * 0.5,
    headstart: skillPoints('headstart') * 0.25,
    luckGold: skillPoints('luckGold'),
    jackpot: skillPoints('jackpot') * 0.3,
    relicChance: skillPoints('relicChance') * 0.25,
    fee: skillPoints('fee') * 0.2,
    bonusSym: skillPoints('bonusSym') * 1,
    tpMul: skillPoints('tpMul') * 0.5,
    heatCap: HEAT_MAX + capBonus
  };
}

const els = {
  reels: Array.from(document.querySelectorAll('.reel')).map(r => r.querySelector('.strip')),
  floorVal: document.getElementById('floorVal'),
  chipsVal: document.getElementById('chipsVal'),
  goalVal: document.getElementById('goalVal'),
  goldVal: document.getElementById('goldVal'),
  progressFill: document.getElementById('progressFill'),
  spinBtn: document.getElementById('spinBtn'),
  autoBtn: document.getElementById('autoBtn'),
  message: document.getElementById('message'),
  paytable: document.getElementById('paytable'),
  buildList: document.getElementById('buildList'),
  relicList: document.getElementById('relicList'),
  toast: document.getElementById('toast'),
  confetti: document.getElementById('confetti'),
  chipStream: document.getElementById('chipStream'),
  goldRain: document.getElementById('goldRain'),
  flashSweep: document.getElementById('flashSweep'),
  paylineGlow: document.getElementById('paylineGlow'),
  comboFill: document.getElementById('comboFill'),
  comboVal: document.getElementById('comboVal'),
  heatVal: document.getElementById('heatVal'),
  heatHint: document.getElementById('heatHint'),
  heatUp: document.getElementById('heatUp'),
  betChips: document.getElementById('betChips'),
  upgradeGrid: document.getElementById('upgradeGrid'),
  upgradeGoldVal: document.getElementById('upgradeGoldVal'),
  betHint: document.getElementById('betHint'),
  campfireOverlay: document.getElementById('campfireOverlay'),
  cfMerchant: document.getElementById('cfMerchant'),
  cfRest: document.getElementById('cfRest'),
  cfSkip: document.getElementById('cfSkip'),
  jackpotBurst: document.getElementById('jackpotBurst'),
  jbTitle: document.getElementById('jbTitle'),
  jbSub: document.getElementById('jbSub'),
  jbCount: document.getElementById('jbCount'),
  heatDown: document.getElementById('heatDown'),
  draftOverlay: document.getElementById('draftOverlay'),
  draftFloor: document.getElementById('draftFloor'),
  draftGrid: document.getElementById('draftGrid'),
  draftReroll: document.getElementById('draftReroll'),
  draftNextBtn: document.getElementById('draftNextBtn'),
  eventOverlay: document.getElementById('eventOverlay'),
  deckEvent: document.getElementById('deckEvent'),
  deckEventBody: document.getElementById('deckEventBody'),
  eventTitle: document.getElementById('eventTitle'),
  eventDesc: document.getElementById('eventDesc'),
  eventGrid: document.getElementById('eventGrid'),
  shopOverlay: document.getElementById('shopOverlay'),
  shopGold: document.getElementById('shopGold'),
  shopGrid: document.getElementById('shopGrid'),
  shopSkipBtn: document.getElementById('shopSkipBtn'),
  skillOverlay: document.getElementById('skillOverlay'),
  skillTree: document.getElementById('skillTree'),
  branchTabs: document.getElementById('branchTabs'),
  skillOpenBtn: document.getElementById('skillOpenBtn'),
  skillCloseBtn: document.getElementById('skillCloseBtn'),
  tpVal: document.getElementById('tpVal'),
  skillGoldVal: document.getElementById('skillGoldVal'),
  gameOverOverlay: document.getElementById('gameOverOverlay'),
  startOverlay: document.getElementById('startOverlay'),
  startBtn: document.getElementById('startBtn'),
  gameOverText: document.getElementById('gameOverText'),
  summary: document.getElementById('summary'),
  rebirthBtn: document.getElementById('rebirthBtn'),
  stageName: document.getElementById('stageName'),
  battlefield: document.getElementById('battlefield'),
  bfEnemies: document.getElementById('bfEnemies'),
  bfGhosts: document.getElementById('bfGhosts'),
  bfScene: document.getElementById('bfScene'),
  bfGround: document.getElementById('bfGround'),
  bfMuzzle: document.getElementById('bfMuzzle'),
  bfKills: document.getElementById('bfKills'),
  heroCanvas: document.getElementById('heroCanvas'),
  bfHero: document.getElementById('bfHero'),
  heroSprite: document.getElementById('heroSprite'),
  heroArmorPips: document.getElementById('heroArmorPips'),
  heroHpBar: document.getElementById('heroHpBar'),
  heroHpFill: document.getElementById('heroHpFill'),
  heroHpTxt: document.getElementById('heroHpTxt'),
  bfProjectiles: document.getElementById('bfProjectiles'),
  bfDamage: document.getElementById('bfDamage'),
  skillSlotRow: document.getElementById('skillSlotRow'),
  autoResultOverlay: document.getElementById('autoResultOverlay'),
  autoResultSub: document.getElementById('autoResultSub'),
  autoResultList: document.getElementById('autoResultList'),
  autoResultSum: document.getElementById('autoResultSum'),
  autoResultCloseBtn: document.getElementById('autoResultCloseBtn')
};

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, duration, type = 'square', volume = 0.06, delay = 0) {
  if (!state.soundOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function noiseBurst(duration, volume, filterFreq, delay) {
  if (!state.soundOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const len = Math.floor(ctx.sampleRate * duration);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq;
  filter.Q.value = 1.2;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime + (delay || 0));
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration + (delay || 0));
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(ctx.currentTime + (delay || 0));
}

function metalClank() {
  if (!state.soundOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const start = ctx.currentTime;
  const partials = [1810, 2690, 3410, 4420];
  const gain0 = ctx.createGain();
  gain0.gain.setValueAtTime(0.035, start);
  gain0.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
  partials.forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = i % 2 ? 'square' : 'triangle';
    osc.frequency.setValueAtTime(f + Math.random() * 60, start);
    osc.frequency.exponentialRampToValueAtTime(f * 0.7, start + 0.12);
    osc.connect(gain0);
    osc.start(start);
    osc.stop(start + 0.2);
  });
  gain0.connect(ctx.destination);
  noiseBurst(0.06, 0.03, 5200);
}

const sfxTick = () => { metalClank(); };
const sfxReelStop = () => { noiseBurst(0.09, 0.05, 1400); tone(220, 0.1, 'square', 0.05); };
const sfxClick = () => tone(520, 0.035, 'square', 0.03);
const sfxStop = () => tone(320, 0.14, 'triangle', 0.06);
const sfxHit = () => {
  sfxThump(190, 0.11);
  noiseBurst(0.1, 0.07, 1350);
  tone(760, 0.07, 'square', 0.035);
  tone(1520, 0.05, 'triangle', 0.03, 0.012);
};
const sfxGunshot = () => {
  noiseBurst(0.2, 0.13, 640, 0);
  noiseBurst(0.07, 0.09, 3200, 0.008);
  tone(120, 0.14, 'sawtooth', 0.07);
  sfxThump(96, 0.2);
};
const sfxEnemyDie = () => {
  noiseBurst(0.1, 0.1, 2200, 0);
  noiseBurst(0.3, 0.06, 780, 0.03);
  tone(480, 0.16, 'sawtooth', 0.06);
  tone(240, 0.3, 'square', 0.05, 0.06);
  sfxThump(130, 0.15);
};
const sfxCoin = () => [1046, 1318].forEach((f, i) => tone(f, 0.09, 'square', 0.04, i * 0.05));
const sfxBig = () => {
  [660, 880, 1100, 1320, 1760].forEach((f, i) => tone(f, 0.24, 'triangle', 0.09, i * 0.09));
  sfxKick(0.12);
};

const sfxBossRoar = () => {
  if (!state.soundOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const start = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(96, start);
  osc.frequency.linearRampToValueAtTime(62, start + 1.1);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(0.12, start + 0.18);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.25);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(900, start);
  lp.frequency.exponentialRampToValueAtTime(220, start + 1.2);
  osc.connect(lp).connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + 1.3);
  sfxThump(70, 0.26);
};

const sfxBossDie = () => {
  sfxThump(60, 0.3);
  [520, 400, 300, 210, 140].forEach((f, i) => tone(f, 0.34, 'sawtooth', 0.09, i * 0.09));
  noiseBurst(0.9, 0.14, 780, 0.04);
  setTimeout(() => { noiseBurst(0.5, 0.1, 1500); sfxThump(90, 0.24); }, 380);
};
const sfxLose = () => tone(150, 0.22, 'sawtooth', 0.04);
const sfxWave = () => { [392, 523, 659].forEach((f, i) => tone(f, 0.16, 'triangle', 0.07, i * 0.08)); };
const sfxMultiKill = (n) => {
  const base = 440;
  for (let i = 0; i < Math.min(6, n); i++) tone(base + i * 110, 0.12, 'square', 0.055, i * 0.05);
  noiseBurst(0.16, 0.09, 2600);
  sfxKick(0.1);
  if (n >= 3) sfxThump(88, 0.22);
};
const sfxCrit = () => {
  sfxThump(200, 0.13);
  noiseBurst(0.13, 0.08, 4200);
  [980, 1320, 1780].forEach((f, i) => tone(f, 0.11, 'square', 0.05, i * 0.014));
};
const sfxHurt = () => { tone(120, 0.2, 'sawtooth', 0.06); noiseBurst(0.14, 0.04, 500); };

function sfxThump(freq, amp) {
  if (!state.soundOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const start = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, start);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.36, start + 0.16);
  gain.gain.setValueAtTime(amp || 0.16, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + 0.23);
}

function sfxKick(amp) {
  if (!state.soundOn) return;
  sfxThump(150, amp || 0.14);
  noiseBurst(0.05, 0.035, 620);
}

const ENEMIES = {
  slime:    { name: '沼泽史莱姆', hp: 62,   shape: 'slime',    palette: ['#5fbf6a', '#3f8f4a', '#2a6634'], eyes: 2, boss: false },
  bat:      { name: '洞穴蝙蝠',   hp: 80,   shape: 'bat',      palette: ['#8a5cc7', '#5c3a8f', '#3a2258'], eyes: 2, boss: false },
  zombie:   { name: '腐化村民',   hp: 104,   shape: 'zombie',   palette: ['#6f9a5e', '#4a6b3e', '#2e4425'], eyes: 2, boss: false },
  skeleton: { name: '骷髅弓手',   hp: 120,   shape: 'skeleton', palette: ['#e8e0c8', '#b8ae92', '#7a7258'], eyes: 2, boss: false },
  golem:    { name: '石魔像',     hp: 182,   shape: 'golem',    palette: ['#9aa4b4', '#6d7686', '#454b58'], eyes: 2, boss: false },
  wisp:     { name: '幽蓝火灵',   hp: 94,   shape: 'wisp',     palette: ['#7fe0ff', '#3aa8d4', '#1c6b8f'], eyes: 1, boss: false },
  imp:      { name: '地狱小鬼',   hp: 112,   shape: 'imp',      palette: ['#e05a5a', '#a83a3a', '#6b2020'], eyes: 2, boss: false },
  knight:   { name: '堕落骑士',   hp: 168,   shape: 'dknight',  palette: ['#5a6478', '#3a4256', '#22283a'], eyes: 2, boss: false },
  boss:     { name: '区域首领',   hp: 560,  shape: 'boss',     palette: ['#e0503a', '#8f2f22', '#5a1a12'], eyes: 3, boss: true }
};

const ZONES = [
  {
    name: '迷雾林地', theme: 'forest', tint: '#5fae6a',
    pool: ['slime', 'bat', 'zombie'],
    boss: '林地巨蛙',
    bossPalette: ['#5fbf6a', '#3f8f4a', '#2a6634'],
    desc: '藤蔓与孢子缠绕的潮湿密林'
  },
  {
    name: '苔石城堡', theme: 'castle', tint: '#8a7a5a',
    pool: ['skeleton', 'knight', 'bat'],
    boss: '城墙守卫',
    bossPalette: ['#b0a78c', '#7d7457', '#494334'],
    desc: '青苔爬满的古老石堡残垣'
  },
  {
    name: '古井地窖', theme: 'dungeon', tint: '#7a6a8a',
    pool: ['wisp', 'golem', 'zombie'],
    boss: '地窖巫妖',
    bossPalette: ['#9a7ae0', '#5c3a9c', '#2c1c52'],
    desc: '幽蓝火灵游荡的深邃地窖'
  },
  {
    name: '熔岩洞窟', theme: 'lava', tint: '#c0704a',
    pool: ['imp', 'golem', 'slime'],
    boss: '熔岩领主',
    bossPalette: ['#ff7a3a', '#b83a1e', '#6b1c0e'],
    desc: '岩浆翻涌的地底熔炉'
  },
  {
    name: '霜冠雪原', theme: 'snow', tint: '#7ab0d4',
    pool: ['wisp', 'knight', 'skeleton'],
    boss: '冰霜君王',
    bossPalette: ['#9fd8f5', '#5aa0d0', '#2a5c85'],
    desc: '永夜笼罩的极寒雪原'
  }
];

const ZONE_LENGTH = 8;

function zoneIndexFor(wave) {
  return Math.floor(wave / ZONE_LENGTH) % ZONES.length;
}

function zoneRoundFor(wave) {
  return Math.floor(wave / (ZONE_LENGTH * ZONES.length));
}

function currentZone() {
  return ZONES[zoneIndexFor(state.wave)];
}

const MAX_STAGE = 9999;
const MARCH_SPEED = 19;
const HERO_HOLD_X = 0.16;
const SPAWN_X = 0.84;
const SPAWN_X_MAX = 0.985;
const LANE_TOP = 30;
const LAND_RATIO = 0.135;

function stageName(floor) {
  return currentZone().name;
}

function stageCode(floor) {
  const zi = zoneIndexFor(state.wave);
  return (zi + 1) + '-' + ((state.wave % ZONE_LENGTH) + 1);
}

function zoneTint(floor) {
  return currentZone().tint;
}

function isFinalWave(wave) {
  return wave >= FINAL_WAVE - 1;
}

function isBossWave(wave) {
  if (isFinalWave(wave)) return true;
  return wave > 0 && (wave % ZONE_LENGTH) === ZONE_LENGTH - 1;
}

function makeBoss(wave) {
  const zone = ZONES[zoneIndexFor(wave)];
  const round = zoneRoundFor(wave);
  const e = ENEMIES.boss;
  const final = isFinalWave(wave);
  const waveCurve = enemyHpCurve(wave);
  const hp = Math.round((e.hp + wave * 2.4) * waveCurve * (1 + round * 0.35) * (final ? 16 : 2.2));
  return {
    ...e,
    name: final ? '终焉之王' : zone.boss,
    palette: final ? ['#ffd76a', '#e0483a', '#5a1030'] : zone.bossPalette,
    hp, maxHp: hp,
    type: 'boss',
    boss: true
  };
}

function enemyFor(floor, forceBoss) {
  if (forceBoss) return makeBoss(state.wave);
  const zone = currentZone();
  const key = zone.pool[floor % zone.pool.length];
  const base = ENEMIES[key];
  const hp = Math.round(base.hp * Math.pow(1.14, floor));
  return { ...base, hp, maxHp: hp, type: key };
}

function killGoalFor(wave) {
  if (isFinalWave(wave)) return 1;
  if (isBossWave(wave)) return 20;
  if (wave === 0) return 40;
  const grow = 40 + Math.floor(wave * 7.2 - wave * wave * 0.04);
  return Math.max(40, Math.min(170, grow));
}

function crowdForFloor(wave) {
  return Math.min(64, 24 + Math.floor(wave * 2.8));
}

function enemyHpCurve(wave) {
  const growth = Math.pow(1.056, wave);
  const zoneBump = 1 + Math.floor(wave / 10) * 0.44;
  return growth * zoneBump * 1.7;
}

function maxOnField() {
  return Math.min(64, 26 + Math.floor(state.wave * 2.8));
}

function waveEnemy(waveOverride, skipBoss) {
  const wave = waveOverride == null ? state.wave : waveOverride;
  if (isBossWave(wave) && !skipBoss) {
    const b = makeBoss(wave);
    b.hp = Math.round(b.hp * 2.4);
    b.maxHp = b.hp;
    b.x = SPAWN_X;
    b.lane = 0;
    b.scale = 3.2;
    b.bob = Math.random() * Math.PI * 2;
    return b;
  }
  const zone = ZONES[zoneIndexFor(wave)];
  const key = zone.pool[Math.floor(Math.random() * zone.pool.length)];
  const base = ENEMIES[key];
  const hp = Math.round(base.hp * enemyHpCurve(wave));
  const lane = Math.random();
  return {
    ...base, hp, maxHp: hp, type: key,
    x: SPAWN_X,
    lane,
    scale: 1.55 + Math.min(0.35, wave * 0.007) + lane * 0.16,
    bob: Math.random() * Math.PI * 2
  };
}

function spawnWave(floor) {
  const count = crowdForFloor(floor);
  const list = [];
  if (isBossWave(floor)) {
    const b = waveEnemy(floor, false);
    b.uid = 'boss_' + Math.random().toString(36).slice(2, 6);
    b.x = SPAWN_X;
    b.lane = 0;
    list.push(b);
    for (let i = 0; i < 2; i++) {
      const e = waveEnemy(floor, true);
      e.uid = 'eb' + i + '_' + Math.random().toString(36).slice(2, 6);
      e.x = Math.min(SPAWN_X_MAX, SPAWN_X + (i + 1) * 0.05);
      list.push(e);
    }
    state.enemies = list;
    state.killGoal = 3;
    return;
  }
  const lanes = 5;
  for (let i = 0; i < count; i++) {
    const e = waveEnemy(floor);
    e.uid = 'e' + i + '_' + Math.random().toString(36).slice(2, 6);
    e.lane = (i % lanes) / (lanes - 1);
    e.scale = 1.55 + Math.min(0.35, floor * 0.007) + e.lane * 0.16;
    e.x = Math.min(SPAWN_X_MAX, SPAWN_X + Math.floor(i / lanes) * 0.075 + (Math.random() - 0.5) * 0.03);
    list.push(e);
  }
  state.enemies = list;
  if (state.killGoal == null) state.killGoal = killGoalFor(floor);
}

function spawnOne(floor) {
  const skipBoss = isBossWave(floor) || state.enemies.some(o => o.boss);
  const e = waveEnemy(floor, skipBoss);
  e.uid = 'e' + Math.floor(Math.random() * 100000) + '_' + Math.random().toString(36).slice(2, 6);
  e.lane = (state.enemies.filter(o => !o.boss).length % 5) / 4;
  e.scale = 1.55 + Math.min(0.35, floor * 0.007) + e.lane * 0.16;
  let rightmost = SPAWN_X - 0.05;
  state.enemies.forEach(o => { if (o.x > rightmost) rightmost = o.x; });
  e.x = Math.min(SPAWN_X_MAX, Math.max(SPAWN_X, rightmost + 0.05));
  e.lane = e.lane === undefined ? Math.random() : e.lane;
  e.enteredAt = performance.now();
  state.enemies.push(e);
  return e;
}

function createEnemy(floor) {
  spawnWave(floor);
}

function refillWave(floor) {
  spawnWave(floor);
}

function pickCount(id) {
  const p = state.draftPicks.find(x => x.id === id);
  return p ? p.count : 0;
}

function hasPick(id) {
  return pickCount(id) > 0;
}

function hasRelic(id) {
  return relicCount(id) > 0;
}

function arrowCount() {
  const base = 1 + Math.floor(state.wave / 12);
  const fromSkills = passive().arrows;
  const cap = 2;
  return Math.min(base + fromSkills + pickCount('squirrel'), cap);
}

function comboCap() {
  return 8 + passive().comboCap + (hasRelic('fever') ? 2 : 0);
}

const BET_TIERS = {
  1: { key: 1, name: '保守', stakePct: 0,    dmgMult: 1,    losePct: 0 },
  2: { key: 2, name: '稳健', stakePct: 0.35, dmgMult: 1.9,  losePct: 0.35 },
  3: { key: 3, name: '梭哈', stakePct: 0.9,  dmgMult: 4.2,  losePct: 0.9 }
};

function currentBet() { return BET_TIERS[state.betTier] || BET_TIERS[1]; }

function betStake() {
  const cur = currentBet();
  if (!cur.stakePct) return 0;
  return Math.floor(Math.max(0, state.gold) * cur.stakePct);
}

function setBet(tier) {
  if (state.betTier === tier) return;
  state.betTier = tier;
  renderBetRow();
  ensureAudio();
  tone(tier === 3 ? 220 : tier === 2 ? 440 : 620, 0.08, 'square', 0.05);
}

function renderBetRow() {
  if (!els.betChips) return;
  const cur = currentBet();
  els.betChips.querySelectorAll('.bet-chip').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.bet) === state.betTier);
  });
  const stake = betStake();
  els.betChips.querySelectorAll('.bet-chip').forEach(btn => {
    const tier = Number(btn.dataset.bet);
    const label = btn.querySelector('.bc-mult');
    if (!label) return;
    const t = BET_TIERS[tier];
    if (tier === 1) label.textContent = '不押 · x1';
    else label.textContent = '押 ' + Math.round(t.stakePct * 100) + '% · 火力 x' + t.dmgMult;
  });
  if (els.betHint) {
    if (state.betTier === 3) els.betHint.textContent = '梭哈：火力 x4.2 —— 落空将吞掉 ' + Math.round(currentBet().losePct * 100) + '% 金币（本次 ' + stake + ' 金）';
    else if (state.betTier === 2) els.betHint.textContent = '稳健：火力 x1.9 —— 落空扣 ' + Math.round(currentBet().losePct * 100) + '% 金币（本次 ' + stake + ' 金）';
    else els.betHint.textContent = '保守：不押注，稳稳割草';
  }
}

function betCost() {
  return betStake();
}

function jackpotBurst(kind, amount) {
  if (!els.jackpotBurst) return;
  const node = els.jackpotBurst;
  node.classList.remove('show', 'mega');
  void node.offsetWidth;
  if (kind === 'mega') node.classList.add('mega');
  node.classList.add('show');
  if (els.jbTitle) els.jbTitle.textContent = kind === 'mega' ? 'MEGA JACKPOT' : kind === 'big' ? 'BIG WIN' : 'NICE HIT';
  if (els.jbSub) els.jbSub.textContent = kind === 'mega' ? '五剑齐鸣 · 全屏爆发' : kind === 'big' ? '四剑连斩 · 火力全开' : '三剑同鸣';
  const countEl = els.jbCount;
  if (countEl && amount > 0) {
    let shown = 0;
    const dur = kind === 'mega' ? 900 : 520;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      shown = Math.round(amount * (1 - Math.pow(1 - p, 3)));
      countEl.textContent = '+' + shown + ' 伤害';
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  } else if (countEl) {
    countEl.textContent = '';
  }
  shakeScreen(kind === 'mega' ? 1.6 : 1.0);
  flashSweep('jackpot');
  sfxBig();
  setTimeout(() => node.classList.remove('show', 'mega'), kind === 'mega' ? 1500 : 1000);
}

const UPGRADES = [
  { id: 'atk',    name: '攻击力',   glyph: 'ATK', desc: '每级 +15% 总伤害', base: 60,  growth: 1.62 },
  { id: 'hp',     name: '生命值',   glyph: 'HP',  desc: '每级 +12 生命上限并回满', base: 45,  growth: 1.55 },
  { id: 'armor',  name: '护甲',     glyph: 'DEF', desc: '每级 +8% 减伤（上限 75%）', base: 85,  growth: 1.72 },
  { id: 'combo',  name: '连击上限', glyph: 'CMB', desc: '每级 +0.3 连击倍率封顶', base: 105, growth: 1.78 },
  { id: 'gold',   name: '金币嗅觉', glyph: 'GLD', desc: '每级 +6% 金币获取', base: 80,  growth: 1.66 },
  { id: 'luck',   name: '幸运度',   glyph: 'LCK', desc: '每级提升高倍率符号权重', base: 190, growth: 2.15 }
];

function upgradeLevel(id) {
  return (state.upgrades && state.upgrades[id]) || 0;
}

function upgradeCost(id) {
  const def = UPGRADES.find(u => u.id === id);
  if (!def) return Infinity;
  return Math.round(def.base * Math.pow(def.growth, upgradeLevel(id)));
}

function upgradeAtkMult() { return 1 + upgradeLevel('atk') * 0.15; }
function upgradeHpBonus() { return upgradeLevel('hp') * 12; }
function upgradeArmorBonus() { return upgradeLevel('armor') * 0.08; }
function upgradeComboBonus() { return upgradeLevel('combo') * 0.3; }
function upgradeGoldMult() { return 1 + upgradeLevel('gold') * 0.06; }
function upgradeLuck() { return upgradeLevel('luck') * 0.14; }

function buyUpgrade(id) {
  const def = UPGRADES.find(u => u.id === id);
  if (!def) return;
  const cost = upgradeCost(id);
  if (state.gold < cost) {
    showToast('金币不足 · ' + def.name + ' 需 ' + cost + ' 金', 'loss');
    sfxHurt();
    return;
  }
  state.gold -= cost;
  ensureAudio();
  if (!state.upgrades) state.upgrades = {};
  state.upgrades[id] = upgradeLevel(id) + 1;

  if (id === 'hp') {
    state.heroHpMax += 12;
    state.heroHp = state.heroHpMax;
  } else if (id === 'armor') {
    state.heroArmor = heroArmorCap();
  }

  sfxCrit();
  bump(els.goldVal);
  renderUpgrades();
  renderBattlefield();
  render();
  showToast(def.name + ' 升至 Lv.' + state.upgrades[id] + ' · 花费 ' + cost + ' 金', 'jackpot');
}

function comboMult() {
  const per = hasPick('recombine') ? 0.5 : 0.25;
  const raw = 1 + state.combos * per;
  return Math.min(6 + upgradeComboBonus(), raw);
}

function heatMult() {
  return state.heat;
}

function heatCap() {
  return passive().heatCap;
}

function skillDef2(id) {
  return ACTIVE_SKILLS.find(sk => sk.id === id);
}

const HERO_SHEET = {
  img: null,
  ready: false,
  FW: 64,
  FH: 64,
  frames: {
    charging: [0],
    strike: [1],
    impact: [2],
    recover: [3],
    idle: [4, 5],
    hurt: [6],
    frozen: [7]
  },
  state: 'idle',
  idx: 0,
  timer: 0,
  lastTime: 0
};

HERO_SHEET.img = new Image();
HERO_SHEET.img.onload = function () { HERO_SHEET.ready = true; };
HERO_SHEET.img.src = 'assets/hero_sheet.png';

function setHeroAnim(name) {
  if (HERO_SHEET.state === name) return;
  HERO_SHEET.state = name;
  HERO_SHEET.idx = 0;
  HERO_SHEET.timer = 0;
}

function drawHero() {
  const cv = els.heroCanvas;
  if (!cv) return;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (!HERO_SHEET.ready) return;

  const now = performance.now();
  if (!HERO_SHEET.lastTime) HERO_SHEET.lastTime = now;
  const dt = Math.min(now - HERO_SHEET.lastTime, 120);
  HERO_SHEET.lastTime = now;

  const list = HERO_SHEET.frames[HERO_SHEET.state] || HERO_SHEET.frames.idle;
  const fps = (HERO_SHEET.state === 'idle') ? 4 : 9;
  HERO_SHEET.timer += dt;
  if (HERO_SHEET.timer >= 1000 / fps) {
    HERO_SHEET.timer = 0;
    HERO_SHEET.idx = (HERO_SHEET.idx + 1) % list.length;
  }
  const fi = list[HERO_SHEET.idx];
  const sx = fi * HERO_SHEET.FW;
  ctx.drawImage(HERO_SHEET.img, sx, 0, HERO_SHEET.FW, HERO_SHEET.FH, 0, 0, cv.width, cv.height);
}

function hasFreezeSkill() {
  const sk = state.activeSkill ? skillDef2(state.activeSkill) : null;
  return !!(sk && sk.freeze);
}

const ENEMY_SPRITE_HTML = {
  slime: (p) => '<div class="px px-slime">' +
      '<i class="sl-body"></i><i class="sl-shine"></i>' +
      '<i class="sl-blob b1"></i><i class="sl-blob b2"></i>' +
      '<i class="sl-eye l"></i><i class="sl-eye r"></i>' +
      '<i class="sl-pupil l"></i><i class="sl-pupil r"></i>' +
      '<i class="sl-mouth"></i>' +
      '<i class="sl-drip"></i>' +
    '</div>',
  bat: (p) => '<div class="px px-bat">' +
      '<i class="bt-wing l"></i><i class="bt-wing r"></i>' +
      '<i class="bt-body"></i>' +
      '<i class="bt-ear l"></i><i class="bt-ear r"></i>' +
      '<i class="bt-eye l"></i><i class="bt-eye r"></i>' +
      '<i class="bt-fang l"></i><i class="bt-fang r"></i>' +
      '<i class="bt-claw l"></i><i class="bt-claw r"></i>' +
    '</div>',
  zombie: (p) => '<div class="px px-zombie">' +
      '<i class="zb-head"></i>' +
      '<i class="zb-hair"></i>' +
      '<i class="zb-eye l"></i><i class="zb-eye r"></i>' +
      '<i class="zb-mouth"></i>' +
      '<i class="zb-body"></i>' +
      '<i class="zb-rag r1"></i><i class="zb-rag r2"></i>' +
      '<i class="zb-arm l"></i><i class="zb-arm r"></i>' +
      '<i class="zb-leg l"></i><i class="zb-leg r"></i>' +
    '</div>',
  skeleton: (p) => '<div class="px px-skel">' +
      '<i class="sk-hood"></i>' +
      '<i class="sk-skull"></i>' +
      '<i class="sk-eye l"></i><i class="sk-eye r"></i>' +
      '<i class="sk-glow l"></i><i class="sk-glow r"></i>' +
      '<i class="sk-jaw"></i>' +
      '<i class="sk-rib"></i>' +
      '<i class="sk-spine"></i>' +
      '<i class="sk-arm l"></i><i class="sk-arm r"></i>' +
      '<i class="sk-bow"></i>' +
      '<i class="sk-string"></i>' +
    '</div>',
  golem: (p) => '<div class="px px-golem">' +
      '<i class="gm-head"></i>' +
      '<i class="gm-crack c1"></i><i class="gm-crack c2"></i>' +
      '<i class="gm-eye l"></i><i class="gm-eye r"></i>' +
      '<i class="gm-core"></i>' +
      '<i class="gm-body"></i>' +
      '<i class="gm-moss"></i>' +
      '<i class="gm-arm l"></i><i class="gm-arm r"></i>' +
      '<i class="gm-fist l"></i><i class="gm-fist r"></i>' +
      '<i class="gm-leg l"></i><i class="gm-leg r"></i>' +
    '</div>',
  wisp: (p) => '<div class="px px-wisp">' +
      '<i class="wp-aura"></i>' +
      '<i class="wp-core"></i>' +
      '<i class="wp-flame f1"></i><i class="wp-flame f2"></i><i class="wp-flame f3"></i>' +
      '<i class="wp-eye"></i><i class="wp-eye2"></i>' +
      '<i class="wp-ember e1"></i><i class="wp-ember e2"></i>' +
    '</div>',
  imp: (p) => '<div class="px px-imp">' +
      '<i class="im-horn l"></i><i class="im-horn r"></i>' +
      '<i class="im-head"></i>' +
      '<i class="im-brow l"></i><i class="im-brow r"></i>' +
      '<i class="im-eye l"></i><i class="im-eye r"></i>' +
      '<i class="im-grin"></i>' +
      '<i class="im-body"></i>' +
      '<i class="im-wing l"></i><i class="im-wing r"></i>' +
      '<i class="im-tail"></i><i class="im-spade"></i>' +
      '<i class="im-leg l"></i><i class="im-leg r"></i>' +
    '</div>',
  dknight: (p) => '<div class="px px-dknight">' +
      '<i class="dk-cape"></i>' +
      '<i class="dk-helm"></i>' +
      '<i class="dk-crest"></i>' +
      '<i class="dk-plume"></i>' +
      '<i class="dk-vis"></i>' +
      '<i class="dk-eye"></i>' +
      '<i class="dk-body"></i>' +
      '<i class="dk-trim"></i>' +
      '<i class="dk-pauld l"></i><i class="dk-pauld r"></i>' +
      '<i class="dk-sword"></i>' +
      '<i class="dk-hilt"></i>' +
      '<i class="dk-shield"></i>' +
      '<i class="dk-emblem"></i>' +
    '</div>',
  boss: (p) => '<div class="px px-boss">' +
      '<i class="bs-aura"></i>' +
      '<i class="bs-horn l"></i><i class="bs-horn r"></i>' +
      '<i class="bs-head"></i>' +
      '<i class="bs-brow l"></i><i class="bs-brow r"></i>' +
      '<i class="bs-eye l"></i><i class="bs-eye r"></i>' +
      '<i class="bs-scar"></i>' +
      '<i class="bs-jaw"></i><i class="bs-teeth"></i>' +
      '<i class="bs-body"></i>' +
      '<i class="bs-trim"></i>' +
      '<i class="bs-claw l"></i><i class="bs-claw r"></i>' +
      '<i class="bs-crown"></i>' +
      '<i class="bs-gem"></i>' +
    '</div>'
};

function refillField() {
  const want = maxOnField();
  if (state.enemies.length >= want) return;
  const need = want - state.enemies.length;
  for (let i = 0; i < need; i++) spawnOne(state.wave);
  renderBattlefield();
}

function bumpWave() {
  state.killGoal = killGoalFor(state.wave);
  const zi = zoneIndexFor(state.wave);
  if (state.lastZoneShown !== zi) {
    state.lastZoneShown = zi;
    const zone = ZONES[zi];
    showZoneBanner(zone);
    showToast('进入 ' + zone.name + ' · ' + zone.desc, 'big');
    sfxBig();
    document.body.dataset.zone = zone.theme;
  } else {
    showToast('第 ' + (state.wave + 1) + ' 波 · 敌军增援！', 'big');
  }
  waveFlash();
  flashSweep('gold');
  sfxWave();
  if (isBossWave(state.wave)) {
    sfxBossRoar();
    shakeScreen(1.1);
    flashSweep('jackpot');
    showToast('首领来袭 · ' + currentZone().boss + ' 踏入战场！', 'jackpot');
  }
  rewardWave();
  maybeAutoEvent();
  refillField();
}

function rewardWave() {
  const gold = Math.round((8 + state.wave * 3) * passive().goldMul * heatMult());
  awardGold(gold, false);
  save.tp += 1 + Math.floor(state.wave / 6);
  persist();
  if (state.wave % ZONE_LENGTH === 3 && Math.random() < 0.25 + passive().relicChance) grantRandomRelic();
  if (state.wave % ZONE_LENGTH === 4) grantSkillIfAny();
  if (state.wave % ZONE_LENGTH === 0) maybeOfferDraft();
}

function maybeOfferDraft() {
  state.awaitingDraft = false;
  openDraft();
}

function maybeAutoEvent() {
  const chance = 0.22 + Math.min(0.12, state.wave * 0.008);
  if (Math.random() < chance) {
    setTimeout(() => { if (state.running && !isBusy()) openEvent(); }, 900);
  }
}

function onBossKilled(e) {
  const bounty = Math.round(60 * (1 + state.wave * 0.18) * passive().goldMul);
  awardGold(bounty, false);
  save.tp += 4 + Math.floor(state.wave / 6);
  persist();
  state.bossRewardPending = true;
  sfxBossDie();
  shakeScreen(1.5);
  flashSweep('jackpot');
  goldRain(90);
  launchConfetti(80);
  showBossBanner(e.name, bounty);
  showToast('击败 ' + e.name + '！奖励 +' + bounty + ' 金币 · 阶段宝箱开启', 'jackpot');
  setTimeout(() => { if (state.running) grantRandomRelic(); }, 700);
}

const showBossBanner = (name, bounty) => {
  const node = document.createElement('div');
  node.className = 'boss-banner';
  node.innerHTML = '<span class="bb-label">首领击破</span>' +
    '<span class="bb-name">' + name + '</span>' +
    '<span class="bb-bounty">+' + bounty + ' 金币</span>';
  els.bfDamage.appendChild(node);
  setTimeout(() => node.remove(), 2200);
};

const sfxJackpotWin = () => {
  if (!state.soundOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const t = ctx.currentTime;
  [523, 659, 784, 1046].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(f, t + i * 0.07);
    g.gain.setValueAtTime(0.0001, t + i * 0.07);
    g.gain.exponentialRampToValueAtTime(0.28, t + i * 0.07 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.07 + 0.24);
    o.connect(g); g.connect(ctx.destination);
    o.start(t + i * 0.07); o.stop(t + i * 0.07 + 0.26);
  });
};

function showSwordUnlockBanner(sword) {
  const r = rarityOf(sword);
  const node = document.createElement('div');
  node.className = 'sword-unlock-banner rar-' + r.key;
  node.innerHTML =
    '<span class="sub-label" style="color:' + r.c1 + '">' + r.name + ' · 新剑种解锁</span>' +
    '<span class="sub-blade">' + swordSlotHTML(sword, 'sub-art') + '</span>' +
    '<span class="sub-name">' + sword.name + '</span>' +
    '<span class="sub-desc">可上阵 · 可锻造 · 威力 +' + sword.bonus + '</span>';
  els.bfDamage.appendChild(node);
  setTimeout(() => node.remove(), 2600);
}

function showKillBanner(n, streak) {
  const node = document.createElement('div');
  node.className = 'kill-banner n' + Math.min(4, n) + (streak >= 5 ? ' streak' : '');
  const texts = { 2: '双杀', 3: '三杀', 4: '四杀', 5: '暴走', 6: '屠戮', 7: '歼灭', 8: '血洗' };
  let label = texts[Math.min(8, n)] || (n + ' 连斩');
  node.innerHTML = '<span class="kb-main">' + label + '</span>' + (streak >= 3 ? '<span class="kb-sub">连斩 ×' + streak + '</span>' : '');
  els.bfDamage.appendChild(node);
  setTimeout(() => node.remove(), 1200);
}

function showZoneBanner(zone) {
  const node = document.createElement('div');
  node.className = 'zone-banner';
  node.innerHTML = '<span class="zb-chip">区域 ' + (zoneIndexFor(state.wave) + 1) + '/' + ZONES.length + '</span>' +
    '<span class="zb-name">' + zone.name + '</span>' +
    '<span class="zb-desc">' + zone.desc + '</span>';
  els.bfDamage.appendChild(node);
  setTimeout(() => node.remove(), 2000);
}

function waveFlash() {
  if (!els.battlefield) return;
  const el = document.createElement('i');
  el.className = 'wave-flash';
  els.battlefield.appendChild(el);
  setTimeout(() => el.remove(), 720);
}

function shakeScreen(power) {
  if (!els.battlefield) return;
  els.battlefield.classList.remove('shake-screen');
  void els.battlefield.offsetWidth;
  els.battlefield.style.setProperty('--shake', (power || 1) + 'px');
  els.battlefield.classList.add('shake-screen');
  setTimeout(() => els.battlefield.classList.remove('shake-screen'), 420);
}

function enemyHpBarHtml(e) {
  const pct = Math.max(0, (e.hp / e.maxHp) * 100);
  return '<div class="ehp"><i style="width:' + pct + '%"></i></div>' +
         '<span class="ehp-name">' + e.name + '</span>';
}

function fieldSize() {
  if (!els.battlefield) return { w: 900, h: 330 };
  const r = els.battlefield.getBoundingClientRect();
  return { w: r.width || 900, h: r.height || 330 };
}

function enemyLeftPx(e, w) {
  return e.x * w;
}

function enemyLaneBottom(e, h) {
  const lane = e.lane || 0;
  const base = LAND_RATIO * h;
  if (e.boss) return base + 6;
  return base + 10 + lane * (h * 0.20);
}

function buildEnemyEl(e) {
  const holder = document.createElement('div');
  holder.className = 'bf-enemy' + (e.boss ? ' boss' : '');
  holder.dataset.uid = e.uid;
  holder.style.setProperty('--s', e.scale);
  holder.classList.add('spawn-in');
  if (e.boss) holder.dataset.boss = '1';
  const cv = document.createElement('canvas');
  cv.className = 'enemy-canvas';
  cv.width = MOB_FRAME;
  cv.height = MOB_FRAME;
  holder.innerHTML = '';
  holder.appendChild(cv);
  holder.insertAdjacentHTML('beforeend', enemyHpBarHtml(e));
  const img = getMobSheet(e.shape);
  holder._mobImg = img;
  holder._mobEnemy = e;
  return holder;
}

function ensureMobAnim(holder) {
  if (!holder || holder._mobAnim) return;
  const img = holder._mobImg;
  if (!img) return;
  if (img.complete && img.naturalWidth > 0) {
    startMobAnim(holder, img, holder._mobEnemy);
    return;
  }
  if (!img._mobHooked) {
    img._mobHooked = true;
    img.addEventListener('load', () => {
      state.enemyEls.forEach(h => { if (h._mobImg === img) { h._mobAnim = 0; ensureMobAnim(h); } });
    });
    img.addEventListener('error', () => {
      state.enemyEls.forEach(h => {
        if (h._mobImg === img) {
          h.classList.add('mob-fallback');
          const e = h._mobEnemy || {};
          const pal = (e.palette || ['#8a8a8a', '#5a5a5a', '#333'])[0];
          h.style.setProperty('--mob-color', pal);
        }
      });
    });
  }
  if (img.complete && img.naturalWidth === 0) {
    holder.classList.add('mob-fallback');
    const e = holder._mobEnemy || {};
    const pal = (e.palette || ['#8a8a8a', '#5a5a5a', '#333'])[0];
    holder.style.setProperty('--mob-color', pal);
  }
}

const MOB_FRAME = 64;
const MOB_SHEETS = {};

function mobSheetUrl(shape) {
  const shapes = ['slime','bat','zombie','skeleton','golem','wisp','imp','dknight','boss'];
  const key = shapes.includes(shape) ? shape : 'slime';
  return 'assets/mobs/' + key + '.png';
}

function getMobSheet(shape) {
  const url = mobSheetUrl(shape);
  if (!MOB_SHEETS[url]) {
    const im = new Image();
    im.src = url;
    MOB_SHEETS[url] = im;
  }
  return MOB_SHEETS[url];
}

function startMobAnim(holder, img, e) {
  const cv = holder.querySelector('.enemy-canvas');
  if (!cv) return;
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  if (holder._mobAnim) cancelAnimationFrame(holder._mobAnim);
  const phase = ((e.uid || '').charCodeAt(0) || 0) % 4;
  const fps = 6;
  let last = 0;
  let frame = phase;
  const tick = (ts) => {
    if (!cv.isConnected) { holder._mobAnim = requestAnimationFrame(tick); return; }
    if (!last || ts - last >= 1000 / fps) {
      last = ts;
      frame = (frame + 1) % 4;
      holder._mobFrame = frame;
      g.clearRect(0, 0, MOB_FRAME, MOB_FRAME);
      g.drawImage(img, holder._mobFrame * MOB_FRAME, 0, MOB_FRAME, MOB_FRAME, 0, 0, MOB_FRAME, MOB_FRAME);
    }
    holder._mobAnim = requestAnimationFrame(tick);
  };
  g.clearRect(0, 0, MOB_FRAME, MOB_FRAME);
  g.drawImage(img, frame * MOB_FRAME, 0, MOB_FRAME, MOB_FRAME, 0, 0, MOB_FRAME, MOB_FRAME);
  holder._mobFrame = frame;
  last = 0;
  holder._mobAnim = requestAnimationFrame(tick);
  return holder;
}

function syncEnemyNodes() {
  const size = fieldSizeCached();
  const map = state.enemyEls;
  const alive = new Set();
  (state.enemies || []).forEach(e => {
    alive.add(e.uid);
    let holder = map.get(e.uid);
    if (!holder) {
      holder = buildEnemyEl(e);
      els.bfEnemies.appendChild(holder);
      map.set(e.uid, holder);
      ensureMobAnim(holder);
    }
    const lx = Math.round(enemyLeftPx(e, size.w) * 10) / 10;
    const lb = enemyLaneBottom(e, size.h);
    if (holder._lx !== lx) { holder._lx = lx; holder.style.left = lx + 'px'; }
    if (holder._lb !== lb) { holder._lb = lb; holder.style.bottom = lb + 'px'; }
    const zi = String(10 + Math.round((1 - (e.lane || 0)) * 100) + Math.round(e.x * 10));
    if (holder._zi !== zi) { holder._zi = zi; holder.style.zIndex = zi; }
    const hp = holder._hpBar || (holder._hpBar = holder.querySelector('.ehp i'));
    const hpPct = Math.max(0, Math.round((e.hp / Math.max(1, e.maxHp)) * 100));
    if (hp && holder._hpPct !== hpPct) {
      holder._hpPct = hpPct;
      hp.style.width = hpPct + '%';
    }
  });
  map.forEach((holder, uid) => {
    if (!alive.has(uid)) { holder.remove(); map.delete(uid); }
  });
  if (size.w !== state.fieldW) state.fieldW = size.w;
}

function renderBattlefieldLight() {
  syncEnemyNodes();
  if (els.bfKills) {
    const alive = (state.enemies || []).length;
    const txt = '波次 ' + (state.wave + 1) + ' · 场上 ' + alive + ' · 击杀 ' + state.kills + ' / ' + state.killGoal;
    if (state._bfKillsTxt !== txt) { state._bfKillsTxt = txt; els.bfKills.textContent = txt; }
  }
}

function renderBattlefield() {
  const list = state.enemies || [];
  const anyBoss = list.some(e => e.boss);
  const zone = currentZone();
  const round = zoneRoundFor(state.wave);
  els.stageName.textContent = zone.name + ' · 第 ' + (state.wave + 1) + ' 波' +
    (anyBoss ? ' · 首领来袭' : '') + (round > 0 ? ' · 轮回 ' + (round + 1) : '');
  els.stageName.style.setProperty('--tint', zone.tint);
  if (state._themeSig !== zone.theme) { state._themeSig = zone.theme; applySceneTheme(zone); }

  syncEnemyNodes();

  els.bfHero.classList.toggle('frozen', hasFreezeSkill());
  if (performance.now() >= HERO_ANIM_LOCK.until) {
    const want = hasFreezeSkill() ? 'frozen' : 'idle';
    if (HERO_SHEET.state !== want && (HERO_SHEET.state === 'idle' || HERO_SHEET.state === 'frozen')) setHeroAnim(want);
  }
  drawHero();
  if (els.heroArmorPips) {
    const max = Math.max(heroArmorCap(), state.heroArmor);
    const sig = max + ':' + state.heroArmor;
    if (state._armorSig !== sig) {
      state._armorSig = sig;
      let pips = '';
      for (let i = 0; i < max; i++) pips += '<i class="' + (i < state.heroArmor ? 'on' : '') + '"></i>';
      els.heroArmorPips.innerHTML = pips;
    }
  }
  if (els.heroHpFill && els.heroHpTxt) {
    const hp = Math.max(0, state.heroHp || 0);
    const max = Math.max(1, state.heroHpMax || 100);
    const pct = Math.round((hp / max) * 100);
    if (state._hpPct !== pct) {
      state._hpPct = pct;
      els.heroHpFill.style.width = pct + '%';
      els.heroHpFill.classList.toggle('low', pct <= 30);
      els.heroHpTxt.textContent = 'HP ' + hp + '/' + max;
    }
  }
  if (els.bfKills) {
    const alive = (state.enemies || []).length;
    const txt = '波次 ' + (state.wave + 1) + ' · 场上 ' + alive + ' · 击杀 ' + state.kills + ' / ' + state.killGoal;
    if (state._bfKillsTxt !== txt) {
      state._bfKillsTxt = txt;
      els.bfKills.textContent = txt;
    }
  }
}

let __fieldCache = { w: 0, h: 0, at: 0 };
function fieldSizeCached() {
  const t = performance.now();
  if (t - __fieldCache.at < 500) return __fieldCache;
  const s = fieldSize();
  __fieldCache = { w: s.w, h: s.h, at: t };
  return __fieldCache;
}

function marchField(ts) {
  state.marchRaf = 0;
  if (!state.running) return;
  if (state.pausedForModal()) { state.marchRaf = requestAnimationFrame(marchField); return; }
  const now = ts || performance.now();
  drawHero();

  const last = state.marchLast || now;
  const dt = Math.min(80, now - last) / 1000;
  state.marchLast = now;
  const size = fieldSizeCached();
  const list = state.enemies || [];
  if (!state.enemyByUid) state.enemyByUid = new Map();
  const idx = state.enemyByUid;
  idx.clear();
  for (let i = 0; i < list.length; i++) idx.set(list[i].uid, list[i]);
  let breach = 0;
  const pressLimit = Math.min(14, 5 + Math.floor(state.wave / 2.6));
  const front = new Set();
  list.filter(e => e.boss).forEach(e => front.add(e.uid));
  list
    .filter(e => !e.boss)
    .sort((a, b) => (a.x || 0) - (b.x || 0))
    .forEach(e => { if (front.size < pressLimit) front.add(e.uid); });
  const frozen = hasFreezeSkill();
  list.forEach(e => {
    const lane = e.lane || 0;
    const speed = MARCH_SPEED * (1 + lane * 0.45) * (e.boss ? 0.6 : 1);
    const hold = HERO_HOLD_X + 0.05 + lane * 0.06;
    if (e.x > hold) {
      e.x -= (speed * dt) / Math.max(1, size.w);
      if (e.x < hold) e.x = hold;
      e.reachAt = 0;
      e.strike = false;
    }
    if (!front.has(e.uid) && !e.boss) {
      if (e.x < hold) e.x = hold;
      e.holdLine = true;
    } else {
      e.holdLine = false;
    }
    if (e.x <= hold && front.has(e.uid)) {
      if (frozen) { e.reachAt = 0; e.strike = false; return; }
      if (!e.reachAt) {
        e.reachAt = now;
        e.strike = false;
      } else if (!e.strike && now - e.reachAt > (e.boss ? 1100 : 900)) {
        e.reachAt = now;
        e.strike = true;
        const el = state.enemyEls.get(e.uid);
        if (el) { el.classList.remove('lunge'); void el.offsetWidth; el.classList.add('lunge'); }
      } else if (e.strike && now - e.reachAt > 240) {
        e.reachAt = 0;
        e.strike = false;
        const recoil = state.wave <= 2 ? 0.035 : 0.06;
        e.x = hold + (e.boss ? 0.085 : recoil) + lane * 0.02;
        breach++;
      }
    }
  });
  if (breach > 0) { heroTakesHit(Math.ceil(breach * 1.7)); }
  autoSpawnTick(now);
  syncMobPositions();
  state.marchRaf = requestAnimationFrame(marchField);
}

const MOB_AUTOSPAWN_MS = 480;
const MOB_MAX_ALIVE = 64;

function autoSpawnTick(now) {
  if (!state.running) return;
  if (state.spinning) return;
  if (state.enemies.some(e => e.boss)) return;
  if (state.kills >= state.killGoal) return;
  const next = state._nextSpawnAt || 0;
  if (now < next) return;
  const alive = state.enemies.length;
  if (alive >= MOB_MAX_ALIVE) {
    state._nextSpawnAt = now + 600;
    return;
  }
  state._nextSpawnAt = now + MOB_AUTOSPAWN_MS;
  const cap = crowdForFloor(state.wave);
  if (alive >= cap) return;
  spawnOne(state.wave);
  renderBattlefield();
}

function syncMobPositions() {
  const size = fieldSizeCached();
  const map = state.enemyEls;
  if (!map || !map.size) return;
  const idx = state.enemyByUid || (state.enemyByUid = new Map());
  map.forEach((holder, uid) => {
    const e = idx.get(uid);
    if (!e) return;
    const lx = Math.round(enemyLeftPx(e, size.w) * 10) / 10;
    const lb = enemyLaneBottom(e, size.h);
    if (holder._lx !== lx) { holder._lx = lx; holder.style.left = lx + 'px'; }
    if (holder._lb !== lb) { holder._lb = lb; holder.style.bottom = lb + 'px'; }
    const zi = String(10 + Math.round((1 - (e.lane || 0)) * 100) + Math.round(e.x * 10));
    if (holder._zi !== zi) { holder._zi = zi; holder.style.zIndex = zi; }
  });
}

function startMarch() {
  if (state.marchRaf) return;
  state.marchLast = performance.now();
  state.marchRaf = requestAnimationFrame(marchField);
}

function stopMarch() {
  if (state.marchRaf) cancelAnimationFrame(state.marchRaf);
  state.marchRaf = 0;
}

function applySceneTheme(zone) {
  const bf = els.battlefield || document.getElementById('battlefield');
  if (bf) bf.dataset.theme = zone.theme;
}

function renderScene(zone) {
  applySceneTheme(zone);
}
function renderSkillBar() {
  els.skillSlotRow.innerHTML = '';
  if (!state.skillsOwned.length) {
    els.skillSlotRow.innerHTML = '<span class="skill-empty">通关关卡可习得主动技能</span>';
    return;
  }
  state.skillsOwned.forEach(id => {
    const sk = skillDef2(id);
    if (!sk) return;
    const btn = document.createElement('button');
    btn.className = 'skill-slot' + (state.activeSkill === id ? ' active' : '');
    btn.style.setProperty('--sc', sk.color);
    btn.innerHTML = '<span class="ss-glyph">' + sk.glyph + '</span><span class="ss-name">' + sk.name + '</span>';
    btn.onclick = () => {
      if (isBusy()) return;
      state.activeSkill = state.activeSkill === id ? null : id;
      ensureAudio();
      tone(660, 0.08, 'square', 0.05);
      renderSkillBar();
      render();
    };
    btn.title = sk.desc;
    els.skillSlotRow.appendChild(btn);
  });
}

const HERO_ANIM_LOCK = { until: 0 };

function playHeroAttack() {
  if (hasFreezeSkill()) return;
  HERO_ANIM_LOCK.until = performance.now() + 420;
  setHeroAnim('charging');
  setTimeout(function () { if (performance.now() < HERO_ANIM_LOCK.until) setHeroAnim('strike'); }, 110);
  setTimeout(function () { if (performance.now() < HERO_ANIM_LOCK.until) setHeroAnim('impact'); }, 210);
  setTimeout(function () { setHeroAnim('recover'); }, 320);
  setTimeout(function () { if (performance.now() >= HERO_ANIM_LOCK.until) resetHeroAnim(); }, 430);
}

function playHeroHurt() {
  HERO_ANIM_LOCK.until = performance.now() + 300;
  setHeroAnim('hurt');
  setTimeout(function () { if (performance.now() >= HERO_ANIM_LOCK.until) resetHeroAnim(); }, 310);
}

function resetHeroAnim() {
  setHeroAnim(hasFreezeSkill() ? 'frozen' : 'idle');
}

function heroShootFx() {
  playHeroAttack();
  spawnSlashWave(0, (state.combos || 0) >= 3);
  els.bfHero.classList.remove('shooting');
  void els.bfHero.offsetWidth;
  els.bfHero.classList.add('shooting');
  if (els.bfMuzzle && els.bfHero) {
    const bf = els.battlefield.getBoundingClientRect();
    const hero = els.bfHero.getBoundingClientRect();
    els.bfMuzzle.style.left = (hero.left - bf.left + hero.width * 0.9) + 'px';
    els.bfMuzzle.style.top = (hero.top - bf.top + hero.height * 0.42) + 'px';
    els.bfMuzzle.style.bottom = 'auto';
    els.bfMuzzle.classList.remove('boom');
    void els.bfMuzzle.offsetWidth;
    els.bfMuzzle.classList.add('boom');
  }
  sfxGunshot();
  setTimeout(() => { if (els.bfMuzzle) els.bfMuzzle.classList.remove('boom'); }, 200);
}

function slashArcImg(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = true;
  const cx = w * 0.05, cy = h * 0.5;
  const R = w * 0.55;
  const span = 0.92;
  const steps = 36;
  const thick = h * 0.20;
  const outer = [], inner = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = -span + 2 * span * t;
    const wgt = Math.pow(Math.sin(Math.PI * t), 0.85);
    const x = cx + Math.cos(a) * R;
    const y = cy + Math.sin(a) * R;
    const ang = Math.atan2(y - cy, x - cx);
    const half = thick * wgt / 2;
    outer.push({ x: x + Math.cos(ang) * half, y: y + Math.sin(ang) * half });
    inner.push({ x: x - Math.cos(ang) * half, y: y - Math.sin(ang) * half });
  }
  g.beginPath();
  outer.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
  for (let i = inner.length - 1; i >= 0; i--) g.lineTo(inner[i].x, inner[i].y);
  g.closePath();
  g.fillStyle = 'rgba(232,249,255,0.80)';
  g.fill();
  g.beginPath();
  outer.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
  g.lineWidth = 3;
  g.strokeStyle = 'rgba(255,255,255,1)';
  g.stroke();
  g.beginPath();
  inner.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
  g.lineWidth = 2;
  g.strokeStyle = 'rgba(130,210,255,0.94)';
  g.stroke();
  return c.toDataURL();
}

function spawnSlashWave(angle, big) {
  if (!els.battlefield) return;
  const bf = els.battlefield.getBoundingClientRect();
  const hero = els.bfHero.getBoundingClientRect();
  const w = Math.round(bf.width * (big ? 0.62 : 0.52));
  const h = Math.round(bf.height * (big ? 0.62 : 0.52));
  const img = document.createElement('img');
  img.className = 'slash-arc';
  img.src = slashArcImg(w, h);
  img.style.width = w + 'px';
  img.style.height = h + 'px';
  img.style.left = (hero.left - bf.left - w * 0.05 + hero.width * 0.35) + 'px';
  img.style.top = (hero.top - bf.top + hero.height * 0.42 - h * 0.5) + 'px';
  img.style.filter = 'drop-shadow(0 0 7px rgba(170,228,255,0.95))';
  img.style.imageRendering = 'auto';
  els.bfDamage.appendChild(img);
  spawnSlashShards(bf, hero, big);
  setTimeout(() => img.remove(), 260);
}

function spawnSlashShards(bf, hero, big) {
  const n = big ? 7 : 5;
  for (let i = 0; i < n; i++) {
    const sh = document.createElement('i');
    sh.className = 'slash-shard';
    const hx = hero.right - bf.left - 4;
    const hy = hero.top - bf.top + hero.height * 0.40;
    sh.style.left = hx + 'px';
    sh.style.top = hy + 'px';
    const ang = -0.5 + (i / (n - 1)) * 1.0;
    const dist = 26 + Math.random() * 40 + (big ? 16 : 0);
    sh.style.setProperty('--sx', Math.cos(ang) * dist + 'px');
    sh.style.setProperty('--sy', Math.sin(ang) * dist * 0.75 + 'px');
    sh.style.animationDelay = (i * 14) + 'ms';
    sh.style.width = (big ? 14 : 11) + 'px';
    els.bfDamage.appendChild(sh);
    setTimeout(() => sh.remove(), 320);
  }
}

function hitStopFrame(big) {
  if (!els.battlefield) return;
  const f = document.createElement('div');
  f.className = 'hitstop-flash';
  els.bfDamage.appendChild(f);
  setTimeout(() => f.remove(), 150);
  const freezeUntil = performance.now() + (big ? 80 : 55);
  state._hitstopUntil = freezeUntil;
}

function spawnProjectile(targetEl, hit) {
  const bf = els.battlefield.getBoundingClientRect();
  const hero = els.bfHero.getBoundingClientRect();
  const p = document.createElement('span');
  p.className = 'projectile' + (hit ? ' hit' : ' miss');
  const sx = hero.right - bf.left - 8;
  const sy = hero.top - bf.top + hero.height * 0.42;
  p.style.left = sx + 'px';
  p.style.top = sy + 'px';
  let tx = bf.width * 0.8, ty = sy;
  if (targetEl) {
    const t = targetEl.getBoundingClientRect();
    tx = t.left - bf.left + t.width / 2;
    ty = t.top - bf.top + t.height / 2;
  }
  p.style.setProperty('--dx', (tx - sx) + 'px');
  p.style.setProperty('--dy', (ty - sy) + 'px');
  els.bfProjectiles.appendChild(p);
  setTimeout(() => p.remove(), 420);
}

function showDamage(amount, crit, targetEl) {
  const node = document.createElement('span');
  const strong = amount >= 12;
  node.className = 'dmg-num' + (crit ? ' crit' : '') + (!crit && strong ? ' strong' : '');
  node.textContent = '-' + Math.max(1, Math.round(amount));
  let left = 50 + (Math.random() * 16 - 8);
  if (targetEl && els.battlefield) {
    const bf = els.battlefield.getBoundingClientRect();
    const t = targetEl.getBoundingClientRect();
    left = ((t.left + t.width / 2 - bf.left) / bf.width) * 100;
  }
  node.style.left = left + '%';
  hitStopFrame(crit || strong);
  if (crit) sfxCrit();
  els.bfDamage.appendChild(node);
  spawnHitSparks(targetEl, crit ? 8 : strong ? 6 : 3);
  setTimeout(() => node.remove(), 800);
}

function spawnHitSparks(targetEl, count) {
  if (!targetEl || !els.battlefield) return;
  const bf = els.battlefield.getBoundingClientRect();
  const t = targetEl.getBoundingClientRect();
  const cx = t.left - bf.left + t.width / 2;
  const cy = t.top - bf.top + t.height / 2;
  for (let i = 0; i < (count || 4); i++) {
    const sp = document.createElement('i');
    sp.className = 'hit-spark';
    sp.style.left = cx + 'px';
    sp.style.top = cy + 'px';
    const ang = Math.random() * Math.PI * 2;
    const dist = 18 + Math.random() * 26;
    sp.style.setProperty('--sx', Math.cos(ang) * dist + 'px');
    sp.style.setProperty('--sy', Math.sin(ang) * dist + 'px');
    els.bfDamage.appendChild(sp);
    setTimeout(() => sp.remove(), 440);
  }
}

function enemyHitAnim(targetEl) {
  if (!targetEl) return;
  targetEl.classList.remove('shake');
  void targetEl.offsetWidth;
  targetEl.classList.add('shake');
}

function enemyDieFx(targetEl, uid, streak) {
  if (!targetEl) return;
  const bf = els.battlefield.getBoundingClientRect();
  const t = targetEl.getBoundingClientRect();
  const ghost = document.createElement('div');
  ghost.className = 'death-ghost bf-enemy dying';
  ghost.style.position = 'absolute';
  ghost.style.left = (t.left - bf.left + t.width / 2) + 'px';
  ghost.style.top = (t.top - bf.top) + 'px';
  ghost.style.bottom = 'auto';
  ghost.style.transform = 'translateX(-50%)';
  ghost.style.zIndex = 120;
  const wrap = targetEl.querySelector('.enemy-wrap');
  if (wrap) ghost.appendChild(wrap.cloneNode(true));
  els.bfDamage.appendChild(ghost);
  spawnDeathPartiles(targetEl);
  sfxEnemyDie();
  if (streak && streak >= 3) shakeScreen(0.8 + Math.min(0.8, streak * 0.1));
  setTimeout(() => ghost.remove(), 560);
}

function spawnDeathPartiles(targetEl) {
  const bf = els.battlefield.getBoundingClientRect();
  const t = targetEl.getBoundingClientRect();
  const cx = t.left - bf.left + t.width / 2;
  const cy = t.top - bf.top + t.height / 2;
  const colors = ['#ffe27a', '#ff6b6b', '#ffffff', '#7fe0ff'];
  for (let i = 0; i < 9; i++) {
    const bit = document.createElement('i');
    bit.className = 'death-bit';
    bit.style.left = cx + 'px';
    bit.style.top = cy + 'px';
    bit.style.background = colors[Math.floor(Math.random() * colors.length)];
    const ang = (Math.PI * 2 * i) / 9 + Math.random() * 0.5;
    const dist = 18 + Math.random() * 26;
    bit.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
    bit.style.setProperty('--dy', (Math.sin(ang) * dist - 14) + 'px');
    els.bfDamage.appendChild(bit);
    setTimeout(() => bit.remove(), 560);
  }
}

function armorReduction() {
  const a = Math.max(0, state.heroArmor);
  return Math.min(0.75, a * 0.1 + upgradeArmorBonus());
}

function heroTakesHit(amount) {
  playHeroHurt();
  if (hasFreezeSkill()) { renderBattlefield(); return; }
  const extraArmor = hasRelic('aegis') ? 0.18 : 0;
  const reduced = Math.max(1, Math.round(amount * (1 - Math.min(0.9, armorReduction() + extraArmor))));
  if (hasRelic('thorns') && amount > 0 && state.enemies.length) {
    const front = state.enemies[0];
    const deflect = Math.max(1, Math.round(amount * 0.3));
    front.hp -= deflect;
    if (front.hp <= 0) {
      const holder = els.bfEnemies.querySelector('[data-uid="' + front.uid + '"]');
      enemyDieFx(holder, front.uid, 1);
      state.enemies = state.enemies.filter(o => o.uid !== front.uid);
      state.enemyEls.delete(front.uid);
      if (holder && holder.parentNode) holder.parentNode.removeChild(holder);
      state.kills = (state.kills || 0) + 1;
    }
  }
  state.heroHp = Math.max(0, state.heroHp - reduced);
  if (state.heroArmor > 0) state.heroArmor = Math.max(0, state.heroArmor - 1);
  els.bfHero.classList.remove('hurt');
  void els.bfHero.offsetWidth;
  els.bfHero.classList.add('hurt');
  sfxHurt();
  showDamage(reduced, false, els.bfHero);
  if (state.heroHp <= 0) {
    state.heroHp = state.heroHpMax;
    state.heroArmor = heroArmorCap();
    state.heroBreaks = (state.heroBreaks || 0) + 1;
    state.combos = 0;
    shakeScreen(1.4);
    flashSweep('danger');
    const fineRate = Math.max(0.02, 0.06 - state.wave * 0.002);
    const fine = Math.min(state.gold, Math.round(state.gold * fineRate) + 5);
    if (fine > 0) {
      state.gold -= fine;
      floatGold(els.goldVal, -fine);
      bump(els.goldVal);
    }
    showToast('生命耗尽 · 重整旗鼓 · 损失 ' + fine + ' 金币', 'danger');
    sfxHurt();
  }
  renderBattlefield();
  render();
}

function heroArmorCap() {
  return 3 + pickCount('armor') * 2 + (state.boughtArmor || 0) + (state.upgrades && state.upgrades.armor ? (state.upgrades.armor || 0) : 0);
}

function buildStrips() {
  els.reels.forEach(strip => {
    strip.innerHTML = [];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < REPEAT; i++) {
      SLOT_SYMBOLS.forEach(sym => {
        const cell = document.createElement('div');
        cell.className = 'cell sym-t' + sym.tier;
        cell.innerHTML = slotSymbolHTML(sym);
        frag.appendChild(cell);
      });
    }
    strip.appendChild(frag);
    const startIdx = BASE_INDEX + els.reels.indexOf(strip) * 2;
    strip.style.transform = 'translateY(' + (-startIdx * CELL_HEIGHT) + 'px)';
    markVisibleCells(strip, startIdx);
  });
}

function markVisibleCells(strip, centerIdx) {
  const cells = strip.children;
  const lo = Math.floor(centerIdx) - 3;
  const hi = Math.floor(centerIdx) + 3;
  for (let i = 0; i < cells.length; i++) {
    const live = i >= lo && i <= hi;
    if (live !== cells[i]._live) {
      cells[i]._live = live;
      cells[i].classList.toggle('live', live);
    }
  }
}

function swordSlotHTML(sword, extraCls) {
  const r = rarityOf(sword);
  return '<span class="sword-slot ' + sword.cls + ' sh-' + sword.shape + ' rar-' + r.key +
      (extraCls ? ' ' + extraCls : '') + '">' +
    '<i class="sw-aura"></i>' +
    '<i class="sw-blade"></i>' +
    '<i class="sw-edge"></i>' +
    '<i class="sw-fuller"></i>' +
    '<i class="sw-guard"></i>' +
    '<i class="sw-guard-w"></i>' +
    '<i class="sw-grip"></i>' +
    '<i class="sw-pommel"></i>' +
    '<i class="sw-gem"></i>' +
    '<i class="sw-spark s1"></i><i class="sw-spark s2"></i>' +
    '</span>';
}

const SYM_ICON = {
  coin:    '<i class="sy-disc"></i><i class="sy-rim"></i><i class="sy-mark">c</i>',
  silver:  '<i class="sy-disc"></i><i class="sy-rim"></i><i class="sy-mark">S</i>',
  gold:    '<i class="sy-disc"></i><i class="sy-rim"></i><i class="sy-mark">$</i>',
  bag:     '<i class="sy-bag"></i><i class="sy-bag-tie"></i><i class="sy-mark sm">$</i>',
  gem:     '<i class="sy-gem"></i><i class="sy-gem-shine"></i>',
  crown:   '<i class="sy-crown"></i><i class="sy-crown-gem"></i>',
  seven:   '<i class="sy-seven">7</i>',
  diamond: '<i class="sy-dia"></i><i class="sy-dia-shine"></i>'
};

function slotSymbolHTML(sym, extraCls) {
  const bg = 'background:linear-gradient(165deg,' + sym.c1 + ',' + sym.c2 + ')';
  return '<span class="slot-sym' + (extraCls ? ' ' + extraCls : '') + '">' +
    '<i class="slot-bg"' + ' style="' + bg + '"' + '></i>' +
    '<i class="slot-face">' + (SYM_ICON[sym.id] || '') + '</i>' +
    '<i class="slot-shine"></i>' +
    '</span>';
}

function renderPaytable() {
  if (!els.paytable) return;
  els.paytable.innerHTML = SLOT_SYMBOLS.map(sym =>
    '<li class="sym-row sym-t' + sym.tier + '">' +
      slotSymbolHTML(sym, 'mini') +
      '<span class="name">' + sym.name +
        '<em class="rar-tag" style="color:' + sym.c1 + '">' + '倍率 x' + sym.pay + '</em>' +
      '</span>' +
      '<span class="mult">' + sym.pay + 'g</span>' +
    '</li>'
  ).join('');
}

function renderArrows() {
  const need = Math.max(1, arrowCount());
  const picks = [];
  while (picks.length < need) {
    const idx = Math.floor(Math.random() * SLOT_SYMBOLS.length);
    if (!picks.includes(idx)) picks.push(idx);
  }
  state.arrows = picks;
}

function renderBuild() {
  const chips = state.draftPicks.map(p => {
    const cls = p.type === 'legendary' ? 'legendary' : p.type === 'rare' ? 'rare' : '';
    return '<li class="' + cls + '"><span class="bl-glyph">' + p.glyph + '</span>' + p.name + (p.count > 1 ? ' ×' + p.count : '') + '</li>';
  });
  if (!chips.length) chips.push('<li class="empty">尚无构筑 · 通过每层可抽取</li>');
  els.buildList.innerHTML = chips.join('');
}

function renderRelics() {
  const chips = state.relics.map(r => {
    const cls = r.rarity === 'legendary' ? 'legendary' : r.rarity === 'rare' ? 'rare' : '';
    const school = SCHOOLS[r.id];
    const tag = school ? '<em class="rl-school s-' + school.key + '">' + school.name + '</em>' : '';
    return '<li class="' + cls + '" title="' + r.desc + '">' +
      '<span class="rl-glyph">' + r.glyph + '</span>' +
      '<span class="rl-name">' + r.name + '</span>' + tag + '</li>';
  });
  if (!chips.length) chips.push('<li class="empty">暂无遗物</li>');
  els.relicList.innerHTML = chips.join('');
}

function renderUpgrades() {
  if (els.upgradeGoldVal) els.upgradeGoldVal.textContent = state.gold;
  if (!els.upgradeGrid) return;
  const gold = state.gold;
  els.upgradeGrid.innerHTML = '';
  UPGRADES.forEach(u => {
    const lv = upgradeLevel(u.id);
    const cost = upgradeCost(u.id);
    const afford = gold >= cost;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'up-card' + (afford ? '' : ' cant') + (u.id === 'luck' ? ' luck' : '');
    card.innerHTML =
      '<span class="up-glyph">' + u.glyph + '</span>' +
      '<span class="up-body">' +
        '<span class="up-head"><span class="up-name">' + u.name + '</span><span class="up-lv">Lv.' + lv + '</span></span>' +
        '<span class="up-desc">' + u.desc + '</span>' +
      '</span>' +
      '<span class="up-cost">' + cost + '</span>';
    card.onclick = () => { ensureAudio(); buyUpgrade(u.id); };
    els.upgradeGrid.appendChild(card);
  });
}

function isBusy() {
  if (state.spinning || !state.running) return true;
  return !!(state.pausedForModal && state.pausedForModal());
}

function render() {
  const pct = Math.min(100, Math.max(0, Math.floor((state.kills / Math.max(1, state.killGoal)) * 100)));
  els.floorVal.textContent = '第 ' + (state.wave + 1) + ' 波';
  els.chipsVal.textContent = Math.round(state.chips);
  els.goalVal.textContent = state.kills + '/' + state.killGoal;
  els.goldVal.textContent = state.gold;
  els.progressFill.style.width = pct + '%';
  els.progressFill.classList.toggle('full', pct >= 100);
  els.comboFill.style.width = Math.min(100, (state.combos / Math.max(1, comboCap())) * 100) + '%';
  els.comboFill.classList.toggle('hot', state.combos >= 4);
  els.comboVal.textContent = 'x' + comboMult().toFixed(2);
  els.heatVal.textContent = 'x' + state.heat.toFixed(2);
  els.heatVal.classList.toggle('hot', state.heat >= 2);
  els.heatUp.disabled = isBusy() || state.heat >= heatCap();
  els.heatDown.disabled = isBusy() || state.heat <= 1;
  els.spinBtn.disabled = isBusy();
  els.autoBtn.disabled = isBusy();
  els.autoBtn.classList.toggle('running', state.autoRunning);
  els.autoBtn.querySelector('.btn-label').textContent = state.autoRunning ? '自动转动中…' : '自动转动轮盘';
  if (els.skillGoldVal) els.skillGoldVal.textContent = state.gold;
  if (els.tpVal) els.tpVal.textContent = save.tp;
  if (!isBusy()) {
    const arrowText = state.arrows.map(i => SYMBOLS[i].glyph).join(' ');
    els.message.textContent = currentZone().name + ' · 第 ' + (state.wave + 1) + '/' + FINAL_WAVE + ' 波 · 击杀 ' + state.kills + '/' + state.killGoal + ' · 箭位 ' + arrowText + ' · 危险度 ×' + state.heat.toFixed(2);
  }
}

function bump(el) {
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

function showToast(text, cls) {
  els.toast.textContent = text;
  els.toast.className = 'toast show' + (cls ? ' ' + cls : '');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove('show'), 1500);
}

function launchConfetti(count) {
  count = count || 60;
  const colors = ['#f6c445', '#ff3d81', '#35e3ff', '#8b5cf6', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const bit = document.createElement('i');
    bit.style.left = Math.random() * 100 + '%';
    bit.style.background = colors[Math.floor(Math.random() * colors.length)];
    bit.style.animationDuration = (1.2 + Math.random() * 1.1) + 's';
    bit.style.animationDelay = (Math.random() * 0.35) + 's';
    els.confetti.appendChild(bit);
  }
  setTimeout(() => { els.confetti.innerHTML = ''; }, 2400);
}

function goldRain(count) {
  const colors = ['#f6c445', '#ffd97a', '#ffb52e', '#fff3c4'];
  for (let i = 0; i < count; i++) {
    const coin = document.createElement('span');
    coin.className = 'coin';
    coin.style.left = Math.random() * 100 + '%';
    coin.style.background = 'radial-gradient(circle at 35% 30%, ' + colors[Math.floor(Math.random() * colors.length)] + ', #b8860b 75%)';
    coin.style.animationDuration = (0.9 + Math.random() * 0.9) + 's';
    coin.style.animationDelay = (Math.random() * 0.3) + 's';
    coin.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
    els.goldRain.appendChild(coin);
  }
  setTimeout(() => { els.goldRain.innerHTML = ''; }, 2200);
}

function flashSweep(mode) {
  els.flashSweep.className = 'flash-sweep ' + (mode || 'gold');
  void els.flashSweep.offsetWidth;
  els.flashSweep.classList.add('go');
}

function chipStream(text, cls) {
  const node = document.createElement('span');
  node.className = (cls || '');
  node.textContent = text;
  node.style.left = (42 + Math.random() * 16) + '%';
  node.style.top = (30 + Math.random() * 20) + '%';
  els.chipStream.appendChild(node);
  setTimeout(() => { node.remove(); }, 1000);
}

function floatGold(el, amount) {
  const rect = el.getBoundingClientRect();
  const node = document.createElement('span');
  node.className = 'big' + (amount < 0 ? ' loss' : '');
  node.textContent = (amount > 0 ? '+' : '') + amount;
  node.style.position = 'fixed';
  node.style.left = (rect.left + rect.width / 2 - 12) + 'px';
  node.style.top = (rect.top - 6) + 'px';
  node.style.fontSize = '16px';
  node.style.fontWeight = '900';
  node.style.color = amount < 0 ? '#ff6b6b' : '#ffd93d';
  node.style.textShadow = '2px 2px 0 #000';
  node.style.zIndex = '10001';
  node.style.pointerEvents = 'none';
  node.style.transition = 'transform 0.8s steps(8), opacity 0.8s';
  document.body.appendChild(node);
  requestAnimationFrame(() => {
    node.style.transform = 'translateY(-42px)';
    node.style.opacity = '0';
  });
  setTimeout(() => { node.remove(); }, 900);
}

function spinReel(index, targetSymbol, delayMs, speedK) {
  return new Promise(resolve => {
    const strip = els.reels[index];
    const total = SYMBOLS.length;
    const cycles = speedK ? 2 + Math.random() : 3 + Math.random() * 2;
    const target = BASE_INDEX + Math.round(cycles * total) + targetSymbol;
    const back = Math.round((4 + Math.random() * 2) * total);
    const from = Math.max(2, target - back);
    const distance = target - from;
    const duration = (1560 + index * 185) * (speedK || 1);
    const startTime = performance.now() + delayMs;
    strip.style.transform = 'translateY(' + (-from * CELL_HEIGHT) + 'px)';
    markVisibleCells(strip, from);

    let lastTick = 0;
    let lastVis = -1;
    function frame(now) {
      const elapsed = now - startTime;
      if (elapsed < 0) { requestAnimationFrame(frame); return; }
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const pos = from + distance * eased;
      strip.style.transform = 'translateY(' + (-pos * CELL_HEIGHT) + 'px)';
      const vis = Math.floor(pos);
      if (vis !== lastVis) { lastVis = vis; markVisibleCells(strip, vis); }
      if (now - lastTick > 75 && t < 0.9) { lastTick = now; sfxTick(); }
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        strip.style.transform = 'translateY(' + (-target * CELL_HEIGHT) + 'px)';
        markVisibleCells(strip, target);
        sfxReelStop();
        resolve();
      }
    }
    requestAnimationFrame(frame);
  });
}

function rollSymbol() {
  return rollSymbolIndex();
}

function bestColumnRoll(arrows) {
  let best = rollSymbol();
  let tries = 0;
  while (!arrows.includes(best) && tries < 80) { best = rollSymbol(); tries++; }
  return best;
}

function resolveColumns(arrows) {
  const columns = new Array(REEL_COUNT).fill(0).map(() => rollSymbol());

  const nudge = passive().instinct + (hasPick('instinct') ? 0.12 * pickCount('instinct') : 0);
  if (nudge) {
    for (let i = 0; i < REEL_COUNT; i++) {
      if (Math.random() < nudge) {
        const alt = rollSymbol();
        if (arrows.includes(alt)) columns[i] = alt;
      }
    }
  }

  const ins = 1 + passive().steady + (hasRelic('lens') ? 1 : 0) + pickCount('steady');
  for (let k = 0; k < ins && k < REEL_COUNT; k++) {
    if (Math.random() < 0.28) {
      const idx = Math.floor(Math.random() * REEL_COUNT);
      if (!arrows.includes(columns[idx])) columns[idx] = bestColumnRoll(arrows);
    }
  }

  return columns;
}

function scoreHit(symbolIndex) {
  const sym = SYMBOLS[symbolIndex];
  let value = 10 + sym.pay * 4 + state.wave * 1.1;
  const bonusStack = 0.5 * pickCount('bonus') + 2 * passive().bonusSym;
  if (sym.tier >= 5 && bonusStack > 0) value = Math.round(value * (1 + bonusStack));
  value += 2 * pickCount('lucky');
  if (hasPick('frost')) value *= Math.pow(2, pickCount('frost'));
  value *= 1 + passive().dmg + Math.floor(state.wave / 4) * 0.14 + upgradeLuck();
  value *= 1 + Math.pow(state.wave, 1.02) * 0.052;
  if (hasRelic('clover')) value *= 1.1;
  value *= 1 + (save.slotLevel || 0) * 0.08;
  value = Math.round(value * upgradeAtkMult() * (save.weaponMul || 1));
  return Math.round(value);
}

function evaluate(results, arrows) {
  const hits = [];
  results.forEach((r, i) => { if (arrows.includes(r)) hits.push(i); });
  return { hits, count: hits.length };
}

function swordMatch(results, arrows) {
  const hitIds = [];
  results.forEach(r => { if (arrows.includes(r)) hitIds.push(r); });
  if (hitIds.length < 4) return null;
  const counts = {};
  hitIds.forEach(id => { counts[id] = (counts[id] || 0) + 1; });
  let best = null;
  Object.keys(counts).forEach(key => {
    if (counts[key] >= 4 && (!best || counts[key] > best.count)) {
      best = { index: Number(key), sword: SLOT_SYMBOLS[Number(key)], count: counts[key] };
    }
  });
  return best;
}

function outcomeName(hits) {
  if (hits >= 5) return '五剑齐发';
  if (hits === 4) return '四剑连斩';
  if (hits === 3) return '三剑同鸣';
  if (hits === 2) return '双刃交错';
  if (hits === 1) return '单剑突刺';
  return '';
}

function zoneGoldMult() {
  const round = zoneRoundFor(state.wave);
  return 1 + Math.pow(round, 0.9) * 0.45;
}

function waveGoldMult() {
  return 1 + Math.pow(state.wave, 0.78) * 0.075;
}

function goldGainFor(hits, isJackpot) {
  let base = 0;
  if (hits === 1) base = 1;
  else if (hits === 2) base = 1.8;
  else if (hits === 3) base = 4;
  else if (hits === 4) base = 9;
  else if (hits >= 5) base = 18;
  let coin = 0;
  if (base > 0) {
    coin = base * zoneGoldMult() * waveGoldMult();
    if (Math.random() < 0.14) coin += 0.4;
    if (hasRelic('coinpurse') && Math.random() < 0.25) coin += 0.5;
    coin += passive().luckGold * (hits >= 3 ? 0.5 : 0);
    if (isJackpot) coin += 1 + pickCount('jackpot') * 1.2;
    coin *= (0.55 + passive().goldMul * 0.45) * heatMult() * upgradeGoldMult();
    if (hasRelic('mint')) coin *= 1.45;
  }
  return Math.round(coin);
}

function awardGold(amount, quiet) {
  if (amount <= 0) return;
  state.gold += amount;
  if (!quiet) {
    floatGold(els.goldVal, amount);
    sfxCoin();
  }
  state._forgeDirty = true;
  if (els.upgradeGrid && !state.spinning) renderUpgrades();
}

function computeShot(results, arrows) {
  const outcome = evaluate(results, arrows);
  const hits = outcome.count;
  let damage = 0;
  let crit = false;
  outcome.hits.forEach(i => { damage += scoreHit(results[i]); });
  let jackpot = false;
  if (hits >= REEL_COUNT) {
    jackpot = true;
    damage = Math.round(damage * (1 + pickCount('surekill') + passive().jackpot + (hasRelic('crown') ? 0.6 : 0)));
  } else if (hits >= 3) {
    damage = Math.round(damage * (1 + passive().jackpot));
  }
  if (hasRelic('bloodedge') && hits > 0) {
    damage = Math.round(damage * (1 + Math.floor(state.combos / 10) * 0.08));
  }
  if (hasRelic('warhammer') && hits > 0 && Math.random() < 0.25) {
    damage = Math.round(damage * 2.2);
    crit = true;
  }
  damage = Math.round(damage * comboMult() * heatMult() * currentBet().dmgMult);
  if (hasRelic('mint')) damage = Math.round(damage * 0.9);

  const sk = state.activeSkill ? skillDef2(state.activeSkill) : null;
  if (sk && hits > 0) {
    if (sk.mult) damage = Math.round(damage * sk.mult);
    if (sk.extra) damage = Math.round(damage * (1 + sk.extra * 0.5));
    if (sk.crit && Math.random() < 0.25) { damage *= sk.crit; crit = true; }
  }

  const sameSword = swordMatch(results, arrows);
  if (sameSword) {
    const rk = rarityRank(sameSword.sword);
    damage = Math.round(damage * (1 + rk * 0.22 + (sameSword.count >= 5 ? 0.5 : 0)));
  }
  const gain = hits > 0 ? goldGainFor(hits, jackpot) : 0;
  return { hits, damage, gain, jackpot, crit, name: outcomeName(hits), sameSword };
}

function applyShot(shot, opts) {
  opts = opts || {};
  const silent = !!opts.silent;
  let killed = 0;

  if (shot.hits > 0) {
    const comboGain = shot.hits * (hasRelic('focus') ? 2 : 1);
    state.combos = Math.min(comboCap(), state.combos + comboGain);
    state.maxCombos = Math.max(state.maxCombos, state.combos);

    const sk = state.activeSkill ? skillDef2(state.activeSkill) : null;
    if (sk) {
      if (sk.dot) state.enemyDot += sk.dot;
      if (sk.leech) state.heroArmor += sk.leech;
    }

    if (shot.gain > 0) awardGold(shot.gain);
    state.chips += shot.hits;

    heroShootFx();

    let dmg = shot.damage;
    const killedThisShot = [];
    let hitCount = 0;
    const bossTarget = state.enemies.find(en => en.boss);
    if (bossTarget) {
      const dealt = Math.min(Math.max(1, Math.round(dmg * 0.5)), bossTarget.hp);
      bossTarget.hp -= dealt;
      dmg -= dealt;
      const holder = els.bfEnemies.querySelector('[data-uid="' + bossTarget.uid + '"]');
      if (!silent) {
        spawnProjectile(holder, true);
        if (holder) enemyHitAnim(holder);
        showDamage(dealt, shot.crit, holder);
        sfxHit();
      }
      if (bossTarget.hp <= 0) {
        killed++;
        state.kills++;
        killedThisShot.push({ uid: bossTarget.uid, holder, killStreak: 1 });
        awardGold(Math.round((6 + state.wave * 0.5) * (0.55 + passive().goldMul * 0.45) * heatMult()));
        onBossKilled(bossTarget);
        enemyDieFx(holder, bossTarget.uid, 1);
        state.enemies.splice(state.enemies.indexOf(bossTarget), 1);
      }
      renderBattlefieldLight();
    }
    while (dmg > 0 && state.enemies.length > 0 && hitCount < 24) {
      let targetIndex = -1;
      let lowest = Infinity;
      for (let i = 0; i < state.enemies.length; i++) {
        const pick = state.enemies[i];
        if (pick.boss) continue;
        if (pick.hp < lowest) { lowest = pick.hp; targetIndex = i; }
      }
      if (targetIndex < 0) targetIndex = state.enemies.findIndex(pick => pick.boss);
      if (targetIndex < 0) targetIndex = 0;
      let e = state.enemies[targetIndex];
      if (!e) break;
      const dealt = Math.min(dmg, e.hp);
      e.hp -= dealt;
      dmg -= dealt;
      hitCount++;
      const holder = els.bfEnemies.querySelector('[data-uid="' + e.uid + '"]');
      {
        spawnProjectile(holder, true);
        if (holder) enemyHitAnim(holder);
        showDamage(dealt, shot.crit, holder);
        sfxHit();
      }
      if (e.hp <= 0) {
        killed++;
        state.kills++;
        state.killStreak = (Date.now() - state.lastKillAt < 2600) ? state.killStreak + 1 : 1;
        state.lastKillAt = Date.now();
        killedThisShot.push({ uid: e.uid, holder, killStreak: state.killStreak });
        const drop = Math.round((0.6 + state.wave * 0.035) * (0.55 + passive().goldMul * 0.45) * heatMult() * (1 + Math.min(0.5, state.killStreak * 0.04)));
        awardGold(drop);
        if (e.boss) onBossKilled(e);
        enemyDieFx(holder, e.uid, state.killStreak);
        state.enemies.splice(targetIndex, 1);
        renderBattlefieldLight();
        targetIndex = 0;
      }
    }

    if (killedThisShot.length >= 2) {
      const n = killedThisShot.length;
      showKillBanner(n, state.killStreak);
      sfxMultiKill(n);
      if (n >= 3) shakeScreen(0.6 + Math.min(0.5, n * 0.12));
      flashSweep(n >= 4 ? 'jackpot' : 'gold');
      goldRain(8 + n * 6);
    }

    if (!silent) renderBattlefieldLight();

    if (!silent) {
      chipStream('+' + shot.damage, shot.jackpot ? 'jackpot' : shot.hits >= 3 ? 'big' : '');
      if (shot.jackpot) { flashSweep('jackpot'); goldRain(40); sfxBig(); }
      else if (shot.hits >= 3) { flashSweep('gold'); goldRain(16); sfxBig(); }
    }
  } else {
    state.combos = hasPick('needle') ? Math.floor(state.combos / 2) : 0;
    const lostBet = betCost();
    if (lostBet > 0) {
      const loss = Math.min(state.gold, lostBet);
      if (loss > 0) {
        state.gold -= loss;
        shot.loss = loss;
        if (!silent) {
          floatGold(els.goldVal, -loss);
          bump(els.goldVal);
          showToast('押注落空 · 金币 −' + loss, 'danger');
        }
        renderBetRow();
        renderUpgrades();
      }
    }
    const front = state.enemies[0];
    const frontEl = front ? els.bfEnemies.querySelector('[data-uid="' + front.uid + '"]') : null;
    spawnProjectile(frontEl, false);
    if (frontEl) {
      frontEl.classList.remove('lunge');
      void frontEl.offsetWidth;
      frontEl.classList.add('lunge');
    }
    heroTakesHit(1);
    if (state.enemyDot > 0 && state.enemies.length) {
      const e = state.enemies[0];
      e.hp -= state.enemyDot;
      state.enemyDot = 0;
      if (e.hp <= 0) {
        state.kills++;
        const holder = els.bfEnemies.querySelector('[data-uid="' + e.uid + '"]');
        enemyDieFx(holder, e.uid, 0);
        state.enemies.splice(0, 1);
        renderBattlefieldLight();
      }
    }
  }

  const now = performance.now();
  if (state.enemies.length < maxOnField() && now - (state.lastReinforce || 0) > 260) {
    state.lastReinforce = now;
    spawnOne(state.wave);
    spawnOne(state.wave);
    if (state.wave >= 5) spawnOne(state.wave);
  }
  renderBattlefieldLight();

  const bossAlive = isBossWave(state.wave) && state.enemies.some(e => e.boss);
  if (state.kills >= state.killGoal && !bossAlive) advanceWave(silent);

  return killed;
}

const FINAL_WAVE = 60;

const MERCHANT_KEY = 'lucky_loop_merchant_state_v1';
const RUN_KEY = 'lucky_loop_run_id_v1';

function currentRunId() {
  try {
    let id = localStorage.getItem(RUN_KEY);
    if (!id) {
      id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      localStorage.setItem(RUN_KEY, id);
    }
    return id;
  } catch (e) {
    return 'r' + Date.now().toString(36);
  }
}

function rotateRunId() {
  try {
    const id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    localStorage.setItem(RUN_KEY, id);
    return id;
  } catch (e) {
    return 'r' + Date.now().toString(36);
  }
}
const CAMP_INTERVAL = 5;

function isCampfireWave(wave) {
  return wave > 0 && wave % CAMP_INTERVAL === 0 && !isBossWave(wave);
}

function pushMerchantState() {
  try {
    let prev = {};
    try { prev = JSON.parse(localStorage.getItem(MERCHANT_KEY) || '{}'); } catch (e) {}
    const st = Object.assign({}, prev, {
      gold: state.gold,
      hp: state.heroHp,
      hpMax: state.heroHpMax,
      armor: state.heroArmor,
      boughtArmor: state.boughtArmor || 0,
      relics: (state.relics || []).map(r => r.id),
      wave: state.wave,
      runId: state.runId
    });
    localStorage.setItem(MERCHANT_KEY, JSON.stringify(st));
  } catch (e) {}
}

function pullMerchantState() {
  try {
    const raw = localStorage.getItem(MERCHANT_KEY);
    if (!raw) return;
    const st = JSON.parse(raw);
    if (st.runId !== state.runId) return;
    if (typeof st.gold === 'number') state.gold = Math.max(0, st.gold);
    if (typeof st.hpMax === 'number') state.heroHpMax = Math.max(50, st.hpMax);
    if (typeof st.hp === 'number') state.heroHp = Math.min(state.heroHpMax, Math.max(1, st.hp));
    if (typeof st.boughtArmor === 'number') {
      state.boughtArmor = Math.max(0, st.boughtArmor);
      state.heroArmor = heroArmorCap();
    }
    if (Array.isArray(st.relics)) {
      st.relics.forEach(id => {
        const r = RELICS.find(o => o.id === id);
        if (r && !state.relics.some(o => o.id === id)) state.relics.push(r);
      });
      renderRelics();
    }
    if (st.gameSwords) {
      save.unlockedSwords = Object.assign({}, save.unlockedSwords || {}, st.gameSwords);
      persist();
    }
    if (st.weaponMul) { save.weaponMul = st.weaponMul; save.weaponName = st.weaponName || ''; persist(); }
    state._weaponSig = (state._weaponSig || '') + '|' + (st.weaponMul || '');
  } catch (e) {}
}

function openCampfire() {
  if (!els.campfireOverlay) { continueMarching(); return; }
  els.campfireOverlay.classList.add('show');
  spawnCampfireParticles(document.getElementById('campfireParticles'), 26);
  state.awaitingCampfire = true;
  sfxWave();
}

function closeCampfire() {
  if (els.campfireOverlay) els.campfireOverlay.classList.remove('show');
  state.awaitingCampfire = false;
  state.campPending = false;
  if (state.campTimer) { clearTimeout(state.campTimer); state.campTimer = 0; }
}

function continueMarching() {
  pullMerchantState();
  const floorCount = Math.max(crowdForFloor(state.wave), 12);
  while (state.enemies.length < Math.min(floorCount, maxOnField())) spawnOne(state.wave);
  state.lastReinforce = performance.now();
  startMarch();
  renderBattlefield();
  render();
  if (state.waveDeferred) {
    state.waveDeferred = false;
    if (state.kills >= state.killGoal) advanceWave(false);
  }
  if (state.autoRunning) {
    clearTimeout(state.autoSpinTimer);
    state.autoSpinTimer = setTimeout(() => autoSpinLoop(true), 260);
  }
}

function advanceWave(silent) {
  if (state.pausedForModal && state.pausedForModal()) {
    state.waveDeferred = true;
    return;
  }
  if (state.wave >= FINAL_WAVE - 1) {
    endRun(true);
    return;
  }
  state.kills = 0;
  state.prevZoneIndex = zoneIndexFor(state.wave);
  state.wave++;
  state.killGoal = killGoalFor(state.wave);
  state.enemyEls.forEach(el => {
    const left = el.style.left, bottom = el.style.bottom, z = el.style.zIndex;
    els.bfGhosts.appendChild(el);
    el.style.left = left; el.style.bottom = bottom; el.style.zIndex = z;
    el.classList.add('wave-out');
    setTimeout(() => el.remove(), 460);
  });
  state.enemyEls.clear();
  state.enemies.length = 0;
  const count = crowdForFloor(state.wave);
  for (let i = 0; i < count; i++) {
    const e = waveEnemy(state.wave, isBossWave(state.wave) && i > 0);
    e.uid = 'w' + state.wave + '_' + i + '_' + Math.random().toString(36).slice(2, 5);
    e.x = Math.min(SPAWN_X_MAX, SPAWN_X + i * 0.05);
    state.enemies.push(e);
  }
  bumpWave();
  renderBattlefield();
  snapshotRun();
  if (isCampfireWave(state.wave)) {
    state.campPending = true;
    state.awaitingCampfire = true;
    if (state.campTimer) clearTimeout(state.campTimer);
    state.campTimer = setTimeout(() => {
      state.campTimer = 0;
      if (!state.campPending || !state.running) return;
      state.campPending = false;
      openCampfire();
    }, 420);
  }
}

async function spinOnce(silent) {
  if (isBusy()) return;
  if (!state.enemies) state.enemies = [];
  const floorCount = Math.min(maxOnField(), state.wave < 3 ? 18 : 24);
  while (state.enemies.length < floorCount) spawnOne(state.wave);
  renderArrows();
  state.spinning = true;
  els.paylineGlow.classList.remove('win', 'jackpot');
  els.reels.forEach(r => r.classList.remove('hit'));
  render();

  const arrows = state.arrows.slice();
  const results = resolveColumns(arrows);

  await Promise.all(results.map((r, i) => spinReel(i, r, i * (silent ? 80 : 140), silent ? 0.86 : 1)));
  results.forEach((r, i) => { if (arrows.includes(r)) els.reels[i].classList.add('hit'); });

  state.spinsThisFloor++;
  save.totalSpins++;

  const shot = computeShot(results, arrows);
  if (!silent && shot.jackpot) launchConfetti(70);
  if (shot.sameSword) {
    const sym = shot.sameSword.sword;
    const mul = shot.sameSword.count >= 5 ? 2.4 : 1.8;
    shot.damage = Math.round(shot.damage * mul);
    shot.name = sym.name + (shot.sameSword.count >= 5 ? '·五连爆' : '·四连爆');
  }
  if (!silent && shot.hits > 0) {
    if (shot.jackpot || shot.sameSword) {
      jackpotBurst(shot.jackpot ? 'mega' : 'big', shot.damage);
    } else if (shot.hits >= 3) {
      jackpotBurst('big', shot.damage);
    }
  }
  applyShot(shot, { silent });

  state.spinning = false;
  renderUpgrades();
  renderBetRow();
  snapshotRun();

  if (!silent) {
    renderBattlefield();
    if (shot.hits > 0) {
      showToast(shot.name + ' · 伤害 ' + shot.damage + (shot.gain > 0 ? ' · 金币 +' + shot.gain : ''), shot.jackpot ? 'jackpot' : shot.hits >= 3 ? 'big' : '');
      bump(els.chipsVal);
      if (shot.gain > 0) bump(els.goldVal);
    } else {
      els.message.textContent = shot.loss > 0
        ? '未命中 · 押注落空 金币 −' + shot.loss + ' · 敌人反扑'
        : '未命中 · 敌人反扑了一次。';
    }
  } else if (shot.hits === 0 && shot.loss > 0) {
    els.message.textContent = '未命中 · 押注落空 金币 −' + shot.loss;
  }
  if (shot.hits === 0) renderBattlefield();
  if (els.goldVal) els.goldVal.textContent = state.gold;
  render();
  return shot;
}

function resolveAfterFloor() {
  renderBattlefield();
  renderSkillBar();
  render();
}

async function autoSpin(skipAnimation) {
  if (state.autoRunning) {
    stopAutoSpin();
    return;
  }
  if (isBusy()) return;
  if (!state.enemies || !state.enemies.length) refillField();

  state.autoRunning = true;
  state.autoResultMode = false;
  state.autoLeft = AUTO_SPIN_LIMIT;
  render();
  autoSpinLoop(skipAnimation);
}

function autoSpinLoop(fast) {
  if (!state.autoRunning) return;
  if (state.awaitingDraft) {
    autoPickDraft();
    state.autoSpinTimer = setTimeout(() => autoSpinLoop(fast), 220);
    return;
  }
  if (state.awaitingCampfire) {
    state.autoSpinTimer = setTimeout(() => autoSpinLoop(fast), 260);
    return;
  }
  if (state.awaitingEvent) {
    state.autoSpinTimer = setTimeout(() => autoSpinLoop(fast), 220);
    return;
  }
  if (isBusy()) {
    state.autoSpinTimer = setTimeout(() => autoSpinLoop(fast), 200);
    return;
  }
  spinOnce(true).then(() => {
    if (!state.autoRunning) return;
    state.autoSpinTimer = setTimeout(() => autoSpinLoop(true), 320);
  }).catch(err => {
    console.error('[autoSpin] 循环异常，已恢复', err);
    state.spinning = false;
    if (!state.autoRunning) return;
    state.autoSpinTimer = setTimeout(() => autoSpinLoop(true), 400);
  });
}

function autoPickDraft() {
  const choices = state.currentChoices || [];
  if (!choices.length) { continueAfterDraft(); return; }
  pickCard(choices[Math.floor(Math.random() * choices.length)]);
  continueAfterDraft();
}

function stopAutoSpin() {
  state.autoRunning = false;
  state.autoLeft = 0;
  clearTimeout(state.autoSpinTimer);
  state.autoSpinTimer = null;
  render();
}

function showAutoResults(results, goldGain) {
  const list = els.autoResultList;
  list.innerHTML = '';
  if (!results.length) {
    els.autoResultSub.textContent = '本批无有效射击';
    els.autoResultSum.textContent = '';
  } else {
    results.forEach((r, i) => {
      const row = document.createElement('div');
      row.className = 'ar-row' + (r.hits === 0 ? ' miss' : r.jackpot ? ' jackpot' : r.hits >= 3 ? ' big' : '');
      const tag = r.hits === 0 ? '未命中' : r.name;
      row.innerHTML =
        '<span class="ar-idx">' + (i + 1) + '</span>' +
        '<span class="ar-tag">' + tag + '</span>' +
        '<span class="ar-dmg">' + (r.hits > 0 ? '-' + r.damage : '反击') + '</span>' +
        '<span class="ar-gold">' + (r.gain > 0 ? '+' + r.gain + 'g' : '') + '</span>';
      list.appendChild(row);
    });
    const totalDmg = results.reduce((a, r) => a + r.damage, 0);
    const hitCount = results.filter(r => r.hits > 0).length;
    els.autoResultSub.textContent = '第 ' + (results.length) + ' 次射击后结算 · 命中 ' + hitCount + '/' + results.length;
    els.autoResultSum.innerHTML =
      '<span>总伤害 <b>' + totalDmg + '</b></span>' +
      '<span>金币 <b class="g">+' + Math.max(0, goldGain) + '</b></span>' +
      '<span>连击 <b>' + state.maxCombos + '</b></span>';
  }
  els.autoResultOverlay.classList.add('show');
}

function skipCost() {
  return 15 + state.wave * 5;
}

function skipFloor() {
  const cost = skipCost();
  if (isBusy() || state.gold < cost) return;
  state.gold -= cost;
  state.kills = 0;
  state.wave++;
  state.killGoal = killGoalFor(state.wave);
  state.enemies = [];
  spawnWave(state.wave);
  bump(els.goldVal);
  showToast('进入第 ' + (state.wave + 1) + ' 波 · −' + cost + ' 金币', 'big');
  renderBattlefield();
  render();
}

function adjustHeat(dir) {
  if (isBusy()) return;
  const next = Math.round((state.heat + dir * HEAT_STEP) * 100) / 100;
  if (next < 1 || next > heatCap()) return;
  state.heat = next;
  ensureAudio();
  tone(dir > 0 ? 520 : 380, 0.08, 'triangle', 0.05);
  render();
}

function grantSkillIfAny() {
  const pool = ACTIVE_SKILLS.filter(sk => !state.skillsOwned.includes(sk.id));
  if (!pool.length) return null;
  if (state.skillsOwned.length >= 4) return null;
  if (Math.random() > 0.35) return null;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  state.skillsOwned.push(pick.id);
  state.activeSkill = state.activeSkill || pick.id;
  renderSkillBar();
  showToast('习得主动技能：' + pick.name, 'big');
  return pick;
}

function floorCleared() {
  if (state.autoPendingClear) state.autoPendingClear = false;
  bumpWave();
}

function grantRandomRelic() {
  const pool = RELICS.filter(r => {
    if (r.rarity === 'legendary') return relicCount(r.id) < 1;
    if (r.rarity === 'rare') return relicCount(r.id) < 2;
    return relicCount(r.id) < 2;
  });
  if (!pool.length) return null;
  const weights = pool.map(r => (r.rarity === 'legendary' ? 0.7 : r.rarity === 'rare' ? 1.6 : 3));
  let total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  let sel = 0;
  for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { sel = i; break; } }
  const relic = pool[sel];
  state.relics.push(relic);
  renderRelics();
  showToast('获得遗物：' + relic.name, 'big');
  return relic;
}

function generateChoices() {
  const pool = DRAFTS.filter(d => {
    const p = state.draftPicks.find(x => x.id === d.id);
    return !p || p.count < d.stack;
  });
  if (!pool.length) return DRAFTS.slice(0, 3);
  const weighted = pool.map(d => ({ d, w: d.type === 'common' ? 3 : d.type === 'rare' ? 1.4 : 0.5 }));
  const choices = [];
  for (let i = 0; i < 3 && weighted.length; i++) {
    const totalW = weighted.reduce((a, b) => a + b.w, 0);
    let r = Math.random() * totalW;
    let sel = weighted.length - 1;
    for (let j = 0; j < weighted.length; j++) {
      r -= weighted[j].w;
      if (r <= 0) { sel = j; break; }
    }
    choices.push(weighted[sel].d);
    weighted.splice(sel, 1);
  }
  return choices;
}

function renderChoices() {
  els.draftGrid.innerHTML = '';
  let notes = '';
  if (state.pendingDraft && state.pendingDraft.relic) {
    const r = state.pendingDraft.relic;
    const cls = r.rarity === 'legendary' ? 'legendary' : r.rarity === 'rare' ? 'rare' : '';
    notes += '<div class="relic-note ' + cls + '"><span class="rl-glyph">' + r.glyph + '</span>额外掉落遗物：' + r.name + ' · ' + r.desc + '</div>';
  }
  if (state.pendingDraft && state.pendingDraft.skill) {
    const sk = state.pendingDraft.skill;
    notes += '<div class="relic-note skill"><span class="rl-glyph">' + sk.glyph + '</span>习得主动技能：' + sk.name + ' · ' + sk.desc + '</div>';
  }
  if (state.pendingDraft) state.pendingDraft = null;
  els.draftGrid.innerHTML = notes;

  state.currentChoices.forEach(card => {
    const btn = document.createElement('button');
    btn.className = 'draft-card ' + card.type;
    const tier = card.type === 'legendary' ? 'LEGENDARY' : card.type === 'rare' ? 'RARE' : 'COMMON';
    const own = pickCount(card.id);
    btn.innerHTML =
      '<div class="dc-head">' +
        '<span class="dc-name"><span class="bl-glyph">' + card.glyph + '</span>' + card.name + (own ? ' <span style="opacity:.55;font-size:11px">(' + own + '/' + card.stack + ')</span>' : '') + '</span>' +
        '<span class="dc-tag ' + card.type + '">' + tier + '</span>' +
      '</div>' +
      '<div class="dc-desc">' + card.desc + '</div>';
    btn.onclick = () => pickCard(card);
    els.draftGrid.appendChild(btn);
  });

  const canReroll = state.rerollsLeft > 0;
  els.draftReroll.disabled = !canReroll;
  els.draftReroll.textContent = canReroll ? '重抽构筑（剩 ' + state.rerollsLeft + ' 次）' : '无可重抽次数';
}

function openDraft() {
  state.autoPendingClear = false;
  state.awaitingDraft = true;
  els.draftFloor.textContent = String(state.wave + 1);
  state.currentChoices = generateChoices();
  renderChoices();
  els.draftOverlay.classList.add('show');
  render();
}

function autoContinueDraft() {
  continueAfterDraft();
  if (!state.autoRunning) {
    state.autoRunning = true;
    autoSpinLoop(true);
  }
}

function rerollDraft() {
  if (state.rerollsLeft <= 0) return;
  state.rerollsLeft--;
  state.currentChoices = generateChoices();
  renderChoices();
}

function pickCard(card) {
  if (!card) return;
  const existing = state.draftPicks.find(p => p.id === card.id);
  if (existing) existing.count += 1;
  else state.draftPicks.push({ id: card.id, name: card.name, glyph: card.glyph, type: card.type, count: 1 });
  renderBuild();
  showToast('构筑 + ' + card.name, 'big');
  continueAfterDraft();
}

function continueAfterDraft() {
  els.draftOverlay.classList.remove('show');
  state.awaitingDraft = false;
  state.autoPendingClear = false;
  renderBattlefield();
  render();
}

function advanceFloorState() {
  state.killGoal = killGoalFor(state.wave);
  state.rerollsLeft = passive().rerolls;
  state.enemies = [];
  spawnWave(state.wave);
  renderArrows();
  renderBuild();
  renderBattlefield();
  renderSkillBar();
  render();
}

function maybeEvent() {
  if (state.wave < 3) { finishTransition(); return; }
  if (Math.random() < 0.5) openEvent();
  else finishTransition();
}

function finishTransition() {
  state.awaitingEvent = false;
  state.awaitingShop = false;
  render();
}

function openEvent() {
  if (state.awaitingEvent || state.awaitingDraft) return;
  const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
  state.awaitingEvent = true;
  state.currentEvent = ev;
  els.deckEventBody.innerHTML =
    '<div class="deck-event-head"><span class="deck-event-title">' + ev.title + '</span>' +
    '<span class="deck-event-timer" id="deckEventTimer">14s</span></div>' +
    '<div class="deck-event-desc">' + ev.desc + '</div>' +
    '<div class="deck-event-bar"><i id="deckEventBar"></i></div>' +
    '<div class="deck-event-opts"></div>';
  const barEl = els.deckEventBody.querySelector('#deckEventBar');
  const timerEl = els.deckEventBody.querySelector('#deckEventTimer');
  if (barEl) { barEl.style.transition = 'none'; barEl.style.width = '100%'; void barEl.offsetWidth;
    barEl.style.transition = 'width 14s linear'; barEl.style.width = '0%'; }
  const optWrap = els.deckEventBody.querySelector('.deck-event-opts');
  ev.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'deck-event-opt';
    btn.textContent = opt.label + ' · ' + opt.sub;
    btn.onclick = () => resolveEventChoice(opt);
    optWrap.appendChild(btn);
  });
  els.deckEvent.classList.add('active');
  clearTimeout(state.eventTimer);
  state.eventTimer = setTimeout(() => {
    if (!state.awaitingEvent) return;
    els.deckEvent.classList.remove('active');
    els.deckEventBody.innerHTML = '';
    state.awaitingEvent = false;
    state.currentEvent = null;
    showToast('事件溜走了…', '');
  }, 14000);
  clearInterval(state.eventTick);
  state.eventTick = setInterval(() => {
    if (!state.awaitingEvent) { clearInterval(state.eventTick); return; }
    const el = document.getElementById('deckEventTimer');
    if (!el) return;
    const now = parseInt(el.textContent) || 14;
    if (now <= 1) { clearInterval(state.eventTick); return; }
    el.textContent = (now - 1) + 's';
  }, 1000);
  render();
}

function resolveEventChoice(opt) {
  clearTimeout(state.eventTimer);
  els.deckEvent.classList.remove('active');
  els.deckEventBody.innerHTML = '';
  state.awaitingEvent = false;
  state.currentEvent = null;
  renderBattlefield();
  const amt = opt.amount || 0;
  switch (opt.effect) {
    case 'gold+':
      awardGold(Math.round(amt * passive().goldMul));
      break;
    case 'gold-':
      state.gold = Math.max(0, state.gold - amt);
      if (state.enemies.length) state.enemies[0].hp = Math.max(1, state.enemies[0].hp - 2); state.chips += 2;
      break;
    case 'chips+':
      if (state.enemies.length) state.enemies[0].hp = Math.max(1, state.enemies[0].hp - Math.round(state.enemies[0].maxHp * amt)); state.chips += 2;
      break;
    case 'tp+':
      save.tp += amt;
      persist();
      break;
    case 'heat+':
      state.heat = Math.min(heatCap(), state.heat + 0.5);
      break;
    case 'heat&gold':
      state.heat = Math.min(heatCap(), state.heat + 0.5);
      awardGold(Math.round(10 * passive().goldMul));
      break;
    case 'gamble':
      if (Math.random() < 0.5) { awardGold(Math.round(25 * passive().goldMul)); showToast('梭哈成功 · 金币 +25', 'big'); }
      else { state.gold = Math.max(0, state.gold - 10); showToast('梭哈失败 · 金币 −10'); }
      break;
    case 'relic-chance':
      if (Math.random() < (opt.label.indexOf('暗格') >= 0 ? 0.4 : 0.55)) {
        grantRandomRelic();
      } else {
        showToast('一无所获……');
      }
      break;
    case 'heal':
      state.heatFailGuard = (state.heatFailGuard || 0) + 1;
      showToast('获得本层 1 次免罚');
      break;
    case 'shop':
      render();
      openShop();
      return;
  }
  render();
  finishTransition();
}

function openShop() {
  state.awaitingShop = true;
  els.shopGold.textContent = state.gold;
  els.shopGrid.innerHTML = '';
  const shuffled = SHOP_POOL.slice().sort(() => Math.random() - 0.5).slice(0, 3);
  state.shopItems = shuffled.map(item => ({
    ...item,
    finalCost: Math.round(item.cost * (1 - passive().discount))
  }));
  state.shopItems.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'draft-card shop-card';
    btn.innerHTML =
      '<div class="dc-head"><span class="dc-name"><span class="bl-glyph">' + item.glyph + '</span>' + item.name + '</span><span class="dc-tag rare">' + item.finalCost + ' 金币</span></div>' +
      '<div class="dc-desc">' + item.desc + '</div>';
    btn.onclick = () => buyShopItem(item, btn);
    els.shopGrid.appendChild(btn);
  });
  els.shopOverlay.classList.add('show');
  if (state.autoRunning) {
    setTimeout(() => {
      state.shopItems.forEach(item => {
        if (state.gold >= item.finalCost) {
          const b = els.shopGrid.querySelector('.draft-card:not([disabled])');
          if (b) b.click();
        }
      });
      setTimeout(() => { if (state.awaitingShop) closeShop(); }, 260);
    }, 380);
  }
}

function buyShopItem(item, btn) {
  if (state.gold < item.finalCost) { showToast('金币不足'); return; }
  state.gold -= item.finalCost;
  bump(els.goldVal);
  btn.disabled = true;
  btn.classList.add('bought');
  switch (item.type) {
    case 'instant':
      if (state.enemies.length) state.enemies[0].hp = Math.max(1, state.enemies[0].hp - Math.round(state.enemies[0].maxHp * 0.2)); state.chips += 2;
      break;
    case 'relic': {
      const relic = RELICS.find(r => r.id === item.relic);
      if (relic) state.relics.push(relic);
      renderRelics();
      break;
    }
    case 'arrows':
      state.arrows.push(Math.floor(Math.random() * SYMBOLS.length));
      render();
      break;
    case 'heatReset':
      state.heat = 1;
      break;
    case 'tp':
      save.tp += 2;
      persist();
      break;
  }
  els.shopGold.textContent = state.gold;
  render();
  showToast('购买：' + item.name);
}

function closeShop() {
  els.shopOverlay.classList.remove('show');
  state.awaitingShop = false;
  render();
  finishTransition();
}

let currentBranch = 'aim';

function openSkills() {
  els.tpVal.textContent = save.tp;
  els.skillGoldVal.textContent = state.gold;
  renderBranchTabs();
  renderSkillTree(currentBranch);
  els.skillOverlay.classList.add('show');
}

function renderBranchTabs() {
  els.branchTabs.innerHTML = '';
  Object.keys(BRANCHES).forEach(key => {
    const b = BRANCHES[key];
    const total = SKILL_TREE.filter(s => s.branch === key).reduce((a, s) => a + skillRank(s.id), 0);
    const maxTotal = SKILL_TREE.filter(s => s.branch === key).reduce((a, s) => a + s.max, 0);
    const tab = document.createElement('button');
    tab.className = 'branch-tab ' + key + (key === currentBranch ? ' active' : '');
    tab.innerHTML = '<span class="bt-name">' + b.name + '</span><span class="bt-count">' + total + '/' + maxTotal + '</span>';
    tab.onclick = () => { currentBranch = key; renderBranchTabs(); renderSkillTree(key); };
    els.branchTabs.appendChild(tab);
  });
}

function renderSkillTree(branch) {
  const b = BRANCHES[branch];
  const nodes = SKILL_TREE.filter(s => s.branch === branch);
  const head = document.createElement('p');
  head.className = 'branch-desc';
  head.textContent = b.desc;
  els.skillTree.innerHTML = '';
  els.skillTree.className = 'skill-tree ' + branch;
  els.skillTree.appendChild(head);

  nodes.forEach(sk => {
    const rank = skillRank(sk.id);
    const maxed = rank >= sk.max;
    const reqOk = !sk.req || skillRank(sk.req) > 0;
    const canBuy = !maxed && reqOk && save.tp >= sk.cost;
    const node = document.createElement('button');
    node.className = 'skill-node ' + branch + (maxed ? ' maxed' : '') + (!reqOk ? ' locked' : '') + (reqOk && !maxed && save.tp < sk.cost ? ' cant' : '');
    const reqName = sk.req ? skillDef(sk.req).name : '';
    node.innerHTML =
      '<div class="sn-tier">' + sk.tier + '</div>' +
      '<div class="sn-body">' +
        '<div class="sn-head"><span class="sn-name">' + sk.name + '</span><span class="sn-rank">' + rank + '/' + sk.max + '</span></div>' +
        '<div class="sn-desc">' + sk.dir + '</div>' +
        '<div class="sn-cost">' + (maxed ? '已满级' : !reqOk ? '需先解锁：' + reqName : '花费 ' + sk.cost + ' TP') + '</div>' +
        '<div class="sn-bar"><i style="width:' + (rank / sk.max) * 100 + '%"></i></div>' +
      '</div>';
    if (canBuy) {
      node.onclick = () => {
        save.tp -= sk.cost;
        save.skills[sk.id] = rank + 1;
        persist();
        els.tpVal.textContent = save.tp;
        renderBranchTabs();
        renderSkillTree(currentBranch);
        render();
      };
    }
    els.skillTree.appendChild(node);
  });
}

function renderSummary(win) {
  els.gameOverText.textContent = win
    ? '你击碎了终焉之王，' + FINAL_WAVE + ' 波远征功成！'
    : '远征已达终点。天赋点与技能树永久保留，下次会走得更远。';
  els.summary.innerHTML =
    '到达波次：<b>' + Math.min(state.wave + 1, FINAL_WAVE) + ' / ' + FINAL_WAVE + '</b><br>' +
    '区域：<b>' + currentZone().name + '</b><br>' +
    '本轮回构筑：<b>' + state.draftPicks.reduce((a, p) => a + p.count, 0) + '</b> 张<br>' +
    '主动技能：<b>' + state.skillsOwned.length + '</b> 个<br>' +
    '遗物：<b>' + state.relics.length + '</b> 件<br>' +
    '最高连击：<b>' + state.maxCombos + '</b><br>' +
    '剩余金币：<b>' + state.gold + '</b>（已存入金库）<br>' +
    '天赋点余额：<b>' + save.tp + '</b> TP';
  els.gameOverOverlay.classList.add('show');
}

function endRun(win) {
  state.running = false;
  state.autoRunning = false;
  state.awaitingDraft = false;
  state.awaitingEvent = false;
  state.awaitingShop = false;
  state.awaitingCampfire = false;
  state.campPending = false;
  state.waveDeferred = false;
  if (state.campTimer) { clearTimeout(state.campTimer); state.campTimer = 0; }
  if (els.campfireOverlay) els.campfireOverlay.classList.remove('show');
  if (state.autoSpinTimer) { clearTimeout(state.autoSpinTimer); state.autoSpinTimer = 0; }
  save.runs += 1;
  save.bankGold += state.gold;
  persist();
  clearRunSnapshot();
  renderSummary(win);
}

function resetRun() {
  els.gameOverOverlay.classList.remove('show');
  stopAutoSpin();
  clearRunSnapshot();
  state.runId = rotateRunId();
  state.campPending = false;
  state.waveDeferred = false;
  if (state.campTimer) { clearTimeout(state.campTimer); state.campTimer = 0; }
  state.running = true;
  state.autoRunning = false;
  state.autoLeft = 0;
  state.autoPendingClear = false;
  state.floor = 0;
  state.wave = 0;
  state.lastZoneShown = zoneIndexFor(0);
  state.prevZoneIndex = 0;
  document.body.dataset.zone = ZONES[0].theme;
  state.killStreak = 0;
  state.lastKillAt = 0;
  state.kills = 0;
  state.killGoal = killGoalFor(0);
  state.chips = 0;
  state.gold = 26 + passive().startGold;
  state.spinsThisFloor = 0;
  state.combos = 0;
  state.maxCombos = 0;
  state.heat = 1;
  state.draftPicks = [];
  state.relics = [];
  state.arrows = [];
  state.rerollsLeft = passive().rerolls;
  state.heatFailGuard = 0;
  state.lastOutcomeName = '';
  state.skillsOwned = [];
  state.activeSkill = null;
  state.heroArmor = heroArmorCap();
  state.upgrades = {};
  state.heroHpMax = 100;
  state.heroHp = 100;
  state.heroBreaks = 0;
  state.enemyFrozen = 0;
  state.enemyDot = 0;
  state.enemies = [];
  state.enemyEls.forEach(el => el.remove());
  state.enemyEls.clear();
  els.bfEnemies.innerHTML = '';
  spawnWave(0);
  startMarch();
  renderArrows();
  els.paylineGlow.classList.remove('win', 'jackpot');
  els.reels.forEach(r => r.classList.remove('hit'));
  renderBuild();
  renderRelics();
  renderUpgrades();
  renderBattlefield();
  renderSkillBar();
  render();
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => { ensureAudio(); sfxClick(); });
});

els.spinBtn.addEventListener('click', () => { ensureAudio(); spinOnce(); });

els.autoBtn.addEventListener('click', () => { ensureAudio(); autoSpin(false); });
els.autoResultCloseBtn.addEventListener('click', () => {
  els.autoResultOverlay.classList.remove('show');
  state.autoPendingClear = false;
});
if (els.betChips) {
  els.betChips.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.bet-chip');
    if (!btn) return;
    setBet(Number(btn.dataset.bet));
  });
}
if (els.cfMerchant) {
  els.cfMerchant.addEventListener('click', () => {
    ensureAudio();
    pushMerchantState();
    closeCampfire();
    setTimeout(() => { window.location.href = 'merchant.html'; }, 120);
  });
}
if (els.cfRest) {
  els.cfRest.addEventListener('click', () => {
    ensureAudio();
    const heal = Math.round(state.heroHpMax * 0.5);
    state.heroHp = Math.min(state.heroHpMax, state.heroHp + heal);
    pushMerchantState();
    closeCampfire();
    showToast('篝火休整 · 恢复 ' + heal + ' 生命', 'big');
    renderBattlefield();
    continueMarching();
    snapshotRun();
  });
}
if (els.cfSkip) {
  els.cfSkip.addEventListener('click', () => {
    ensureAudio();
    pushMerchantState();
    closeCampfire();
    continueMarching();
    snapshotRun();
  });
}
els.heatUp.addEventListener('click', () => adjustHeat(1));
els.heatDown.addEventListener('click', () => adjustHeat(-1));
els.skillOpenBtn.addEventListener('click', openSkills);
els.skillCloseBtn.addEventListener('click', () => els.skillOverlay.classList.remove('show'));
els.draftReroll.addEventListener('click', rerollDraft);
els.draftNextBtn.addEventListener('click', continueAfterDraft);
els.shopSkipBtn.addEventListener('click', closeShop);
els.rebirthBtn.addEventListener('click', resetRun);
els.startBtn.addEventListener('click', startGame);

document.addEventListener('keydown', e => {
  if (e.code === 'Space' || e.code === 'Enter') {
    e.preventDefault();
    if (els.shopOverlay.classList.contains('show') || els.skillOverlay.classList.contains('show') || els.gameOverOverlay.classList.contains('show')) return;
    ensureAudio();
    spinOnce();
  }
});

function startGame() {
  ensureAudio();
  els.startOverlay.classList.remove('show');
  if (!state._resumed) {
    state.runId = rotateRunId();
    state.wave = 0;
    state.kills = 0;
    state.killGoal = killGoalFor(0);
    state.gold = 26 + passive().startGold;
    state.upgrades = {};
    state.relics = [];
    state.heroHpMax = 100;
    state.heroHp = 100;
    state.boughtArmor = 0;
    state.heroArmor = heroArmorCap();
  }
  state._resumed = false;
  state.running = true;
  if (!state.enemies || !state.enemies.length) spawnWave(state.wave || 0);
  startMarch();
  renderBattlefield();
  render();
  snapshotRun();
}

function bootGame() {
  if (restoreRunSnapshot()) {
    state._resumed = true;
    els.startOverlay.classList.remove('show');
    state.running = true;
    spawnWave(state.wave);
    renderBattlefield();
    render();
    startMarch();
    return;
  }
  state.runId = currentRunId();
}

buildStrips();
renderPaytable();
renderBetRow();
state.runId = currentRunId();
state.wave = 0;
state.kills = 0;
state.killGoal = killGoalFor(0);
state.chips = 0;
state.gold = 26 + passive().startGold;
state.rerollsLeft = passive().rerolls;
state.upgrades = {};
state.heroHpMax = 100;
state.heroHp = 100;
state.heroArmor = heroArmorCap();
state.heroBreaks = 0;
state.lastZoneShown = zoneIndexFor(0);
state.prevZoneIndex = 0;
document.body.dataset.zone = ZONES[0].theme;
state.running = false;
renderArrows();
renderBuild();
renderRelics();
renderUpgrades();
renderBattlefield();
renderSkillBar();
render();
bootGame();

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
