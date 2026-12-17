/* ==========================================================================
   TENSHO (テンショ) — PORTFOLIO
   PT/EN toggle, nav, about tabs, project accordion, portfolio stages, pricing
   ========================================================================== */

(() => {
  'use strict';

  // Cole aqui o link da playlist não listada com todas as composições e letras.
  // Enquanto estiver vazio, o botão aparece como "Em breve".
  const UNLISTED_PLAYLIST_URL = '';

  const state = {
    lang: 'pt',
    portfolioCat: 'subtitles',
    serviceCat: 'subtitles',
  };

  /* -------------------- I18N -------------------- */
  const i18n = {
    pt: {
      nav_home: 'HOME', nav_about: 'SOBRE', nav_portfolio: 'PORTFÓLIO', nav_services: 'SERVIÇOS', nav_contact: 'CONTATO',

      hero_kicker: 'COMPOSITOR & LEGENDISTA',
      hero_lead: 'LETRAS, MELODIAS, LEGENDAS & ARTES VISUAIS',
      hero_cta: 'VER PROJETOS',

      about_kicker: 'SOBRE',
      about_hello: 'Pode me chamar de',
      about_p1: 'Me chamo <strong>Yuji</strong> (21 anos), criador por trás do <strong>@otenshy</strong> e do <strong>@oGuriTrash</strong>.',
      about_focus_music: 'Música',
      about_focus_subs: 'Legendas',
      about_focus_design: 'Design',
      about_focus_code: 'Código',
      about_music: 'Sou <strong>compositor de letras e melodias</strong>. Escrevo músicas autorais, músicas geek e adaptações em português de músicas japonesas, cuidando da métrica, da rima e da melodia vocal.',
      about_subs: 'Faço <strong>legendas estilizadas para YouTube (CC/YTT)</strong>, com efeitos contextuais, tracking e legendas avançadas para clipes e músicas.',
      about_design: 'Crio <strong>design gráfico e ilustração digital</strong> para redes, marcas, capas e thumbnails.',
      about_code: 'Programo as ferramentas que uso no dia a dia. Lancei o <a class="about-inline-link" href="https://github.com/yujifkw/Aegisub-Tensho-Edition" target="_blank" rel="noopener noreferrer">Aegisub Tensho Edition</a>, meu build do Aegisub com prévia do YouTube e exportação YTT, além de projetos próprios como o MestrarRPG.',
      about_paused_note: 'Edição/AMV e Stream Overlays estão pausados por enquanto, para focar em música, legendas e design/ilustração.',
      about_work: 'O QUE ESTOU FAZENDO',
      proj_dev: 'EM DESENVOLVIMENTO',
      proj_open: 'CÓDIGO ABERTO',
      proj_aegi_status: 'LANÇADO · v0.5.0',
      proj_mestrar: 'Site para mestrar RPG online: mesas, campanhas, convites por link, rolador de dados e tempo real, com D&D 5e, Tormenta20 e Ordem Paranormal.',
      proj_aegi: 'Aegisub feito para quem legenda edits, AMVs e nerdcore: prévia do YouTube dentro do editor, exportação para YTT e TenshoScripts já integrado. Grátis e de código aberto, com instalador para Windows 10/11.',
      proj_scripts: 'Toolkit de automação para Aegisub, feito para legendadores de nerdcore e AMV.',
      proj_github: 'Abrir no GitHub',
      proj_download: 'Baixar para Windows',
      role_4_label: 'SEMPRE POR AQUI',

      port_title: 'Portfólio',
      port_desc: 'Cada área tem o seu espaço. Escolha uma para ver os trabalhos.',
      cat_subtitles: 'Legendas YouTube',
      cat_music: 'Composição & Música',
      cat_design: 'Ilustração & Design',
      cat_archive: 'Edição & Overlays (Arquivo)',
      ql_all_cc: 'Legendas (Todas)',
      ql_en_cc: 'Legendas (EN)',
      ql_behance: 'Behance',
      ql_ilustra: 'Ilustrações',
      ql_social: 'Social Media Design',
      ql_amv: 'Playlist de AMVs',
      ql_overlays: 'Stream Overlays',
      st_amor: 'oShaman · Legenda com tracking',
      st_convidado: 'oShaman · Legenda avançada',
      mus_1_role: 'Adaptações em português e músicas geek',
      mus_2_role: 'Músicas autorais',
      unl_label: 'Todas as minhas composições e letras',
      unl_note: 'Playlist não listada, reunindo tudo em um só lugar.',
      unl_soon: 'Em breve',
      unl_open: 'Abrir playlist',
      design_title: 'Ilustração & Design',
      design_copy: 'Arte digital no Clip Studio Paint e peças gráficas para redes, como o flyer ao lado, do projeto Social Media Design.',
      design_link: 'Ver no Behance &nearr;',
      arc_ribbon: 'Comissões pausadas · trabalhos de arquivo',
      arc_waka: 'GeekVibes · AMV avançado',
      arc_resenha: 'Geedix · AMV',
      arc_behance: 'Ver no Behance &nearr;',

      serv_kicker: 'SERVIÇOS',
      serv_title_1: 'Tabela de',
      serv_title_2: 'preços',
      price_currency: 'Valores em reais (R$).',
      rule_how: 'Cada linha já inclui tudo do nível anterior. O que está marcado com + é o que ela acrescenta.',
      rule_lang: 'Outro idioma nas legendas: +50% sobre o nível escolhido.',
      rule_neg: 'Canais e projetos recorrentes têm pacote fechado.',
      stab_subtitles: 'Legendas YouTube',
      stab_design: 'Flyers & Design',
      stab_music: 'Composição Musical',
      stab_paused: 'Edição & Overlays (Pausado)',

      contact_kicker: 'CONTATO',
      contact_title_1: 'Minhas',
      contact_title_2: 'redes',
      contact_lead: 'Para orçamentos de legendas, composição de letras e melodias, flyers/thumbnails ou parcerias, é só chamar:',
      contact_socials: 'REDES SOCIAIS',
      copy_hint: '(clique p/ copiar)',
      channels_title: 'ONDE OUVIR MINHAS MÚSICAS',
      ch_guri: 'Músicas autorais no YouTube',
      ch_guri_sp_title: 'oGuriTrash no Spotify',
      ch_guri_sp: 'Músicas autorais nas plataformas',
      ch_tenshy: 'Músicas geek & adaptações em português',
      ch_tenshy_sp_title: 'Tenshy no Spotify',
      ch_tenshy_sp: 'Adaptações e músicas geek nas plataformas',
      footer_line: 'TENSHO (テンショ) — YUJI (@OTENSHY)',

      toast_discord: 'Discord copiado: @otenshy',
      lvl: 'NÍVEL',
      includes: 'Inclui tudo de',
      sample: 'Exemplo',
      most: 'MAIS PEDIDA',
      paused: 'PAUSADO',
    },

    en: {
      nav_home: 'HOME', nav_about: 'ABOUT', nav_portfolio: 'PORTFOLIO', nav_services: 'SERVICES', nav_contact: 'CONTACT',

      hero_kicker: 'SONGWRITER & SUBTITLE EDITOR',
      hero_lead: 'LYRICS, MELODIES, SUBTITLES & VISUAL ART',
      hero_cta: 'VIEW PROJECTS',

      about_kicker: 'ABOUT',
      about_hello: 'You can call me',
      about_p1: 'I’m <strong>Yuji</strong> (21), creator behind <strong>@otenshy</strong> and <strong>@oGuriTrash</strong>.',
      about_focus_music: 'Music',
      about_focus_subs: 'Subtitles',
      about_focus_design: 'Design',
      about_focus_code: 'Code',
      about_music: 'I’m a <strong>lyricist and melody composer</strong>. I write original songs, geek songs and Portuguese adaptations of Japanese songs, taking care of meter, rhyme and vocal melody.',
      about_subs: 'I make <strong>stylized YouTube subtitles (CC/YTT)</strong> with contextual effects, tracking and advanced captions for clips and songs.',
      about_design: 'I do <strong>graphic design and digital illustration</strong> for social media, brands, covers and thumbnails.',
      about_code: 'I code the tools I use every day. I released <a class="about-inline-link" href="https://github.com/yujifkw/Aegisub-Tensho-Edition" target="_blank" rel="noopener noreferrer">Aegisub Tensho Edition</a>, my Aegisub build with a YouTube preview and YTT export, plus personal projects like MestrarRPG.',
      about_paused_note: 'Video editing/AMV and Stream Overlays are on hold for now while I focus on music, subtitles and design/illustration.',
      about_work: 'WHAT I’M WORKING ON',
      proj_dev: 'IN DEVELOPMENT',
      proj_open: 'OPEN SOURCE',
      proj_aegi_status: 'RELEASED · v0.5.0',
      proj_mestrar: 'A website for running tabletop RPGs online: tables, campaigns, invite links, dice roller and realtime, with D&D 5e, Tormenta20 and Ordem Paranormal.',
      proj_aegi: 'A build of Aegisub for people who subtitle edits, AMVs and nerdcore: a YouTube preview inside the editor, YTT export and TenshoScripts built in. Free and open source, with a Windows 10/11 installer.',
      proj_scripts: 'Automation toolkit for Aegisub, made for nerdcore and AMV subtitlers.',
      proj_github: 'Open on GitHub',
      proj_download: 'Download for Windows',
      role_4_label: 'ALWAYS AROUND',

      port_title: 'Portfolio',
      port_desc: 'Each discipline has its own space. Pick one to see the work.',
      cat_subtitles: 'YouTube Subtitles',
      cat_music: 'Songwriting & Music',
      cat_design: 'Illustration & Design',
      cat_archive: 'Editing & Overlays (Archive)',
      ql_all_cc: 'All Subtitles',
      ql_en_cc: 'English Subtitles',
      ql_behance: 'Behance',
      ql_ilustra: 'Illustrations',
      ql_social: 'Social Media Design',
      ql_amv: 'AMV Playlist',
      ql_overlays: 'Stream Overlays',
      st_amor: 'oShaman · Tracking subtitles',
      st_convidado: 'oShaman · Advanced subtitles',
      mus_1_role: 'Portuguese adaptations and geek songs',
      mus_2_role: 'Original songs',
      unl_label: 'All my compositions and lyrics',
      unl_note: 'An unlisted playlist gathering everything in one place.',
      unl_soon: 'Coming soon',
      unl_open: 'Open playlist',
      design_title: 'Illustration & Design',
      design_copy: 'Digital art in Clip Studio Paint and graphic pieces for social media, like the flyer beside it, from the Social Media Design project.',
      design_link: 'View on Behance &nearr;',
      arc_ribbon: 'Commissions paused · archive work',
      arc_waka: 'GeekVibes · Advanced AMV',
      arc_resenha: 'Geedix · AMV',
      arc_behance: 'View on Behance &nearr;',

      serv_kicker: 'SERVICES',
      serv_title_1: 'Pricing',
      serv_title_2: 'table',
      price_currency: 'Prices in US dollars ($).',
      rule_how: 'Each row already includes everything from the level above. Anything marked with + is what it adds.',
      rule_lang: 'Another subtitle language: +50% on top of the chosen level.',
      rule_neg: 'Channels and recurring projects get a flat package rate.',
      stab_subtitles: 'YouTube Subtitles',
      stab_design: 'Flyers & Design',
      stab_music: 'Songwriting',
      stab_paused: 'Editing & Overlays (Paused)',

      contact_kicker: 'CONTACT',
      contact_title_1: 'My',
      contact_title_2: 'socials',
      contact_lead: 'For subtitle commissions, lyrics & melody composition, flyers/thumbnails or collaborations, reach out anytime:',
      contact_socials: 'SOCIALS',
      copy_hint: '(click to copy)',
      channels_title: 'WHERE TO LISTEN TO MY MUSIC',
      ch_guri: 'Original songs on YouTube',
      ch_guri_sp_title: 'oGuriTrash on Spotify',
      ch_guri_sp: 'Original songs on streaming',
      ch_tenshy: 'Geek songs & Portuguese adaptations',
      ch_tenshy_sp_title: 'Tenshy on Spotify',
      ch_tenshy_sp: 'Adaptations and geek songs on streaming',
      footer_line: 'TENSHO (テンショ) — YUJI (@OTENSHY)',

      toast_discord: 'Discord copied: @otenshy',
      lvl: 'LEVEL',
      includes: 'Includes everything from',
      sample: 'Example',
      most: 'MOST REQUESTED',
      paused: 'PAUSED',
    },
  };

  /* -------------------- PORTFOLIO SIDEBAR LINKS -------------------- */
  const portLinks = {
    subtitles: { url: 'https://www.youtube.com/playlist?list=PL4lu-e8FqgBF08r0B4RTGEPDNJxIUOQTy', pt: 'Abrir playlist completa de legendas', en: 'Open the full subtitles playlist' },
    music: { url: 'https://open.spotify.com/artist/0VdDXC1iv29nNA0W8M0WiQ', pt: 'Ouvir no Spotify', en: 'Listen on Spotify' },
    design: { url: 'https://www.behance.net/otenshy', pt: 'Ver tudo no Behance', en: 'See everything on Behance' },
    archive: { url: 'https://www.youtube.com/playlist?list=PL4lu-e8FqgBF-0pDI64kB-Vp25x1MwPAB', pt: 'Abrir playlist de AMVs', en: 'Open the AMV playlist' },
  };

  /* -------------------- PORTFOLIO QUICK LINKS (per category) -------------------- */
  const quickLinks = {
    subtitles: [
      { url: 'https://www.youtube.com/playlist?list=PL4lu-e8FqgBF08r0B4RTGEPDNJxIUOQTy', key: 'ql_all_cc' },
      { url: 'https://www.youtube.com/playlist?list=PL4lu-e8FqgBHfN5Vl2KTXq1BKvwql28jQ', key: 'ql_en_cc' },
      { url: 'https://www.behance.net/otenshy', key: 'ql_behance' },
    ],
    music: [
      { url: 'https://www.youtube.com/@otenshy', label: 'YouTube @otenshy' },
      { url: 'https://www.youtube.com/@oGuriTrash', label: 'YouTube @oGuriTrash' },
      { url: 'https://open.spotify.com/artist/0VdDXC1iv29nNA0W8M0WiQ', label: 'Spotify' },
    ],
    design: [
      { url: 'https://www.behance.net/gallery/203866311/Ilustracoes', key: 'ql_ilustra' },
      { url: 'https://www.behance.net/gallery/201588295/Social-Media-Design', key: 'ql_social' },
      { url: 'https://www.behance.net/otenshy', key: 'ql_behance' },
    ],
    archive: [
      { url: 'https://www.youtube.com/playlist?list=PL4lu-e8FqgBF-0pDI64kB-Vp25x1MwPAB', key: 'ql_amv' },
      { url: 'https://www.behance.net/gallery/201588391/STREAM-OVERLAYS', key: 'ql_overlays' },
      { url: 'https://www.behance.net/otenshy', key: 'ql_behance' },
    ],
  };

  /* -------------------- PRICING (evolving columns) -------------------- */
  const L = (pt, en) => ({ pt, en });
  const P = (brl, usd, subBrl, subUsd) => ({ brl, usd, subBrl, subUsd });
  const S = (label, url) => ({ label, url });

  const pricing = {
    subtitles: [
      {
        cumulative: true,
        tiers: [
          { name: L('Legenda Básica', 'Basic Subtitles'), price: P('R$ 30', '$20'),
            add: [L('Até 2 estilos de cor', 'Up to 2 color styles'), L('Efeito karaokê sincronizado', 'Synced karaoke effect')],
            samples: [S('Amor Gruda', 'https://youtu.be/PbX-kobwT54?si=ogKuBeplAmTrPxd2')] },
          { name: L('Básica Colorida', 'Basic Colored'), price: P('R$ 40', '$30'),
            add: [L('Cores combinando com o vídeo', 'Colors matched to the video')],
            samples: [S('Acabar o Mundo', 'https://youtu.be/fCx9uoA7wxI?si=7x02IDyT60vIgII7')] },
          { name: L('Refrão Avançado', 'Advanced Chorus'), price: P('R$ 70', '$50'),
            add: [L('Efeitos contextuais personalizados no refrão', 'Custom contextual effects on the chorus')],
            samples: [S('Quebra-Cabeça', 'https://youtu.be/UYFH-9K789g?si=CsMu2uyuwKmWOpye')] },
          { name: L('Legenda Avançada', 'Advanced Subtitles'), price: P('R$ 100', '$75'), featured: true,
            add: [L('Efeitos contextuais personalizados na música inteira', 'Custom contextual effects across the whole song')],
            samples: [S('Convidado Especial', 'https://youtu.be/uWhchQMpuHI?si=9qz-8k-y8oEvhQ5N')] },
          { name: L('Tracking', 'Tracking'), price: P('R$ 150', '$100'),
            add: [L('Acompanha o movimento e as cores dos elementos do vídeo', 'Follows the motion and colors of elements in the video')],
            samples: [S('Amor Gruda (Avançada)', 'https://youtu.be/PbX-kobwT54?si=vLZOZteY6lCCPo5m')] },
        ],
      },
    ],

    design: [
      {
        cumulative: false, flat: true,
        tiers: [
          { name: L('Thumbnails YouTube', 'YouTube Thumbnails'), price: P('R$ 50', '$30'), featured: true,
            add: [L('Composição de alto impacto e leitura rápida', 'High-impact, quick-to-read composition'), L('Tratamento de luz e recorte', 'Lighting and cutout work')],
            samples: [S('Social Media Design', 'https://www.behance.net/gallery/201588295/Social-Media-Design')] },
          { name: L('Flyers & Promocionais', 'Promotional Flyers'), price: P('R$ 50', '$30'),
            add: [L('Divulgação de lançamentos, tabelas e anúncios', 'Release announcements, price sheets and promos')],
            samples: [S('Flyer de preços', 'https://www.behance.net/gallery/201588295/Social-Media-Design')] },
          { name: L('Capas & Banners', 'Covers & Banners'), price: P('R$ 50', '$30'),
            add: [L('Capas de single e banners para YouTube, X ou Twitch', 'Single covers and banners for YouTube, X or Twitch')],
            samples: [S('Portfolio 2025', 'https://www.behance.net/gallery/243682017/Portfolio-2025')] },
        ],
      },
    ],

    music: [
      {
        cumulative: false, flat: true,
        tiers: [
          { name: L('Letra & Adaptação PT-BR', 'Lyrics & PT-BR Adaptation'), price: P('Sob orçamento', 'On request'), featured: true,
            add: [L('Adaptação cantável de músicas japonesas ou em inglês', 'Singable adaptation of Japanese or English songs'), L('Letra geek/nerdcore com métrica fiel', 'Geek/nerdcore lyrics with faithful meter')],
            samples: [S('@otenshy', 'https://www.youtube.com/@otenshy')] },
          { name: L('Letra & Melodia Autoral', 'Original Lyrics & Melody'), price: P('Sob orçamento', 'On request'),
            add: [L('Melodia vocal e letra originais', 'Original vocal melody and lyrics'), L('Guia vocal de referência para produção', 'Reference vocal guide for production')],
            samples: [S('@oGuriTrash', 'https://www.youtube.com/@oGuriTrash'), S('Spotify', 'https://open.spotify.com/intl-pt/artist/42esGnYzf7tujbCLmWR6OE')] },
        ],
      },
    ],

    paused: [
      {
        title: L('AMV & Edição visual', 'AMV & Visual editing'), cumulative: true,
        tiers: [
          { name: L('AMV Básico', 'Basic AMV'), price: P('R$ 80', '$60', 'por minuto', 'per minute'),
            add: [L('Color correction', 'Color correction'), L('Texto simples sincronizado', 'Simple synced text')],
            samples: [S('Abismo', 'https://youtu.be/LOVnCZWVFgo?si=5MZTN5tioLTc0NV_')] },
          { name: L('AMV Avançado', 'Advanced AMV'), price: P('R$ 150', '$100', 'por minuto · refrão R$ 100', 'per minute · hook $75'),
            add: [L('Transições dinâmicas', 'Dynamic transitions'), L('Tipografia em movimento', 'Motion typography'), L('Máscaras', 'Masks')],
            samples: [S('Waka Eh!', 'https://youtu.be/DxrxNHVB-Xs?si=8ZDjHGlEuqbJeTRZ'), S('Resenha da Monarca', 'https://youtu.be/c24ZeLhNm7o?si=BnmirmDHjfbWqOsY')] },
          { name: L('Lyric Video', 'Lyric Video'), price: P('Sob orçamento', 'On request'),
            add: [L('Edição completa com ilustrações fornecidas', 'Full edit built around supplied illustrations'), L('Painéis de mangá ou cenas de anime', 'Manga panels or anime clips')],
            samples: [] },
        ],
      },
      {
        title: L('Stream Overlays', 'Stream Overlays'), cumulative: false,
        tiers: [
          { name: L('Emblemas de Chat', 'Chat Badges'), price: P('R$ 50', '$20'),
            add: [L('Ilustração básica personalizada', 'Custom basic illustration')], samples: [] },
          { name: L('Transição (Stinger)', 'Stinger Transition'), price: P('R$ 100', '$50'),
            add: [L('Arquivo .WebM pronto para OBS', 'OBS-ready .WebM file'), L('Track Matte e Green Screen', 'Track Matte and Green Screen')], samples: [] },
          { name: L('Pacote Base de Live', 'Basic Stream Pack'), price: P('R$ 300', '$200'),
            add: [L('Intro e Outro', 'Intro and Outro'), L('Câmera, Gameplay e React', 'Camera, Gameplay and React')],
            samples: [S('Behance', 'https://www.behance.net/gallery/201588391/STREAM-OVERLAYS')] },
        ],
      },
    ],
  };

  const t = (o) => o[state.lang];

  function renderPricing(animate = false) {
    const board = document.getElementById('pricing-board');
    const groups = pricing[state.serviceCat];
    if (!board || !groups) return;
    const d = i18n[state.lang];
    const isPaused = state.serviceCat === 'paused';
    let order = 0;

    board.classList.toggle('animate-in', animate);
    board.innerHTML = groups
      .map((g) => {
        const title = g.title
          ? `<h4 class="ladder-title paused" style="--i:${order++}">${t(g.title)} · ${d.paused}</h4>`
          : '';
        const cols = g.tiers
          .map((tier, i) => {
            const prev = i > 0 ? g.tiers[i - 1] : null;
            const useBrl = state.lang === 'pt';
            const price = useBrl ? tier.price.brl : tier.price.usd;
            const sub = useBrl ? tier.price.subBrl : tier.price.subUsd;
            const cls = ['tier-row'];
            if (tier.featured) cls.push('featured');
            if (isPaused) cls.push('paused-tier');
            const meta = [];
            if (!g.flat) meta.push(`<span class="tier-lvl">${d.lvl} ${i + 1}</span>`);
            if (tier.featured) meta.push(`<span class="tier-flag">${d.most}</span>`);
            const metaHtml = meta.length ? `<p class="tier-meta">${meta.join('')}</p>` : '';
            const inherit = g.cumulative && prev
              ? `<p class="tier-inherit">${d.includes} ${t(prev.name)}</p>`
              : '';
            const samples = tier.samples && tier.samples.length
              ? `<div class="tier-samples">${tier.samples
                  .map((s) => `<a class="sample-link" href="${s.url}" target="_blank" rel="noopener noreferrer">${d.sample}: ${s.label}&nbsp;&nearr;</a>`)
                  .join('')}</div>`
              : '';
            return `
              <article class="${cls.join(' ')}" style="--i:${order++}">
                <div class="tier-head">
                  ${metaHtml}
                  <h3 class="tier-name">${t(tier.name)}</h3>
                </div>
                <div class="tier-price">${price}${sub ? `<small>${sub}</small>` : ''}</div>
                <div class="tier-body">
                  ${inherit}
                  <ul class="tier-new">${tier.add.map((a) => `<li>${t(a)}</li>`).join('')}</ul>
                  ${samples}
                </div>
              </article>`;
          })
          .join('');

        return `<div class="ladder-group">${title}<div class="ladder${g.flat ? ' flat' : ''}">${cols}</div></div>`;
      })
      .join('');
  }

  /* -------------------- PORTFOLIO STAGES -------------------- */
  function loadPlayer(frame) {
    const f = frame.querySelector('iframe[data-src]');
    if (!f) return;
    const base = f.dataset.src;
    const src = base + (base.includes('?') ? '&' : '?') + 'autoplay=1';
    if (f.getAttribute('src') !== src) f.setAttribute('src', src);
    frame.classList.add('is-playing');
  }

  function resetPlayer(frame) {
    const f = frame.querySelector('iframe[data-src]');
    if (f) f.removeAttribute('src');
    frame.classList.remove('is-playing');
  }

  function setStage(cat) {
    state.portfolioCat = cat;
    document.querySelectorAll('.cat-link').forEach((b) => {
      const on = b.dataset.cat === cat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('.stage').forEach((s) => {
      const on = s.dataset.stage === cat;
      s.hidden = !on;
      // stop playback and return to the thumbnail when a stage is hidden
      if (!on) s.querySelectorAll('.player-frame').forEach(resetPlayer);
    });
    updateExtLink();
  }

  function updateExtLink() {
    const link = document.getElementById('port-ext-link');
    const text = document.getElementById('port-ext-text');
    const cfg = portLinks[state.portfolioCat];
    if (link && cfg) {
      link.href = cfg.url;
      text.textContent = cfg[state.lang];
    }
    renderQuickLinks();
  }

  function renderQuickLinks() {
    const box = document.getElementById('quick-playlists');
    const items = quickLinks[state.portfolioCat];
    if (!box || !items) return;
    const dict = i18n[state.lang];
    box.innerHTML = items
      .map((item) => `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.key ? dict[item.key] : item.label}</a>`)
      .join('<span>/</span>');
  }

  function initUnlisted() {
    const a = document.getElementById('unlisted-link');
    if (!a) return;
    if (UNLISTED_PLAYLIST_URL) {
      a.href = UNLISTED_PLAYLIST_URL;
      a.classList.remove('is-soon');
      a.removeAttribute('aria-disabled');
      a.querySelector('span').setAttribute('data-i18n', 'unl_open');
    }
  }

  /* -------------------- ABOUT: TABS & PROJECT ACCORDION -------------------- */
  function initAboutTabs() {
    const tabs = Array.from(document.querySelectorAll('.about-tab'));
    const panels = Array.from(document.querySelectorAll('.about-panel'));
    if (!tabs.length) return;

    const activate = (tab, focus) => {
      tabs.forEach((item) => {
        const on = item === tab;
        item.classList.toggle('active', on);
        item.setAttribute('aria-selected', String(on));
        item.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== tab.dataset.focus;
      });
      if (focus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        activate(tabs[next], true);
      });
    });
  }

  function initProjects() {
    const items = Array.from(document.querySelectorAll('.proj-item'));
    if (!items.length) return;

    items.forEach((item) => {
      const btn = item.querySelector('.proj-toggle');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const open = !item.classList.contains('is-open');
        items.forEach((other) => {
          const oBtn = other.querySelector('.proj-toggle');
          const oPanel = other.querySelector('.proj-panel');
          if (!oBtn || !oPanel) return;
          const isOpen = other === item && open;
          other.classList.toggle('is-open', isOpen);
          oBtn.setAttribute('aria-expanded', String(isOpen));
          oPanel.toggleAttribute('inert', !isOpen);
          oPanel.setAttribute('aria-hidden', String(!isOpen));
        });
      });
    });
  }

  /* -------------------- LANGUAGE -------------------- */
  function setLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    const btn = document.getElementById('lang-btn');
    if (btn) {
      btn.dataset.lang = lang;
      btn.setAttribute('aria-label', lang === 'pt' ? 'Idioma: Português (mudar para inglês)' : 'Language: English (switch to Portuguese)');
    }
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (menuBtn) {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', isOpen ? (lang === 'pt' ? 'Fechar menu' : 'Close menu') : (lang === 'pt' ? 'Abrir menu' : 'Open menu'));
    }
    const tabs = document.querySelector('.about-tabs');
    if (tabs) tabs.setAttribute('aria-label', lang === 'pt' ? 'O que eu faço' : 'What I do');
    updateExtLink();
    renderPricing();
  }

  /* -------------------- DISCORD -------------------- */
  let toastTimer = null;
  function copyDiscord(handle) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(handle.replace(/^@/, '')).catch(() => {});
    }
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = i18n[state.lang].toast_discord;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
  }

  /* -------------------- NAV -------------------- */
  function initNav() {
    const header = document.getElementById('site-header');
    const progress = header ? header.querySelector('.nav-progress') : null;
    const menuBtn = document.getElementById('mobile-menu-btn');
    const wrap = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[data-section]');

    // Scroll state + crimson reading-progress rule, updated once per frame
    let ticking = false;
    const updateScrollUI = () => {
      ticking = false;
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 20);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateScrollUI);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollUI();

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((l) => {
              const active = l.getAttribute('href') === `#${e.target.id}`;
              l.classList.toggle('active', active);
              if (active) l.setAttribute('aria-current', 'true');
              else l.removeAttribute('aria-current');
            });
          }
        });
      }, { rootMargin: '-40% 0px -45% 0px', threshold: 0 });
      sections.forEach((s) => obs.observe(s));
    }

    if (menuBtn && wrap) {
      const syncMenu = (open) => {
        wrap.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        const pt = state.lang === 'pt';
        menuBtn.setAttribute('aria-label', open ? (pt ? 'Fechar menu' : 'Close menu') : (pt ? 'Abrir menu' : 'Open menu'));
      };
      menuBtn.addEventListener('click', () => syncMenu(!wrap.classList.contains('open')));
      links.forEach((l) => l.addEventListener('click', () => syncMenu(false)));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && wrap.classList.contains('open')) {
          syncMenu(false);
          menuBtn.focus();
        }
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth > 760 && wrap.classList.contains('open')) syncMenu(false);
      });
    }
  }

  /* -------------------- INIT -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setLanguage(state.lang === 'pt' ? 'en' : 'pt');
      });
    }

    document.querySelectorAll('.cat-link').forEach((b) => b.addEventListener('click', () => setStage(b.dataset.cat)));

    document.querySelectorAll('.board-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.serviceCat = tab.dataset.serv;
        document.querySelectorAll('.board-tab').forEach((x) => {
          x.classList.toggle('active', x === tab);
          x.setAttribute('aria-selected', String(x === tab));
        });
        renderPricing(true);
      });
    });

    document.querySelectorAll('.copy-discord-btn').forEach((b) => {
      b.addEventListener('click', () => copyDiscord(b.dataset.discord || '@otenshy'));
    });

    document.querySelectorAll('.player-facade').forEach((btn) => {
      btn.addEventListener('click', () => loadPlayer(btn.closest('.player-frame')));
    });

    initAboutTabs();
    initProjects();
    initNav();
    initUnlisted();
    setStage(state.portfolioCat);
    renderPricing();
  });
})();
