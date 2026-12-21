/* 《피프티 FIFTY》 전편 열람 패스 — 브라우저 저장 방식의 열람 잠금 */
(() => {
  'use strict';
  const KEY = 'fifty-pass-v1';
  const FREE_UNTIL = 3;          // 서막(-1)과 제1~3회까지 무료
  const CODES = ['FIFTY2026'];   // 체험·작가 확인용 코드
  const $ = id => document.getElementById(id);
  const api = { FREE_UNTIL, onChange: null };
  // 서점(교보·리디·예스24) 링크가 생기면 index.html 의 window.FIFTY_STORE_URL 만 채우면 됩니다.
  const storeUrl = () => (typeof window.FIFTY_STORE_URL === 'string' ? window.FIFTY_STORE_URL.trim() : '');

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };
  const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };
  const normalize = c => String(c || '').toUpperCase().replace(/[\s\-_]/g, '');

  api.unlocked = () => { const s = read(); return !!(s && s.code); };
  api.isLocked = ep => Number(ep) > FREE_UNTIL && !api.unlocked();

  api.unlock = code => {
    const c = normalize(code);
    if (!c) return false;
    if (!CODES.map(normalize).includes(c)) return false;
    write({ code: c, at: new Date().toISOString() });
    api.refresh();
    if (api.onChange) api.onChange();
    return true;
  };
  api.reset = () => {
    try { localStorage.removeItem(KEY); } catch {}
    api.refresh();
    if (api.onChange) api.onChange();
  };

  api.refresh = () => {
    const on = api.unlocked();
    document.body.classList.toggle('pass-on', on);
    const open = $('open-pass');
    if (open) open.textContent = on ? '전편 열람 중' : '전편 열람 패스';
    const state = $('pass-state');
    if (state) state.textContent = on
      ? '이 브라우저에서 전편 열람이 열려 있습니다. 제28회 최종화까지 바로 읽으실 수 있습니다.'
      : '아직 열람 전입니다. 패스 코드를 입력하시면 바로 열립니다.';
    const reset = $('pass-reset');
    if (reset) reset.hidden = !on;
  };

  api.open = () => {
    const d = $('pass-dialog');
    if (!d) return;
    api.refresh();
    const msg = $('pass-message');
    if (msg) { msg.textContent = ''; msg.className = ''; }
    if (!d.open) d.showModal();
  };

  api.lockCard = ep => {
    const card = document.createElement('div');
    card.className = 'paywall-card';
    card.dataset.episode = String(ep);
    card.innerHTML = `
      <p class="paywall-badge">전편 열람 패스</p>
      <h3>🔒 제4회부터는 전편 열람 패스가 필요합니다</h3>
      <p class="paywall-lead">서막과 제1~3회는 무료로 읽으실 수 있습니다.<br>《피프티 FIFTY》 전편 열람 패스로 제4회부터 제28회 최종화까지 이어서 읽으세요.</p>
      <p class="paywall-price"><strong>5,900원</strong><span>1회 결제 · 서막부터 제28회까지</span></p>
      <p class="paywall-pending">결제 준비 중 · PG 심사 후 카드/간편결제 오픈 예정</p>
      <div class="paywall-actions">
        <button type="button" class="paywall-primary" data-pass-open>패스 코드 입력</button>
        <button type="button" data-pass-store>서점에서 소장하기</button>
      </div>
      <p class="paywall-fine">열람 패스는 이 브라우저에 저장되어 다음 방문에도 이어집니다. 전자책·종이책 출간은 준비 중입니다.</p>
      <p class="paywall-legal"><a href="refund.html" target="_blank" rel="noopener">환불·청약철회 정책</a> · <a href="terms.html" target="_blank" rel="noopener">이용약관</a> · <a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a></p>`;
    card.querySelector('[data-pass-open]').onclick = () => api.open();
    card.querySelector('[data-pass-store]').onclick = () => api.store();
    return card;
  };

  api.store = () => {
    const url = storeUrl();
    if (url) { window.open(url, '_blank', 'noopener'); return; }
    api.storeNotice();
  };

  api.storeNotice = () => {
    api.open();
    const msg = $('pass-message');
    if (msg) {
      msg.className = 'is-note';
      msg.textContent = '전자책·종이책 출간을 준비하고 있습니다. 출간되면 교보문고·리디·예스24 링크가 이 자리에 연결됩니다.';
    }
  };

  function submit() {
    const input = $('pass-code');
    const msg = $('pass-message');
    const value = input ? input.value : '';
    if (api.unlock(value)) {
      if (msg) { msg.className = 'is-ok'; msg.textContent = '패스가 열렸습니다. 제28회 최종화까지 바로 읽으실 수 있습니다.'; }
      if (input) input.value = '';
      setTimeout(() => { const d = $('pass-dialog'); if (d && d.open) d.close(); }, 900);
    } else if (msg) {
      msg.className = 'is-error';
      msg.textContent = '코드가 맞지 않습니다. 구매하실 때 안내받은 패스 코드를 다시 확인해 주세요.';
    }
  }

  function init() {
    const open = $('open-pass');
    if (open) open.onclick = () => api.open();
    const close = $('pass-close');
    if (close) close.onclick = () => $('pass-dialog').close();
    const submitBtn = $('pass-submit');
    if (submitBtn) submitBtn.onclick = submit;
    const input = $('pass-code');
    if (input) {
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      input.addEventListener('input', () => { const m = $('pass-message'); if (m) { m.textContent = ''; m.className = ''; } });
    }
    const store = $('pass-store');
    if (store) store.onclick = () => api.store();
    const reset = $('pass-reset');
    if (reset) reset.onclick = () => { api.reset(); const m = $('pass-message'); if (m) { m.className = 'is-note'; m.textContent = '이 브라우저의 패스를 해제했습니다. 잠금 화면을 다시 확인하실 수 있습니다.'; } };

    try {
      const url = new URL(location.href);
      const code = url.searchParams.get('pass');
      if (code && api.unlock(code)) {
        url.searchParams.delete('pass');
        history.replaceState(null, '', url.pathname + url.hash);
      }
    } catch {}

    api.refresh();
  }

  window.FIFTY_PAYWALL = api;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
