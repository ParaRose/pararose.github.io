const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const outfits = [
  ['生态科制服', '水滴分合'], ['冬青颂歌', '雪花结晶'], ['白梅迎春', '点水开梅'],
  ['月下桂影', '掌中映月'], ['南瓜小巫师', '点亮南瓜'], ['新芽考察', '催生嫩芽'],
  ['晴海水手', '听见潮声'], ['枫糖格裙', '枫叶拓印'], ['初雪风衣', '暖手化冰'],
  ['杏色漫游', '翻包找物'], ['星月好梦', '抱枕打盹'], ['潮汐训练', '小鸭试水'],
  ['翡翠舞会', '水晶折光'], ['樱川花见', '樱扇开合']
];

// 沿用《四季衣橱》的播放节奏和图集布局。每行 8 格，环视占最后两行。
const run = [120, 120, 120, 120, 120, 120, 120, 220];
const timing = [
  [280, 110, 110, 140, 140, 320], run, run, [140, 140, 140, 280],
  [140, 140, 140, 140, 280], [140, 140, 140, 140, 140, 140, 140, 240],
  [150, 150, 150, 150, 150, 260], [120, 120, 120, 120, 120, 220],
  [150, 150, 150, 150, 150, 280], Array(16).fill(150)
];

// 北京时间。农历节日日期来自原衣橱日历，按 Unix 纪元日保存。
const newYears = [-25537,-25153,-24799,-24444,-24061,-23707,-23352,-22968,-22614,-22259,-21875,-21521,-21137,-20783,-20429,-20045,-19691,-19336,-18952,-18597,-18213,-17859,-17505,-17121,-16767,-16413,-16028,-15674,-15319,-14935,-14581,-14198,-13844,-13489,-13105,-12750,-12396,-12012,-11658,-11274,-10920,-10566,-10182,-9827,-9473,-9088,-8734,-8380,-7996,-7642,-7258,-6904,-6549,-6165,-5811,-5456,-5072,-4718,-4335,-3980,-3626,-3242,-2887,-2533,-2149,-1794,-1441,-1057,-702,-318,36,391,775,1129,1483,1867,2221,2605,2959,3314,3698,4053,4407,4791,5145,5529,5883,6237,6621,6976,7331,7715,8069,8423,8806,9161,9545,9899,10254,10638,10992,11346,11730,12084,12439,12823,13177,13562,13916,14270,14654,15008,15362,15746,16101,16485,16839,17194,17578,17932,18286,18670,19024,19379,19763,20117,20501,20855,21209,21593,21948,22302,22686,23041,23425,23779,24133,24517,24871,25225,25609,25964,26319,26703,27057,27441,27795,28149,28533,28887,29242,29626,29981,30365,30719,31073,31456,31811,32165,32549,32904,33258,33642,33996,34380,34734,35089,35473,35827,36182,36566,36920,37304,37658,38012,38396,38751,39105,39489,39844,40198,40582,40936,41320,41674,42029,42413,42767,43122,43505,43859,44243,44597,44952,45336,45691,46045,46429,46783,47137,47521,47875];
const moonFestivals = new Set([-25317,-24933,-24579,-24195,-23840,-23486,-23102,-22747,-22393,-22010,-21655,-21272,-20917,-20562,-20178,-19824,-19469,-19086,-18732,-18348,-17994,-17639,-17255,-16900,-16546,-16162,-15808,-15454,-15070,-14716,-14332,-13977,-13622,-13238,-12884,-12530,-12146,-11792,-11408,-11054,-10699,-10315,-9961,-9606,-9223,-8869,-8514,-8130,-7776,-7392,-7037,-6683,-6299,-5945,-5591,-5207,-4852,-4498,-4114,-3759,-3375,-3021,-2667,-2283,-1929,-1574,-1190,-836,-452,-97,257,640,995,1349,1733,2088,2442,2826,3181,3564,3918,4272,4656,5011,5366,5750,6104,6488,6842,7196,7580,7934,8289,8673,9028,9382,9766,10120,10504,10858,11212,11596,11951,12306,12689,13044,13427,13781,14136,14520,14874,15229,15613,15967,16321,16705,17059,17443,17798,18152,18536,18891,19245,19629,19983,20367,20721,21076,21460,21814,22169,22553,22907,23261,23645,23999,24383,24738,25092,25476,25830,26185,26568,26922,27306,27661,28016,28400,28754,29108,29492,29846,30200,30584,30939,31323,31678,32032,32416,32770,33124,33508,33862,34246,34601,34956,35339,35694,36048,36431,36786,37140,37524,37879,38263,38617,38971,39355,39709,40064,40448,40802,41186,41541,41895,42279,42633,42987,43371,43725,44080,44464,44819,45203,45557,45911,46294,46649,47003,47388,47742]);
function outfitAt(time) {
  const beijing = new Date(time + 8 * 3600000);
  const month = beijing.getUTCMonth() + 1;
  const day = beijing.getUTCDate();
  const weekday = beijing.getUTCDay();
  const hour = beijing.getUTCHours();
  const date = Math.floor(beijing.getTime() / 86400000);
  if (hour >= 22 || hour < 7) return 10;
  if (newYears.some(n => date >= n - 1 && date <= n + 6)) return 2;
  if (moonFestivals.has(date)) return 3;
  if (month === 10 && day === 31) return 4;
  if (month === 12 && day >= 24 && day <= 26) return 1;
  if (weekday > 0 && weekday < 6 && hour >= 9 && hour < 18) return 0;
  if (weekday === 0 || weekday === 6) {
    if (hour < 19) return 9;
    if (weekday === 6) return 12;
  }
  return [8, 5, 6, 7][Math.floor((month % 12) / 3)];
}

