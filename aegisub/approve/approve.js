// Página que o artista abre pelo link (…/approve/#<id do pedido>): mostra quem pede e o que está sendo liberado, leva ao
// Google e, na volta (?code&state), entrega o código ao servidor. O código só vale com o "verifier" que nasce nesta aba:
// um endereço do Google copiado e mandado por outra pessoa não funciona. Português por padrão; a escolha do idioma fica salva.
(() => {
  const API = 'https://br-spring-union-bbz3rvx2-tenshoauth.compute.c-15.us-east-1.aws.neon.tech';
  const SCOPE = 'https://www.googleapis.com/auth/youtube.force-ssl';
  const REDIRECT = location.origin + location.pathname;
  const ACCOUNT = 'https://myaccount.google.com/connections';

  const T = {
    pt: {
      title: 'Aprovar acesso às legendas', loading: 'Carregando o pedido', finishing: 'Concluindo a aprovação',
      ask: (n) => `${n} quer cuidar das legendas do seu canal`,
      know: 'Só aprove se você conhece essa pessoa e foi ela que mandou este link.', see: (n) => `Ver o canal ${n}`,
      canH: 'Com a sua aprovação, essa pessoa pode', can: ['Ver a lista dos seus vídeos, inclusive privados e não listados', 'Adicionar, trocar, renomear, publicar, baixar e excluir legendas'],
      careH: 'A permissão do Google vai além das legendas',
      care: 'O Google não oferece uma só para legendas: a que ele mostra também permite editar e excluir vídeos e comentários. O app não faz nada disso, mas aprove só quem é de confiança.',
      go: 'Continuar para o Google', going: 'Abrindo o Google', pick: 'Escolha a conta e depois o canal que precisa de legendas.',
      warnH: 'O Google pode avisar que o app não foi verificado', warn: 'O Google ainda não analisou este app, por isso o aviso aparece. Se tiver dúvida, pare ali e fale com quem mandou o link.',
      blockH: 'O login foi bloqueado', block: 'Isso acontece dentro do Discord, Instagram ou WhatsApp. Abra este link no seu navegador normal.',
      undoH: 'Como tirar o acesso depois', undo: 'Quando quiser, remova o app na sua conta Google, em ',
      okH: 'Acesso aprovado', ok: (a, b) => `${a} já pode cuidar das legendas de ${b}. Você pode fechar esta página.`,
      deniedH: 'Nada foi aprovado', denied: 'Você cancelou no Google, então ninguém recebeu acesso.', again: 'Voltar ao pedido',
      goneH: 'Este link não vale mais', gone: 'Ele já foi usado, foi cancelado ou tem mais de 7 dias. Peça um novo para quem mandou.',
      lostH: 'Abra o link de novo', lost: 'A aprovação precisa começar e terminar na mesma aba. Abra o link que você recebeu e tente outra vez.',
      failH: 'Não deu certo', fail: 'Ninguém recebeu acesso. Tente de novo em alguns minutos.', retry: 'Tentar de novo',
      scope: 'A permissão do YouTube não foi marcada no Google, então ninguém recebeu acesso. Tente de novo e marque a caixa.',
      no_channel: 'A conta escolhida não tem canal no YouTube. Tente de novo com a conta dona do canal.',
      privacy: 'Privacidade', terms: 'Termos', by: 'Feito por Tensho', note: 'O app não tem vínculo com o Google nem com o YouTube.', anchor: '#pt',
    },
    en: {
      title: 'Approve subtitle access', loading: 'Loading the request', finishing: 'Finishing the approval',
      ask: (n) => `${n} wants to manage your channel's subtitles`,
      know: 'Only approve if you know this person and they sent you this link.', see: (n) => `See the channel ${n}`,
      canH: 'With your approval, this person can', can: ['See your list of videos, including private and unlisted ones', 'Add, replace, rename, publish, download and delete subtitles'],
      careH: 'Google\'s permission covers more than subtitles',
      care: 'Google has no subtitles-only option: the one it shows also allows editing and deleting videos and comments. The app does none of that, but approve only someone you trust.',
      go: 'Continue to Google', going: 'Opening Google', pick: 'Choose the account and then the channel that needs subtitles.',
      warnH: 'Google may say the app is not verified', warn: 'Google has not reviewed this app yet, so the warning appears. If you are unsure, stop there and talk to whoever sent the link.',
      blockH: 'The sign-in was blocked', block: 'This happens inside Discord, Instagram or WhatsApp. Open this link in your normal browser.',
      undoH: 'How to remove the access later', undo: 'Whenever you want, remove the app in your Google account, at ',
      okH: 'Access approved', ok: (a, b) => `${a} can now manage the subtitles of ${b}. You can close this page.`,
      deniedH: 'Nothing was approved', denied: 'You cancelled at Google, so nobody received access.', again: 'Back to the request',
      goneH: 'This link no longer works', gone: 'It was already used, cancelled or is older than 7 days. Ask whoever sent it for a new one.',
      lostH: 'Open the link again', lost: 'The approval has to start and finish in the same tab. Open the link you received and try again.',
      failH: 'It did not work', fail: 'Nobody received access. Try again in a few minutes.', retry: 'Try again',
      scope: 'The YouTube permission was not ticked at Google, so nobody received access. Try again and tick the box.',
      no_channel: 'The account you chose has no YouTube channel. Try again with the account that owns the channel.',
      privacy: 'Privacy', terms: 'Terms', by: 'Made by Tensho', note: 'The app is not affiliated with Google or YouTube.', anchor: '',
    },
  };
  const ICON = {
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/></svg>',
    check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10.5 4 4 8-9"/></svg>',
  };
  const saved = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  let lang = saved('aprovar-idioma') === 'en' ? 'en' : 'pt';
  const t = (k) => T[lang][k];
  const main = document.getElementById('main');
  let view = () => [];

  function h(tag, props, ...kids) {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false));
    return el;
  }
  const icon = (name) => { const s = document.createElement('template'); s.innerHTML = ICON[name]; return s.content.firstChild; };
  const out = (href, text) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, text);

  function draw() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t('title') + ' - Aegisub Tensho Edition';
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.getElementById('foot').replaceChildren(h('a', { href: '../privacy/' + t('anchor') }, t('privacy')), h('a', { href: '../terms/' + t('anchor') }, t('terms')),
      out('https://x.com/otenshy', t('by')), h('p', null, t('note')));
    main.replaceChildren(...view().filter(Boolean));
  }
  function show(v) {
    view = v;
    draw();
    main.classList.remove('enter');
    void main.offsetWidth;   // recomeça a entrada
    main.classList.add('enter');
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; saved('aprovar-idioma', lang);
    main.classList.remove('enter');
    draw();
  }));

  const b64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const random = (n) => b64(crypto.getRandomValues(new Uint8Array(n)));
  async function api(path, body) {
    let data = {}, res;
    try { res = await fetch(API + path, body && { method: 'POST', body: JSON.stringify(body) }); data = await res.json(); } catch { throw new Error('fail'); }
    if (!res.ok) throw new Error(data.error || 'fail');
    return data;
  }

  function face(c) {
    if (!c) return h('span', { className: 'face empty' }, icon('person'));
    const initial = () => ([...(c.title || '')][0] || '?').toUpperCase();
    const el = h('span', { className: 'face' });
    if (c.thumb) el.append(h('img', { src: c.thumb, alt: '', onerror: () => el.replaceChildren(initial()) })); else el.append(initial());
    return el;
  }
  /** Quem pede ligado ao canal do artista; estado: '' (pedido), 'busy' ou 'done'. */
  const pair = (who, artist, cls) => { const el = h('div', { className: 'pair ' + cls }, face(who), h('span', { className: 'wire' }), face(artist)); el.setAttribute('aria-hidden', 'true'); return el; };
  const wait = (key, who) => show(() => [pair(who, null, 'busy'), h('h1', null, t(key))]);
  const message = (head, body, id, label) => show(() => [h('h1', null, t(head)), h('p', { className: 'lead' }, t(body)),
    id && h('button', { type: 'button', className: 'cta', onclick: () => request(id) }, t(label))]);
  function failed(id, e) {
    if (e.message === 'gone') message('goneH', 'gone');
    else message('failH', ['scope', 'no_channel'].includes(e.message) ? e.message : 'fail', id, 'retry');
  }

  async function request(id) {
    wait('loading');
    let r;
    try { r = await api('/youtube/request?id=' + encodeURIComponent(id)); } catch (e) { failed(id, e); return; }
    const who = r.requester;
    const more = (head, ...body) => h('details', null, h('summary', null, t(head)), h('p', null, ...body));
    show(() => [
      pair(who, null, ''),
      h('h1', null, t('ask')(who.title)),
      h('p', { className: 'lead' }, t('know')),
      Object.assign(out('https://www.youtube.com/channel/' + encodeURIComponent(who.id), t('see')(who.handle || who.title)), { className: 'who' }),
      h('section', { className: 'can' }, h('h2', null, t('canH')), h('ul', null, t('can').map((x) => h('li', null, icon('check'), x)))),
      h('section', { className: 'care' }, h('h2', null, t('careH')), h('p', null, t('care'))),
      h('div', { className: 'go' }, h('button', { type: 'button', className: 'cta', onclick: (e) => google(e.currentTarget, id, r.client_id, who) }, t('go')), h('p', { className: 'small' }, t('pick'))),
      h('div', { className: 'help' }, more('warnH', t('warn')), more('blockH', t('block')), more('undoH', t('undo'), out(ACCOUNT, 'myaccount.google.com/connections'), '.')),
    ]);
  }

  async function google(btn, id, client, who) {
    btn.disabled = true; btn.textContent = t('going');
    const state = random(24), verifier = random(48);
    const challenge = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
    sessionStorage.setItem('ask:' + state, JSON.stringify({ id, verifier, who }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
      client_id: client, redirect_uri: REDIRECT, response_type: 'code', scope: SCOPE, state, code_challenge: challenge,
      code_challenge_method: 'S256', access_type: 'offline', prompt: 'select_account consent' }));
  }

  async function back(q) {
    const kept = sessionStorage.getItem('ask:' + q.get('state'));
    sessionStorage.removeItem('ask:' + q.get('state'));
    if (!kept) { history.replaceState(null, '', REDIRECT); message('lostH', 'lost'); return; }
    const { id, verifier, who } = JSON.parse(kept);
    history.replaceState(null, '', REDIRECT + '#' + id);   // o código sai do endereço e do histórico
    if (!q.get('code')) { if (q.get('error') === 'access_denied') message('deniedH', 'denied', id, 'again'); else failed(id, new Error('fail')); return; }
    wait('finishing', who);
    try {
      const r = await api('/youtube/approve', { id, code: q.get('code'), verifier });
      show(() => [pair(r.requester, r.channel, 'done'), h('h1', null, t('okH')), h('p', { className: 'lead' }, t('ok')(r.requester.title, r.channel.title)),
        h('p', { className: 'small' }, t('undo'), out(ACCOUNT, 'myaccount.google.com/connections'), '.')]);
    } catch (e) { failed(id, e); }
  }

  function start() {
    const q = new URLSearchParams(location.search), id = location.hash.slice(1);
    if (q.has('state')) back(q);
    else if (id) request(id);
    else message('goneH', 'gone');
  }
  window.addEventListener('hashchange', start);
  window.addEventListener('pageshow', (e) => { if (e.persisted) start(); });   // voltou do Google pelo botão do navegador
  start();
})();
