/* 《피프티 FIFTY》 리더 — 2026-12-13 통합 개정본(서막 + 제1~28회)과 전편 열람 패스 */
const chapterRecords = window.FIFTY_MANUSCRIPTS || [];
const titles = chapterRecords.map(d => d.title);
const FINAL_EP = 28;
const manuscripts = new Map((window.FIFTY_MANUSCRIPTS || []).map(d => [d.episode, d]));
const $ = id => document.getElementById(id);
const PAY = window.FIFTY_PAYWALL;

let saved = {};
try { saved = JSON.parse(localStorage.getItem('fifty-reader') || '{}'); } catch {}
const clampIndex = i => Math.max(0, Math.min(titles.length - 1, i));
let current = saved.version >= 3 && Number.isInteger(saved.current) ? clampIndex(saved.current) : 0;
let seen = saved.version >= 3 && Number.isInteger(saved.seen) ? clampIndex(saved.seen) : current;
function persist() {
  try {
    localStorage.setItem('fifty-reader', JSON.stringify({
      version: 3, current, seen,
      episode: chapterRecords[current]?.episode,
      theme: $('theme').value, font: $('font').value, spacing: $('spacing').value
    }));
  } catch {}
}
function seenEpisode() { return chapterRecords[seen]?.episode ?? 0; }

function paragraph(t) {
  if (t === '***') {
    const hr = document.createElement('hr');
    hr.className = 'novel-scene-break';
    hr.setAttribute('aria-label', '장면 전환');
    return hr;
  }
  const p = document.createElement('p');
  p.className = 'novel-paragraph';
  if (t === '[과거 회상]' || t === '[현재]') p.classList.add('novel-time-label');
  p.textContent = t;
  return p;
}

function render(i, scroll = false) {
  current = clampIndex(i);
  seen = Math.max(seen, current);
  const record = chapterRecords[current];
  const ep = record.episode;
  const manuscript = manuscripts.get(ep);
  const locked = PAY ? PAY.isLocked(ep) : false;

  $('number').textContent = `제${ep}화${ep === FINAL_EP ? ' · 최종화' : ''}${locked ? ' · 미리보기' : ''}`;
  $('title').textContent = manuscript?.title || titles[current];
  $('body').replaceChildren();
  $('body').dataset.episode = String(ep);
  $('body').dataset.contentType = manuscript ? (locked ? 'preview' : 'full') : 'unavailable';
  $('body').classList.toggle('is-locked', locked);

  const content = manuscript?.text || '본문을 불러오지 못했습니다. 새로고침해 주세요.';
  const lines = content.split('\n').map(l => l.trim()).filter(Boolean);

  if (locked) {
    let chars = 0, count = 0, cut = 0;
    for (; cut < lines.length; cut++) {
      const t = lines[cut];
      if (t !== '***') { chars += t.length; count++; }
      if (count >= 2 && chars >= 320) { cut++; break; }
      if (count >= 6) { cut++; break; }
    }
    lines.slice(0, cut).forEach(t => $('body').append(paragraph(t)));
    const last = $('body').lastElementChild;
    if (last && last.tagName === 'P') last.classList.add('is-faded');
    const fade = document.createElement('div');
    fade.className = 'paywall-fade';
    fade.setAttribute('aria-hidden', 'true');
    $('body').append(fade);
    if (PAY) $('body').append(PAY.lockCard(ep));
  } else {
    lines.forEach(t => $('body').append(paragraph(t)));
    if (ep === FINAL_EP && !content.trim().endsWith('《피프티》 끝.')) {
      const end = document.createElement('p');
      end.className = 'novel-end';
      end.textContent = '《피프티 FIFTY》 · 끝';
      $('body').append(end);
    }
  }

  [...$('chapters').children].forEach((b, n) => {
    b.classList.toggle('active', n === current);
    if (n === current) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });

  $('prev').disabled = current === 0;
  $('next').disabled = ep === FINAL_EP;
  $('next').textContent = ep === FINAL_EP ? '최종화' : '다음 화';
  $('progress').style.width = ((current + 1) / titles.length * 100) + '%';
  $('sidebar').classList.remove('open');
  persist();
  markLocks();
  if (scroll) $('number').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function markLocks() {
  [...$('chapters').children].forEach(b => {
    const ep = Number(b.dataset.episode);
    const locked = PAY ? PAY.isLocked(ep) : false;
    b.classList.toggle('locked', locked);
    const badge = b.querySelector('.ep-lock');
    if (badge) badge.hidden = !locked;
  });
  if (PAY) PAY.refresh();
}

titles.forEach((t, i) => {
  const rec = chapterRecords[i];
  const b = document.createElement('button');
  b.dataset.episode = String(rec.episode);
  b.innerHTML = `<span>${rec.episode <= 0 ? rec.episode : String(rec.episode).padStart(2, '0')}</span>${t.replace(/</g, '&lt;')}<span class="ep-lock" aria-hidden="true" hidden>🔒</span>`;
  b.onclick = () => render(i, true);
  $('chapters').append(b);
});

$('prev').onclick = () => render(current - 1, true);
$('next').onclick = () => render(current + 1, true);
$('menu').onclick = () => $('sidebar').classList.toggle('open');

const palettes = {
  night: ['#0d191c', '#122226', '#e1e6df', '#98aaa5', '#d7b67d'],
  day: ['#f6f8f5', '#ffffff', '#263a38', '#5b716c', '#83622e'],
  amber: ['#231a12', '#302218', '#f0ddbb', '#c0a27b', '#edb865']
};
function settings() {
  const p = palettes[$('theme').value];
  ['--bg', '--panel', '--ink', '--muted', '--accent'].forEach((k, i) => document.documentElement.style.setProperty(k, p[i]));
  document.documentElement.style.setProperty('--size', $('font').value + 'px');
  document.documentElement.style.setProperty('--lh', $('spacing').value);
  persist();
}
$('theme').value = saved.theme || 'night';
$('font').value = saved.font || 19;
$('spacing').value = saved.spacing || '2.2';
['theme', 'font', 'spacing'].forEach(id => $(id).oninput = settings);

let ctx, source, gain, sound = false;
$('sound').onclick = async () => {
  if (sound) { source.stop(); await ctx.close(); sound = false; }
  else {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) { last = (last + Math.random() * .02 - .01) / 1.02; data[i] = last * 3; }
      source = ctx.createBufferSource(); source.buffer = buffer; source.loop = true;
      const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 220;
      gain = ctx.createGain(); gain.gain.value = .16;
      source.connect(filter).connect(gain).connect(ctx.destination); source.start(); sound = true;
    } catch { $('sound').textContent = '사운드 재생 불가'; return; }
  }
  $('sound').textContent = sound ? '순항음 켜짐' : '순항음 꺼짐';
  $('sound').setAttribute('aria-pressed', String(sound));
};