const stage = $('#stage');
const sprite = $('#sprite');
const ctx = sprite.getContext('2d');
const still = $('#still');
const motion = $('#motion');
const auto = $('#auto');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const asset = (id, thumbnail = false) =>
  'assets/muelsyse/' + (thumbnail ? 'preview/' : '') + String(id).padStart(2,'0') + '.webp';
let sheet = null;
let chosen = 0;
let request = 0;
let row = 0;
let frame = 0;
let timer;
let paused = reduced.matches;
let pauseAfterAction = false;
let inView = true;
let following = false;
let scheduled = false;

function draw() {
  if (!sheet) return;
  const x = (frame % 8) * sprite.width;
  const y = (row + Math.floor(frame / 8)) * sprite.height;
  ctx.clearRect(0, 0, sprite.width, sprite.height);
  ctx.drawImage(sheet, x, y, sprite.width, sprite.height, 0, 0, sprite.width, sprite.height);
}

function tick() {
  clearTimeout(timer);
  if (!sheet || !inView || document.hidden || following || paused) return;
  timer = setTimeout(() => {
    frame++;
    if (frame === timing[row].length) {
      frame = 0;
      row = 0;
      if (pauseAfterAction) setPaused(true);
    }
    draw();
    tick();
  }, timing[row][frame]);
}

function setPaused(value) {
  pauseAfterAction = false;
  paused = value;
  const label = value ? '播放动画' : '暂停动画';
  motion.title = label;
  motion.setAttribute('aria-label', label);
  motion.querySelector('use').setAttribute('href', value ? '#play' : '#pause');
  tick();
}

function showAction(id, userGesture = false) {
  if (userGesture) {
    const bounds = $('#pet').getBoundingClientRect();
    const headerHeight = $('.header').getBoundingClientRect().height;
    if (bounds.top < headerHeight || bounds.bottom > innerHeight) {
      $('#pet').scrollIntoView({block: 'nearest', behavior: 'instant'});
    }
  }
  if (userGesture && paused) {
    setPaused(false);
    pauseAfterAction = true;
  }
  following = false;
  row = id;
  frame = 0;
  draw();
  tick();
}

motion.onclick = () => {
  if (following) showAction(0);
  setPaused(!paused);
};
reduced.addEventListener('change', event => setPaused(event.matches));
document.addEventListener('visibilitychange', tick);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  tick();
}).observe(stage);

stage.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || paused || !sheet || (row !== 0 && !following)) return;
  const rect = sprite.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  if (Math.hypot(x, y) < 18) {
    if (following) showAction(0);
    return;
  }
  const direction = (Math.round(Math.atan2(x, -y) * 8 / Math.PI) + 16) % 16;
  if (following && frame === direction) return;
  following = true;
  clearTimeout(timer);
  row = 9;
  frame = direction;
  draw();
});
stage.addEventListener('pointerleave', () => {
  if (following) showAction(0);
});

