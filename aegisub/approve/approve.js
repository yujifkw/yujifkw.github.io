// Página que o artista abre pelo link (…/approve/#<id do pedido>): mostra quem pede e o que está sendo liberado, leva ao
// Google e, na volta (?code&state), entrega o código ao servidor. O código só vale com o "verifier" que nasce nesta aba:
// um endereço do Google copiado e mandado por outra pessoa não funciona.
(() => {
  const API = 'https://br-spring-union-bbz3rvx2-tenshoauth.compute.c-15.us-east-1.aws.neon.tech';
  const SCOPE = 'https://www.googleapis.com/auth/youtube.force-ssl';
  const REDIRECT = location.origin + location.pathname;

  const T = {
    en: {
      other: 'Português', title: 'Approve subtitle access', loading: 'Loading the request…', finishing: 'Finishing…',
      asks: 'This channel is asking to manage the subtitles of your YouTube channel:',
      know: 'Only continue if you know this person and they sent you this link.',
      doesH: 'What they will be able to do in the app', does: ['see your list of videos, including private and unlisted ones;', 'add, replace, rename, publish, download and delete subtitles.'],
      wideH: 'What you should know',
      wide: 'Google has no permission for subtitles only. The one it will show you also covers editing and deleting videos and comments. The app has no functions for that, but you are trusting this person with your channel, so approve only someone you trust.',
      unverified: 'Google has not reviewed this app yet, so it may show the warning "Google hasn’t verified this app". If you are unsure, stop there and talk to the person who sent the link.',
      undo: 'You can remove the access at any time at', go: 'Continue to Google', pick: 'At Google, choose the account and then the channel that needs subtitles.',
      browser: 'If Google blocks the sign-in, open this link in your normal browser instead of inside Discord, Instagram or WhatsApp.',
      okH: 'Access approved', ok: ['', ' can now manage the subtitles of ', '. You can close this page.'],
      deniedH: 'Nothing was approved', denied: 'You cancelled at Google, so nobody received access.', again: 'Go back to the request',
      goneH: 'This link no longer works', gone: 'It was already used, cancelled or is older than 7 days. Ask the person for a new one.',
      lostH: 'Open the link again', lost: 'The approval has to start and finish in the same tab. Open the link you received and try again.',
      failH: 'It did not work', fail: 'Nobody received access. Try again in a few minutes.',
      scope: 'The YouTube permission was not ticked at Google, so nobody received access. Try again and tick the box.',
      no_channel: 'The account you chose has no YouTube channel. Try again with the account that owns the channel.', retry: 'Try again',
    },
    pt: {
      other: 'English', title: 'Aprovar acesso às legendas', loading: 'Carregando o pedido…', finishing: 'Concluindo…',
      asks: 'Este canal está pedindo para gerenciar as legendas do seu canal do YouTube:',
      know: 'Só continue se você conhece essa pessoa e foi ela que mandou este link.',
      doesH: 'O que ela vai poder fazer no app', does: ['ver a sua lista de vídeos, inclusive privados e não listados;', 'adicionar, trocar, renomear, publicar, baixar e excluir legendas.'],
      wideH: 'O que você precisa saber',
      wide: 'O Google não tem uma permissão só para legendas. A que ele vai mostrar também inclui editar e excluir vídeos e comentários. O app não tem funções para isso, mas você está confiando o seu canal a essa pessoa, então aprove só quem é de confiança.',
      unverified: 'O Google ainda não analisou este app, então pode aparecer o aviso "O Google não verificou este app". Se tiver dúvida, pare ali e fale com quem mandou o link.',
      undo: 'Você pode tirar o acesso quando quiser em', go: 'Continuar para o Google', pick: 'No Google, escolha a conta e depois o canal que precisa de legendas.',
      browser: 'Se o Google bloquear o login, abra este link no seu navegador normal, e não dentro do Discord, Instagram ou WhatsApp.',
      okH: 'Acesso aprovado', ok: ['', ' já pode gerenciar as legendas de ', '. Você pode fechar esta página.'],
      deniedH: 'Nada foi aprovado', denied: 'Você cancelou no Google, então ninguém recebeu acesso.', again: 'Voltar ao pedido',
      goneH: 'Este link não vale mais', gone: 'Ele já foi usado, foi cancelado ou tem mais de 7 dias. Peça um novo para a pessoa.',
      lostH: 'Abra o link de novo', lost: 'A aprovação precisa começar e terminar na mesma aba. Abra o link que você recebeu e tente de novo.',
      failH: 'Não deu certo', fail: 'Ninguém recebeu acesso. Tente de novo em alguns minutos.',
      scope: 'A permissão do YouTube não foi marcada no Google, então ninguém recebeu acesso. Tente de novo e marque a caixa.',
      no_channel: 'A conta escolhida não tem canal no YouTube. Tente de novo com a conta dona do canal.', retry: 'Tentar de novo',
    },
  };
  let lang = (sessionStorage.getItem('lang') || navigator.language || 'en').startsWith('pt') ? 'pt' : 'en';
  const t = (k) => T[lang][k];
  const main = document.getElementById('main');
  let view = () => [];

  function h(tag, props, ...kids) {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false));
    return el;
  }
  function show(v) {
    view = v;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t('title') + ' - Aegisub Tensho Edition';
    document.getElementById('lang').textContent = t('other');
    main.replaceChildren(...view());
  }
  document.getElementById('lang').addEventListener('click', () => { lang = lang === 'pt' ? 'en' : 'pt'; sessionStorage.setItem('lang', lang); show(view); });

  const random = (n) => b64(crypto.getRandomValues(new Uint8Array(n)));
  const b64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function api(path, body) {
    let data = {}, res;
    try { res = await fetch(API + path, body && { method: 'POST', body: JSON.stringify(body) }); data = await res.json(); } catch { throw new Error('fail'); }
    if (!res.ok) throw new Error(data.error || 'fail');
    return data;
  }

  const message = (head, ...body) => () => [h('h1', null, t(head)), ...body.map((b) => (typeof b === 'string' ? h('p', null, t(b)) : b()))];
  const restart = (id, label) => () => h('p', null, h('button', { type: 'button', className: 'cta', onclick: () => request(id) }, t(label)));
  function failed(id, e) {
    if (e.message === 'gone') show(message('goneH', 'gone'));
    else show(message('failH', ['scope', 'no_channel'].includes(e.message) ? e.message : 'fail', restart(id, 'retry')));
  }

  async function request(id) {
    show(() => [h('h1', null, t('title')), h('p', null, t('loading'))]);
    let r;
    try { r = await api('/youtube/request?id=' + encodeURIComponent(id)); } catch (e) { failed(id, e); return; }
    const who = r.requester;
    show(() => [
      h('h1', null, t('title')), h('p', null, t('asks')),
      h('a', { className: 'who', href: 'https://www.youtube.com/channel/' + encodeURIComponent(who.id), target: '_blank', rel: 'noopener noreferrer' },
        who.thumb ? h('img', { src: who.thumb, alt: '', width: 56, height: 56 }) : null, h('span', null, h('b', null, who.title), who.handle ? h('small', null, who.handle) : null)),
      h('p', null, h('b', null, t('know'))),
      h('h2', null, t('doesH')), h('ul', null, t('does').map((x) => h('li', null, x))),
      h('h2', null, t('wideH')), h('p', null, t('wide')), h('p', null, t('unverified')),
      h('p', null, t('undo') + ' ', h('a', { href: 'https://myaccount.google.com/connections', target: '_blank', rel: 'noopener noreferrer' }, 'myaccount.google.com/connections'), '.'),
      h('p', null, t('pick')),
      h('p', null, h('button', { type: 'button', className: 'cta', onclick: () => google(id, r.client_id) }, t('go'))),
      h('p', { className: 'date' }, t('browser')),
    ]);
  }

  async function google(id, client) {
    const state = random(24), verifier = random(48);
    const challenge = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
    sessionStorage.setItem('ask:' + state, JSON.stringify({ id, verifier }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
      client_id: client, redirect_uri: REDIRECT, response_type: 'code', scope: SCOPE, state, code_challenge: challenge,
      code_challenge_method: 'S256', access_type: 'offline', prompt: 'select_account consent' }));
  }

  async function back(q) {
    const saved = sessionStorage.getItem('ask:' + q.get('state'));
    sessionStorage.removeItem('ask:' + q.get('state'));
    if (!saved) { history.replaceState(null, '', REDIRECT); show(message('lostH', 'lost')); return; }
    const { id, verifier } = JSON.parse(saved);
    history.replaceState(null, '', REDIRECT + '#' + id);   // o código sai do endereço e do histórico
    if (!q.get('code')) { if (q.get('error') === 'access_denied') show(message('deniedH', 'denied', restart(id, 'again'))); else failed(id, new Error('fail')); return; }
    show(() => [h('h1', null, t('title')), h('p', null, t('finishing'))]);
    try {
      const r = await api('/youtube/approve', { id, code: q.get('code'), verifier });
      show(() => [h('h1', null, t('okH')), h('p', null, t('ok')[0], h('b', null, r.requester.title), t('ok')[1], h('b', null, r.channel.title), t('ok')[2]),
        h('p', null, t('undo') + ' ', h('a', { href: 'https://myaccount.google.com/connections' }, 'myaccount.google.com/connections'), '.')]);
    } catch (e) { failed(id, e); }
  }

  function start() {
    const q = new URLSearchParams(location.search), id = location.hash.slice(1);
    if (q.has('state')) back(q);
    else if (id) request(id);
    else show(message('goneH', 'gone'));
  }
  window.addEventListener('hashchange', start);
  start();
})();
