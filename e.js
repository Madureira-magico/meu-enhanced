/* Meu Enhanced 2.1 — carregado pelo código curto colado no Inject. Lê os ajustes de ajustes.json. */
(function () {
  // esconde a logo já no primeiro instante (antes de ler os ajustes)
  if (!document.getElementById('me-esconde-logo')) {
    var st = document.createElement('style'); st.id = 'me-esconde-logo';
    st.textContent = '#logo,#doodle{visibility:hidden!important}'; document.head.appendChild(st);
    setTimeout(function () { var s = document.getElementById('me-esconde-logo'); if (s) s.remove(); }, 3500);
  }
  var cs = document.currentScript, base = (cs && cs.src) ? cs.src.replace(/e\.js.*$/, '') : 'https://madureira-magico.github.io/meu-enhanced/';
/* Meu Enhanced — script da página falsa (Inject). Feito para Ricardo Madureira. */
/* Meu Enhanced — script da página falsa (Inject). Feito para Ricardo Madureira. */
var RUN = function (CFG, UID, API) {
  'use strict';
  if (window.__meuEnhanced) return;
  window.__meuEnhanced = true;
  var VERSAO = CFG.versao || '1.0';
  // a logo fica escondida até sabermos se hoje tem doodle (assim não se vê a troca)
  if (!document.getElementById('me-esconde-logo')) {
    var stl = document.createElement('style'); stl.id = 'me-esconde-logo';
    stl.textContent = '#logo,#doodle{visibility:hidden!important}'; document.head.appendChild(stl);
  }
  var mostraLogo = function () { var s = document.getElementById('me-esconde-logo'); if (s) s.remove(); };
  setTimeout(mostraLogo, 3000);
  var d = document, $ = window.jQuery;
  var LS = {
    get: function (k, def) { try { var v = localStorage.getItem('me_' + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } },
    set: function (k, v) { try { localStorage.setItem('me_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var ligado = true;            // "Extras": liga/desliga o truque todo
  var ocupado = false;          // já está tratando uma revelação
  var iaIndice = -1; // IA começa sempre desligada; vale para uma busca só
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  // ---------- manter a tela acesa (Wake Lock + vídeo invisível) ----------
  // Liga sozinho no 1º toque na página (iOS exige um gesto). Não atrapalha toque/digitação.
  var acesoOn = false, wakeLockRef = null, acesoVid = null;
  var ACESO_MP4 = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMPbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAA+gAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAjl0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAIAAAACAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPoAAAAAAABAAAAAAGxbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAQABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABXG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAARxzdGJsAAAAuHN0c2QAAAAAAAAAAQAAAKhhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAIAAgBIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALmF2Y0MBQsAe/+EAF2dCwB7afiIjARAAAAMAEAAAAwAg8WLqAQAEaM48gAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAABSAAAAUgAAAABhzdHRzAAAAAAAAAAEAAAABAABAAAAAABxzdHNjAAAAAAAAAAEAAAABAAAAAQAAAAEAAAAUc3RzegAAAAAAAAKQAAAAAQAAABRzdGNvAAAAAAAAAAEAAAM/AAAAYnVkdGEAAABabWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAtaWxzdAAAACWpdG9vAAAAHWRhdGEAAAABAAAAAExhdmY2MC4xNi4xMDAAAAAIZnJlZQAAAphtZGF0AAACegYF//923EXpvebZSLeWLNgg2SPu73gyNjQgLSBjb3JlIDE2NCByMzEwOCAzMWUxOWY5IC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0IDIwMDMtMjAyMyAtIGh0dHA6Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTAgcmVmPTEgZGVibG9jaz0xOjA6MCBhbmFseXNlPTB4MToweDEgbWU9aGV4IHN1Ym1lPTIgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MCBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTAgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9MCB0aHJlYWRzPTEgbG9va2FoZWFkX3RocmVhZHM9MSBzbGljZWRfdGhyZWFkcz0wIG5yPTAgZGVjaW1hdGU9MSBpbnRlcmxhY2VkPTAgYmx1cmF5X2NvbXBhdD0wIHN0aXRjaGFibGU9MSBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTEgc2NlbmVjdXQ9NDAgaW50cmFfcmVmcmVzaD0wIHJjX2xvb2thaGVhZD0xMCByYz1jcmYgbWJ0cmVlPTEgY3JmPTIzLjAgcWNvbXA9MC42MCBxcG1pbj0wIHFwbWF4PTY5IHFwc3RlcD00IGlwX3JhdGlvPTEuNDAgYXE9MToxLjAwAIAAAAAOZYiEBj///w9FAAFC34A=';
  function pedeWakeLock() {
    try {
      if (navigator.wakeLock && navigator.wakeLock.request) {
        navigator.wakeLock.request('screen').then(function (s) {
          wakeLockRef = s;
          try { s.addEventListener('release', function () { wakeLockRef = null; }); } catch (e) {}
        }).catch(function () {});
      }
    } catch (e) {}
  }
  function tocaVideoAceso() {
    try {
      if (!acesoVid) {
        var v = d.createElement('video');
        v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
        v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.loop = true;
        v.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0.01;pointer-events:none;z-index:-9999;border:0;margin:0;padding:0';
        v.src = ACESO_MP4; (d.body || d.documentElement).appendChild(v); acesoVid = v;
      }
      var p = acesoVid.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function manterAceso() {
    if (acesoOn) return; acesoOn = true;
    pedeWakeLock(); tocaVideoAceso();
  }
  // quando a página volta a aparecer, o iOS solta o Wake Lock e pausa o vídeo: religa
  d.addEventListener('visibilitychange', function () {
    if (d.visibilityState === 'visible' && acesoOn) { pedeWakeLock(); tocaVideoAceso(); }
  });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function css(t) { var s = d.createElement('style'); s.textContent = t; d.head.appendChild(s); }
  function postInject(valor) {
    return fetch('https://11z.co/_w/' + UID + '/selection?tm=' + Date.now(), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: valor, source: 'google' }), keepalive: true
    }).catch(function () {});
  }
  function urlBusca(termo) {
    var u = 'https://www.google.com/search?q=' + encodeURIComponent(termo);
    return isIOS ? u + '&client=safari' : u;
  }
  function termoDaUrl(u) {
    try {
      var url = new URL(u, location.href);
      var p = url.searchParams;
      var t = p.get('q') || p.get('p') || p.get('k') || p.get('search_query');
      if (t) return t;
      var m = url.pathname.match(/\/wiki\/(.+)$/);
      if (m) return decodeURIComponent(m[1]).replace(/_/g, ' ');
    } catch (e) {}
    return null;
  }
  // mantém o mesmo destino (Imagens, Maps, YouTube, Wiki…), só troca a palavra pela resposta da IA
  function trocaTermo(u, novo) {
    try {
      var url = new URL(u, location.href), ps = url.searchParams, achou = false;
      ['q', 'p', 'k', 'search_query', 'oq'].forEach(function (k) { if (ps.has(k)) { ps.set(k, novo); achou = true; } });
      if (achou) { url.search = ps.toString(); return url.href; }
      if (/\/wiki\/.+$/.test(url.pathname)) { url.pathname = url.pathname.replace(/\/wiki\/.+$/, '/wiki/' + encodeURIComponent(novo.replace(/ /g, '_'))); return url.href; }
    } catch (e) {}
    return urlBusca(novo);
  }

  // ---------- estilos ----------
  css(
    '#me-ft{position:relative;width:100%;min-height:70px;background:#f2f2f2;text-align:center;line-height:33px;border-top:1px solid #dadce0;padding:7px 0;font-size:13px;font-family:Roboto,Arial,sans-serif}' +
    '#me-ft a{display:inline-block;padding:0 10px;color:#70757a;text-decoration:none}' +
    '#me-pais{position:absolute;top:-37px;left:0;width:100%;height:36px;background:#f2f2f2;color:#666;font-size:16px;line-height:36px;padding-left:10px;text-align:left;box-sizing:border-box}' +
    '#me-pais:empty{visibility:hidden}' +
    '#me-sb{position:fixed;top:0;left:-62%;width:60%;height:100%;background:#fff;z-index:6500;overflow-y:auto;padding-top:20px;transition:left .3s ease;font-family:Roboto,Arial,sans-serif}' +
    'body.me-sb-on #me-sb{left:0}' +
    '#me-sb-fundo{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:6000;opacity:0;visibility:hidden;transition:opacity .3s}' +
    'body.me-sb-on #me-sb-fundo{opacity:1;visibility:visible}' +
    '#me-sb a{display:block;padding:10px 10px 10px 20px;color:#333;text-decoration:none;font-size:15px}' +
    '#me-bt{position:relative;top:-37px;right:16px;width:137px;float:right;text-align:right}' +
    'html.search-focus #me-bt{display:none}' +
    '#me-bt a{display:inline-block;margin:0 10px;width:25px}#me-bt svg{width:25px;display:block}' +
    '.search-bar input{padding-right:135px}html.search-focus .search-bar input{padding-right:45px}' +
    '#me-form{position:absolute;top:-37px;left:0;width:100%;height:36px;margin:0;padding:0;z-index:9000}' +
    '#me-auto{position:absolute;inset:0;width:100%;height:36px;opacity:.01;border:0;margin:0;padding:0;font-size:16px;background:transparent;color:transparent;caret-color:transparent}' +
    'html.search-focus #me-form,html.search-focus #me-ft{display:none}' +
    '#me-extra{position:absolute;width:1px;height:1px;overflow:hidden;opacity:.01}' +
    '.me-lbl{position:absolute;width:1px;height:1px;font-size:1px;color:transparent;pointer-events:none}' +
    '#me-ia{display:none;padding:0 16px;font-family:Roboto,Arial,sans-serif}' +
    'body.me-ia-on #me-ia{display:block}body.me-ia-on .trending{display:none!important}' +
    '#me-ia .t{font-size:20px;padding:14px 0 6px}' +
    '#me-ia button{display:flex;width:100%;align-items:center;gap:12px;min-height:48px;border:0;border-bottom:1px solid #ebebeb;background:none;font-size:16px;color:#202124;text-align:left;padding:0}' +
    '#me-ia button .v{width:18px;color:#1a73e8;font-weight:700}' +
    '.trending .trend.me-marca .text{font-weight:500}' +
    'body.me-escuro,body.me-escuro #gb-main,body.me-escuro .search-bar,body.me-escuro #search-box{background:#202124!important;color:#e8eaed!important}' +
    'body.me-escuro .trending .title,body.me-escuro .trending .trend .text,body.me-escuro .suggestion-text,body.me-escuro #me-sb a,body.me-escuro #me-ia button{color:#e8eaed!important}' +
    'body.me-escuro #me-ft,body.me-escuro #me-pais{background:#171717!important;border-color:#333!important}body.me-escuro #me-ft a{color:#9aa0a6!important}' +
    'body.me-escuro #me-sb,body.me-escuro #me-ia{background:#1f1f1f}body.me-escuro svg path{fill:#bdc1c6}' +
    'body.me-escuro .search-bar input{border-color:#5f6368!important}'
  );

  // ---------- ícones ----------
  var IC = {
    ia: '<svg viewBox="0 -960 960 960"><path fill="#545454" d="M740-560q-1,0-8-6q-16-61-60.5-105.5T566-732q-2-1-6-8q0-2 6-8q61-16 105.5-60.5T732-914q1-2 8-6q2,0 8,6q17,61 61,105.5T914-748q2,0 6,8q0,1-6,8q-61,16-105.5,60.5T748-566q0,2-8,6Zm44,440L534-370q-34,25-73,37.5T380-320q-109,0-184.5-75.5T120-580t75.5-184.5T380-840q29,0 57,6.5T491-815l-40,70q-17-8-35-11.5T380-760q-75,0-127.5,52.5T200-580t52.5,127.5T380-400q69,0 120-45.5T559-560h80q-3,36-15,70.5T590-426L840-176l-56,56Z"/></svg>',
    mic: '<svg viewBox="0 -960 960 960"><path fill="#545454" d="M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm-40 280v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Z"/></svg>',
    cam: '<svg viewBox="0 -960 960 960"><path fill="#545454" d="M480-320q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Zm240 160q-33 0-56.5-23.5T640-240q0-33 23.5-56.5T720-320q33 0 56.5 23.5T800-240q0 33-23.5 56.5T720-160Zm-440 40q-66 0-113-47t-47-113v-80h80v80q0 33 23.5 56.5T280-200h200v80H280Zm480-320v-160q0-33-23.5-56.5T680-680H280q-33 0-56.5 23.5T200-600v120h-80v-120q0-66 47-113t113-47h80l40-80h160l40 80h80q66 0 113 47t47 113v160h-80Z"/></svg>'
  };

  // ---------- ações dos itens de menu ----------
  var toggles = [];
  function textoToggle(it) {
    var on = it.acao === 'escuro' ? d.body.classList.contains('me-escuro')
      : it.acao === 'ia' ? iaIndice >= 0 : it.acao === 'glitch' ? glitchOn : ligado;
    return on ? (it.nomeLigado || it.nome) : (it.nomeDesligado || it.nome);
  }
  function atualizaToggles() { toggles.forEach(function (p) { p.el.textContent = textoToggle(p.it); }); }
  function executa(it, ev) {
    ev.preventDefault();
    d.body.classList.remove('me-sb-on');
    if (it.tipo === 'toggle') {
      if (it.acao === 'escuro') d.body.classList.toggle('me-escuro');
      else if (it.acao === 'ia') { escolheIA(iaIndice >= 0 ? -1 : 0); }
      else if (it.acao === 'glitch') { glitchOn = !glitchOn; }
      else { ligado = !ligado; var a = d.getElementById('me-form'); if (a) a.style.display = ligado ? '' : 'none'; }
      atualizaToggles();
      return;
    }
    if (it.tipo !== 'link' || !it.url) return;
    if (it.abrir === 'nova') {
      var w = window.open(it.url, '_blank');
      var s = parseFloat(it.fecharApos);
      if (w && s > 0) setTimeout(function () { try { w.close(); } catch (e) {} }, s * 1000);
    } else {
      location.replace(it.url);
    }
  }
  function montaLinks(cont, itens) {
    (itens || []).forEach(function (it) {
      var a = d.createElement('a');
      a.href = it.tipo === 'link' && it.url ? it.url : '#';
      if (it.tipo === 'toggle') { toggles.push({ el: a, it: it }); a.textContent = textoToggle(it); }
      else a.textContent = it.nome || '';
      a.addEventListener('click', function (e) { executa(it, e); });
      cont.appendChild(a);
    });
  }

  // ---------- IA ----------
  var modos = (CFG.ia && CFG.ia.modos || []).filter(function (m) { return m.mostrar !== false && m.instrucao; });
  function marcaPista() {
    var tr = d.querySelectorAll('.trending > .trend');
    for (var i = 0; i < tr.length; i++) tr[i].classList.toggle('me-marca', i === iaIndice);
  }
  function escolheIA(i) {
    iaIndice = (i >= 0 && i < modos.length) ? i : -1;
    d.body.classList.remove('me-ia-on');
    montaListaIA(); marcaPista(); atualizaToggles();
  }
  function montaListaIA() {
    var box = d.getElementById('me-ia'); if (!box) return;
    var h = '<div class="t">' + esc(CFG.ia && CFG.ia.tituloLista || 'Pesquisas recentes') + '</div>';
    modos.forEach(function (m, i) {
      h += '<button type="button" data-i="' + i + '"><span class="v">' + (i === iaIndice ? '✓' : '') + '</span><span>' + esc(m.nome) + '</span></button>';
    });
    h += '<button type="button" data-i="-1"><span class="v">' + (iaIndice < 0 ? '✓' : '') + '</span><span>' + esc(CFG.ia && CFG.ia.nomeDesligado || 'Limpar histórico') + '</span></button>';
    box.innerHTML = h;
  }
  function desligaIA() { iaIndice = -1; d.body.classList.remove('me-ia-on'); montaListaIA(); marcaPista(); atualizaToggles(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) { ocupado = false; desligaIA(); } });
  function abreFechaIA(e) { if (e) e.preventDefault(); if (!ligado || !modos.length) return; montaListaIA(); d.body.classList.toggle('me-ia-on'); }
  function perguntaIA(termo, idx) {
    var m = modos[idx == null ? iaIndice : idx];
    var ctrl = new AbortController(); setTimeout(function () { ctrl.abort(); }, 12000);
    var p = m.instrucao + '\nTexto digitado: {x}\nResponda só com o resultado, sem explicação, sem aspas e sem ponto final, em no máximo 8 palavras. Nomes de filmes, músicas e obras como são conhecidos no Brasil.';
    return fetch(API + '/ai?q=' + encodeURIComponent(termo) + '&p=' + encodeURIComponent(p) + '&_=' + Date.now(), { cache: 'no-store', signal: ctrl.signal })
      .then(function (r) { return r.json(); })
      .then(function (j) { return String(j && j.answer || '').trim().replace(/^["“']|["”'.]$/g, ''); })
      .catch(function () { return ''; });
  }

  // ---------- interceptar a ida para a busca ----------
  var buscaPropria = false;
  d.addEventListener('submit', function () { buscaPropria = true; }, true);
  d.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.suggestion')) buscaPropria = true; }, true);
  var original = window.replaceUrl || function (u) { location.replace(u); };

  // ---------- glitch: a tela treme, apaga e escreve a palavra que chegou ----------
  var G = CFG.glitch || {};
  var glitchOn = !!G.ligado;
  function espera(s) { return new Promise(function (r) { setTimeout(r, Math.max(0, +s || 0) * 1000); }); }
  function vibra(ms) { try { if (navigator.vibrate && G.vibrar !== false) navigator.vibrate(ms); } catch (e) {} }
  function fazGlitch(texto, url) {
    var main = d.getElementById('gb-main') || d.body, sb = d.getElementById('search-box');
    var alvos = [].slice.call(d.querySelectorAll('.trending .trend .text, .trending .title, #me-ft a, #me-pais, .suggestion-text, #web, #images'));
    alvos.forEach(function (e) { e.__orig = e.textContent; });
    function embaralha(qtd) {
      alvos.forEach(function (e) {
        var o = e.__orig || ''; e.textContent = o.split('').map(function (c, i) {
          if (c === ' ' || Math.random() > qtd) return c;
          var L = String.fromCharCode(97 + Math.floor(Math.random() * 26)); return c === c.toUpperCase() ? L.toUpperCase() : L;
        }).join('');
      });
    }
    function periodo(seg, cada, fn) { return new Promise(function (r) { var t = setInterval(fn, cada); setTimeout(function () { clearInterval(t); r(); }, (+seg || 0) * 1000); }); }
    return espera(G.esperar).then(function () {
      main.style.transition = 'filter 50ms';
      return periodo(G.borrar, 50, function () { var v = Math.random() * (+G.forcaBorrao || 3); main.style.filter = 'blur(' + v.toFixed(1) + 'px)'; if (v > 2) vibra(30); });
    }).then(function () {
      main.style.transition = 'none';
      return periodo(G.piscar, 50, function () { var v = Math.floor(Math.random() * 100); main.style.filter = 'invert(' + v + '%)'; if (v > 60) vibra(30); });
    }).then(function () {
      main.style.filter = 'none';
      return periodo(G.tremer, 60, function () {
        embaralha(0.5); main.style.transform = 'translate(' + (Math.random() * 6 - 3).toFixed(1) + 'px,' + (Math.random() * 4 - 2).toFixed(1) + 'px)';
      });
    }).then(function () {
      main.style.transform = ''; embaralha(0);
      return new Promise(function (r) {
        var t = setInterval(function () { if (!sb || !sb.value) { clearInterval(t); r(); return; } sb.value = sb.value.slice(0, -1); }, 1000 / Math.max(1, +G.apagar || 6));
      });
    }).then(function () { return espera(G.esperarDigitar); }).then(function () {
      return new Promise(function (r) {
        var i = 0, t = setInterval(function () { if (!sb) { clearInterval(t); r(); return; } i++; sb.value = texto.slice(0, i); vibra(20); if (i >= texto.length) { clearInterval(t); r(); } }, 1000 / Math.max(1, +G.digitar || 3));
      });
    }).then(function () { return espera(G.esperarFinal); }).then(function () { original(url); });
  }

  window.replaceUrl = function (u) {
    if (typeof u === 'string' && u.indexOf('%F0%9F%91%A4') !== -1) return; // dados do autofill: não sai da página
    if (ultimoAuto && termoDaUrl(u) === ultimoAuto) return;
    if (ocupado) return;
    var termo = termoDaUrl(u);
    var propria = buscaPropria; buscaPropria = false;
    var iaAtiva = ligado && iaIndice >= 0 && !!modos[iaIndice];
    if (!termo || !ligado) return original(u);
    var modoUsado = iaIndice;
    if (iaAtiva) desligaIA();
    if (propria) {
      if (!iaAtiva) return original(u);
      // este celular é o do espectador: ele vê a busca normal, a resposta vai só para você
      ocupado = true;
      var foi = false; var vai = function () { if (!foi) { foi = true; original(u); } };
      perguntaIA(termo, modoUsado).then(function (r) { if (r && CFG.ia.enviarInject !== false) return postInject(r); }).then(vai);
      setTimeout(vai, 6000);
      return;
    }
    // chegou uma busca de outro aparelho (ou do seu Inject)
    if (!iaAtiva && !glitchOn) return original(u);
    ocupado = true;
    var mostra = function (texto, url) { if (glitchOn) fazGlitch(texto, url); else original(url); };
    if (!iaAtiva) return mostra(termo, u);
    // este é o seu celular (virado para baixo): pergunta à IA e abre a revelação
    perguntaIA(termo, modoUsado).then(function (r) {
      if (!r) return mostra(termo, u);
      if (CFG.ia.enviarInject !== false) postInject(r);
      mostra(r, trocaTermo(u, r));
    });
  };

  // ---------- autofill: nome e aniversário ----------
  var SIGNOS = [['♑', 'Capricórnio', 120], ['♒', 'Aquário', 219], ['♓', 'Peixes', 321], ['♈', 'Áries', 421], ['♉', 'Touro', 521], ['♊', 'Gêmeos', 621], ['♋', 'Câncer', 723], ['♌', 'Leão', 823], ['♍', 'Virgem', 923], ['♎', 'Libra', 1023], ['♏', 'Escorpião', 1122], ['♐', 'Sagitário', 1222], ['♑', 'Capricórnio', 1300]];
  function signo(dia, mes) { var n = mes * 100 + dia; for (var i = 0; i < SIGNOS.length; i++) if (n < SIGNOS[i][2]) return SIGNOS[i]; return SIGNOS[0]; }
  function lerData(s) {
    s = (s || '').trim(); if (!s) return null;
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return { a: +m[1], m: +m[2], d: +m[3] };
    var p = s.split(/[^\d]+/).filter(Boolean).map(Number); if (p.length < 3) return null;
    var ordem = 'dma';
    try { ordem = new Intl.DateTimeFormat().formatToParts(new Date(2000, 10, 22)).filter(function (x) { return /day|month|year/.test(x.type); }).map(function (x) { return x.type[0]; }).join('').replace('y', 'a'); } catch (e) {}
    var o = {}; ordem.split('').forEach(function (k, i) { o[k] = p[i]; });
    if (o.a < 100) o.a += o.a > 30 ? 1900 : 2000;
    return o.d && o.m && o.a ? { a: o.a, m: o.m, d: o.d } : null;
  }
  function idade(dt) { var h = new Date(), a = h.getFullYear() - dt.a; if (h.getMonth() + 1 < dt.m || (h.getMonth() + 1 === dt.m && h.getDate() < dt.d)) a--; return a; }
  var enviouAuto = false, ociosoT = null, ultimoAuto = '';
  function v(id) { var x = d.getElementById(id); return x ? String(x.value || '').trim() : ''; }
  // junta o que o iPhone preenche (nome, sobrenome, telefone, aniversário) e só manda tudo no final
  function capturaAuto() {
    if (enviouAuto || !ligado) return;
    if (!v('me-auto') && !v('me-sobrenome') && !v('me-tel') && !v('me-niver')) return;
    // sempre que chega algo novo, reinicia a espera; manda quando parar de preencher por ~4,5s
    clearTimeout(ociosoT);
    ociosoT = setTimeout(enviaAuto, 4500);
  }
  function enviaAuto() {
    if (enviouAuto) return;
    clearTimeout(ociosoT);
    var primeiro = v('me-auto'), sobre = v('me-sobrenome'), tel = v('me-tel');
    var nome = (primeiro + ' ' + sobre).trim();
    if (!nome) return;
    enviouAuto = true;
    var E = CFG.extras || {}, fmt = E.formatoAuto || 'completo', comTel = E.autoTelefone !== false && tel;
    var dt = lerData(v('me-niver')), sg = dt ? signo(dt.d, dt.m) : null;
    var dd = dt ? ('0' + dt.d).slice(-2) + '/' + ('0' + dt.m).slice(-2) : '';
    var msg;
    if (fmt === 'curto') {
      msg = [primeiro || nome, dd, sg ? sg[0] : ''].filter(Boolean).join(' ');
      if (comTel) msg += ' · ' + tel;
    } else if (fmt === 'medio') {
      msg = [nome, dt ? dd + '/' + dt.a : '', sg ? sg[1] : '', comTel ? tel : ''].filter(Boolean).join(' · ');
    } else {
      var linhas = ['👤 ' + nome];
      if (comTel) linhas.push('📞 ' + tel);
      if (dt) { linhas.push('🎂 ' + dd + '/' + dt.a + ' (' + idade(dt) + ' anos)'); linhas.push(sg[0] + ' ' + sg[1]); }
      msg = linhas.join('\n');
    }
    ultimoAuto = msg;
    postInject(msg);
    try { if (d.activeElement) d.activeElement.blur(); } catch (x) {}
    var f = d.getElementById('me-form'); if (f) f.remove();
  }

  // ---------- montar tudo quando a página do Inject estiver pronta ----------
  function monta() {
    var main = d.getElementById('gb-main') || d.body;
    var sb = d.getElementById('search-box');
    if (!sb) return setTimeout(monta, 100);

    // textos
    var t = CFG.textos || {};
    function aplicaTextos() {
      if (t.fazerLogin) { var si = d.querySelector('#signin div') || d.getElementById('signin'); if (si) si.textContent = t.fazerLogin; }
      var tt = d.querySelector('.trending .title'); if (tt && t.pesquisasEmAlta) tt.textContent = t.pesquisasEmAlta;
    }
    aplicaTextos(); setTimeout(aplicaTextos, 2500); setTimeout(aplicaTextos, 6000);
    if (CFG.extras && CFG.extras.autocorrecao === false) { sb.setAttribute('autocorrect', 'off'); sb.setAttribute('spellcheck', 'false'); }
    if (CFG.extras && CFG.extras.temaPadrao === 'escuro') d.body.classList.add('me-escuro');

    // frases da lupa
    var frases = (CFG.frases && CFG.frases.length) ? CFG.frases.slice() : [''];
    var fi = 0;
    function proximaFrase() { if (!ligado) { sb.focus(); return; } sb.value = frases[fi]; fi = (fi + 1) % frases.length; if (sb.value) $(sb).keyup(); }
    var lupa = d.querySelector('.magnifier');
    if (lupa) lupa.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); proximaFrase(); });
    proximaFrase();

    // botões na barra de busca
    var bt = d.createElement('div'); bt.id = 'me-bt';
    bt.innerHTML = '<a href="#" id="me-b-ia" aria-label="Pesquisa com IA">' + IC.ia + '</a><a href="#" id="me-b-mic" aria-label="Pesquisa por voz">' + IC.mic + '</a><a href="#" id="me-b-cam" aria-label="Pesquisa por imagem">' + IC.cam + '</a>';
    var form = d.getElementById('form'); (form || sb.parentNode).appendChild(bt);
    var B = CFG.botoes || {};
    function acaoBotao(nome, e) {
      e.preventDefault();
      var acao = B[nome] || ({ ia: 'ia', mic: 'url', cam: 'escuro' })[nome];
      if (acao === 'ia') abreFechaIA();
      else if (acao === 'escuro') { d.body.classList.toggle('me-escuro'); atualizaToggles(); }
      else if (acao === 'url') { var fb = d.getElementById('fakebar'); if (fb) fb.click(); }
      else if (acao === 'frase') proximaFrase();
    }
    d.getElementById('me-b-ia').addEventListener('click', function (e) { acaoBotao('ia', e); });
    d.getElementById('me-b-mic').addEventListener('click', function (e) { acaoBotao('mic', e); });
    d.getElementById('me-b-cam').addEventListener('click', function (e) { acaoBotao('cam', e); });

    // lista escondida da IA (aparece no lugar das pesquisas em alta)
    var ia = d.createElement('div'); ia.id = 'me-ia';
    var tr = d.querySelector('.trending');
    if (tr && tr.parentNode) tr.parentNode.insertBefore(ia, tr); else main.appendChild(ia);
    ia.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) escolheIA(+b.getAttribute('data-i')); });
    montaListaIA();
    setTimeout(marcaPista, 1500); setTimeout(marcaPista, 4000);

    // rodapé
    var ft = d.createElement('div'); ft.id = 'me-ft';
    var pais = d.createElement('div'); pais.id = 'me-pais'; pais.textContent = (t.pais == null ? 'Brasil' : t.pais);
    ft.appendChild(pais);
    montaLinks(ft, CFG.rodape);
    main.appendChild(ft);

    // menu lateral
    var fundo = d.createElement('div'); fundo.id = 'me-sb-fundo';
    var side = d.createElement('div'); side.id = 'me-sb';
    montaLinks(side, CFG.menu);
    d.body.appendChild(fundo); d.body.appendChild(side);
    fundo.addEventListener('click', function () { d.body.classList.remove('me-sb-on'); });
    var burger = d.querySelector('.burger-menu');
    if (burger) burger.addEventListener('click', function () { if (ligado) d.body.classList.toggle('me-sb-on'); });

    // autofill (nome e aniversário)
    if (!CFG.extras || CFG.extras.autofill !== false) {
      ft.insertAdjacentHTML('beforeend', '<form id="me-form" autocomplete="on" action="#">' +
        '<label class="me-lbl" for="me-auto">First Name</label><input id="me-auto" type="text" name="fname" autocomplete="given-name">' +
        '<div id="me-extra"><label class="me-lbl" for="me-sobrenome">Last Name</label><input id="me-sobrenome" type="text" name="lname" autocomplete="family-name">' +
        '<label class="me-lbl" for="me-tel">Phone</label><input id="me-tel" type="tel" name="phone" autocomplete="tel">' +
        '<label class="me-lbl" for="me-niver">Birthday</label><input id="me-niver" type="text" name="bday" autocomplete="bday"></div></form>');
      var fm = d.getElementById('me-form');
      fm.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); enviaAuto(); });
      var campos = ['me-auto', 'me-sobrenome', 'me-tel', 'me-niver'];
      campos.forEach(function (id) {
        var el = d.getElementById(id);
        el.addEventListener('input', capturaAuto);
        el.addEventListener('change', capturaAuto);
        // se o teclado fechou de vez (ninguém mais está num campo), manda o que já tem
        el.addEventListener('blur', function () {
          setTimeout(function () {
            if (enviouAuto) return;
            var a = d.activeElement;
            if (a && campos.indexOf(a.id) !== -1) return; // só pulou para outro campo: continua esperando
            if (v('me-auto') || v('me-sobrenome') || v('me-tel') || v('me-niver')) enviaAuto();
          }, 900);
        });
      });
    }

    // ---------- doodle do dia: o nosso ganha sempre e não deixa o Inject trocar ----------
    if (!CFG.extras || !CFG.extras.doodle) { mostraLogo(); }
    else {
      var lg = d.getElementById('logo'), dd = d.getElementById('doodle'), img = d.getElementById('doodleImg');
      var modo = 'logo';       // 'logo' = logo normal; 'doodle' = logo especial
      // mantém o que decidimos, desfazendo qualquer troca que o Inject tente fazer
      function aplica() {
        if (!lg || !dd) return;
        if (modo === 'doodle') { if (lg.style.display !== 'none') lg.style.display = 'none'; if (dd.hidden) dd.hidden = false; if (dd.style.display === 'none') dd.style.display = 'block'; }
        else { if (dd.style.display !== 'none') dd.style.display = 'none'; if (!dd.hidden) dd.hidden = true; if (lg.style.display === 'none' || !lg.style.display) lg.style.display = 'block'; }
      }
      if (lg && dd) {
        var obs = new MutationObserver(aplica);
        obs.observe(lg, { attributes: true, attributeFilter: ['style'] });
        obs.observe(dd, { attributes: true, attributeFilter: ['style', 'hidden'] });
        var fim = Date.now() + 15000, vig = setInterval(function () { aplica(); if (Date.now() > fim) { clearInterval(vig); obs.disconnect(); } }, 500);
      }
      var urlClaro = '', urlEscuro = '';
      function escuroAtivo() { return !!(d.body && d.body.classList.contains('me-escuro')); }
      function urlTema() { return (escuroAtivo() && urlEscuro) ? urlEscuro : urlClaro; }
      var poeDoodle = function (url) {
        if (!url || !img || !dd || !lg) { modo = 'logo'; aplica(); mostraLogo(); return false; }
        img.onload = function () { modo = 'doodle'; aplica(); mostraLogo(); };
        img.onerror = function () { modo = 'logo'; aplica(); mostraLogo(); };
        img.style.maxHeight = '140px'; img.src = url; return true;
      };
      // ao alternar claro/escuro na página (toque no ícone), troca o doodle pela versão certa
      if (lg && dd) {
        var obsTema = new MutationObserver(function () {
          if (modo !== 'doodle' || !urlClaro || !img) return;
          var nova = urlTema();
          if (nova && img.src !== nova) img.src = nova;
        });
        obsTema.observe(d.body, { attributes: true, attributeFilter: ['class'] });
      }
      var ymd = function (x) { return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); };
      var hoje = ymd(new Date()), ontem = ymd(new Date(Date.now() - 864e5));  // aceita hoje ou ontem: fecha o buraco da virada do dia
      fetch('https://madureira-magico.github.io/meu-enhanced/doodle.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j && j.url && (j.data === hoje || j.data === ontem)) {
            urlClaro = j.url; urlEscuro = j.urlEscuro || j.url; poeDoodle(urlTema());
          } else throw 0;
        })
        .catch(function () {
          fetch('https://11z.co/_w/' + UID + '/local?ts=' + Date.now()).then(function (r) { return r.json(); })
            .then(function (j) { if (j && j.doodleUrl) { urlClaro = j.doodleUrl; urlEscuro = j.doodleUrl; poeDoodle(j.doodleUrl); } else { modo = 'logo'; aplica(); mostraLogo(); } })
            .catch(function () { modo = 'logo'; aplica(); mostraLogo(); });
        });
    }
    console.log('Meu Enhanced ' + VERSAO + ' ativo');
  }
  // liga o 'manter aceso' no primeiro toque (a não ser que a config desligue)
  if (!CFG.extras || CFG.extras.manterAceso !== false) {
    d.addEventListener('touchend', manterAceso, { once: true, passive: true });
    d.addEventListener('click', manterAceso, { once: true });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', monta); else monta();
};

  fetch(base + 'ajustes.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (A) { RUN(A.cfg, window.__meUid || A.uid || '13579', A.api || ''); })
    .catch(function (e) { var s = document.getElementById('me-esconde-logo'); if (s) s.remove(); console.log('Meu Enhanced: não consegui ler os ajustes', e); });
})();