const entries = [
  ['온비', 1, '저는 작품 속 동반자 온비입니다. 사람처럼 따뜻한 피부와 부드러운 표정을 지녔고, 생활과 현장에서 곁을 지킵니다. 제3회에서는 성욱의 감각에 맞춰 소리와 조명을 조절합니다.'],
  ['피프티', 1, '초전도 기술과 전기 추진을 이용하는 작품 속 비행체입니다. 지리적 거리를 줄여 누구나 삶터를 고를 수 있게 돕고, 그 대신 젊은 날의 생식세포를 공공 은행에 맡기는 약속이 함께합니다.'],
  ['마이선', 1, '찰마이선은 사람의 마음과 이야기하는 행복사입니다. 수치 너머의 마음을 살피고, 성욱이 스스로 준비될 때까지 기다립니다.'],
  ['의자이', 2, '찰의자이는 마이선의 남편이자 논술 선생입니다. 돌봄과 교육을 통해 가족과 이웃의 삶을 함께 지킵니다.'],
  ['싸이빈', 3, '찰싸이빈은 안성 일죽의 연구동에서 신재생에너지와 피프티·분산 데이터 기술을 다루는 사업가이자 기술자입니다.'],
  ['의선 · 서니', 4, '찰의선(서니)은 의자이와 마이선의 큰아들이며 양자 신소재 연구원입니다. 성욱의 형입니다.'],
  ['수연', 24, '찰수연은 국제 공중보건·생태 복원 전문가입니다. 성욱과 재난 지역 복구 활동을 함께하며 연인이 되었습니다.']
];
$('onbi').onclick = () => {
  $('tags').replaceChildren();
  entries.forEach(([name, from, answer]) => {
    const b = document.createElement('button');
    b.textContent = name;
    b.onclick = () => {
      $('answer').textContent = seenEpisode() >= from ? answer : `이 항목은 제${from}회부터 안내할게요. 아직 읽지 않은 이야기의 비밀을 지켜드리겠습니다.`;
    };
    $('tags').append(b);
  });
  $('dialog').showModal();
};
$('close').onclick = () => $('dialog').close();

if (PAY) PAY.onChange = () => { render(current); };
settings();
render(current);