function setAuto(value) {
  scheduled = value;
  auto.setAttribute('aria-checked', String(value));
}

async function choose(id, manual = false) {
  if (manual) setAuto(false);
  const serial = ++request;
  chosen = id;
  const [name, action] = outfits[id];
  $('#outfit').textContent = name;
  $('#trick').textContent = action;
  $$('.outfits button').forEach((button, index) => button.setAttribute('aria-pressed', String(index === id)));
  $('#status').textContent = '';
  if (pauseAfterAction) setPaused(true);
  clearTimeout(timer);
  sheet = null;
  still.src = asset(id, true);
  still.hidden = false;
  sprite.hidden = true;
  stage.setAttribute('aria-busy', 'true');
  showAction(paused ? 0 : manual ? 7 : 0);
  const image = new Image();
  image.src = asset(id);
  try {
    await image.decode();
    if (serial !== request) return;
    sheet = image;
    draw();
    sprite.hidden = false;
    still.hidden = true;
    tick();
  } catch {
    if (serial === request) $('#status').textContent = '暂时无法播放，重新选择这套服装试试。';
  } finally {
    if (serial === request) stage.removeAttribute('aria-busy');
  }
}

outfits.forEach(([name], id) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.title = name;
  button.setAttribute('aria-label', name);
  const thumb = new Image(192, 208);
  thumb.src = asset(id, true);
  thumb.alt = '';
  button.append(thumb);
  button.onclick = () => choose(id, true);
  button.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
    const next = (id + offset + outfits.length) % outfits.length;
    $$('.outfits button')[next].focus();
    choose(next, true);
  };
  $('.outfits').append(button);
});

$('#prev').onclick = () => choose((chosen + outfits.length - 1) % outfits.length, true);
$('#next').onclick = () => choose((chosen + 1) % outfits.length, true);
$('#pet').onclick = () => showAction(3, true);
auto.onclick = () => {
  setAuto(!scheduled);
  if (scheduled) choose(outfitAt(Date.now()));
};
function refreshOutfit() {
  if (scheduled && !document.hidden) {
    const next = outfitAt(Date.now());
    if (chosen !== next) choose(next);
  }
}
setInterval(refreshOutfit, 30000);
document.addEventListener('visibilitychange', refreshOutfit);
setPaused(paused);
choose(0);

const more = $('#more');
const extra = $('#more-actions');
function toggleExtra(open) {
  extra.hidden = !open;
  more.setAttribute('aria-expanded', String(open));
}
more.onclick = () => toggleExtra(extra.hidden);
$$('[data-row]').forEach(button => {
  button.onclick = () => {
    showAction(Number(button.dataset.row), true);
    if (extra.contains(button)) {
      toggleExtra(false);
      more.focus({preventScroll: true});
    }
  };
});

const menu = $('.menu-toggle');
const nav = $('#navigation');
function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '收起导航' : '展开导航');
  nav.classList.toggle('expanded', open);
}
menu.onclick = () => toggleNav(!nav.classList.contains('expanded'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleNav(false);
  if (!event.target.closest('.extra')) toggleExtra(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !extra.hidden) {
    toggleExtra(false);
    more.focus();
  }
  if (event.key === 'Escape' && nav.classList.contains('expanded')) {
    toggleNav(false);
    menu.focus();
  }
});

const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => $(link.hash));
function highlightSection() {
  // 短页面的最后一个锚点通常无法滚动到视口顶部。
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const threshold = Math.min(innerHeight * 0.35, 280);
  let index = sections.reduce((current, section, i) =>
    section.getBoundingClientRect().top < threshold ? i : current, 0);
  if (bottom) {
    const target = links.findIndex(link => link.hash === location.hash);
    if (window.scrollY <= 1) index = Math.max(0, target);
    else if (target === 1 && sections[1].getBoundingClientRect().top >= 30) index = 1;
    else index = 2;
  }
  links.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, {passive: true});
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
window.addEventListener('load', highlightSection);
