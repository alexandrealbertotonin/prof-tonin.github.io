/* Monta as páginas das disciplinas a partir de conteudo.js.
   Não é preciso editar este arquivo para atualizar o site. */
(function () {
  'use strict';

  var NOME_SITE = 'Prof. Alexandre A. Tonin';

  // ---------- Ícones ----------
  function svg(tam, traco, corpo) {
    return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + traco + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + corpo + '</svg>';
  }
  var ICONES = {
    pdf: svg(20, 1.9, '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>'),
    slides: svg(20, 1.9, '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4"/><path d="M8 20h8"/>'),
    livro: svg(20, 1.9, '<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6"/>'),
    spotify: svg(20, 2.1, '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>'),
    youtube: svg(20, 2.1, '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>'),
    link: svg(20, 1.9, '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
    cartao: svg(24, 1.9, '<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6"/><path d="M8 11h6"/>'),
    seta: svg(18, 2.2, '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>'),
    voltar: svg(18, 2.2, '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>')
  };

  // ---------- Utilidades ----------
  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function linkSeguro(url) {
    url = (url || '').trim();
    if (!url) return '';
    if (/^(https?:|mailto:)/i.test(url)) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return ''; // bloqueia javascript: etc.
    return url; // caminho relativo, ex.: materiais/arquivo.pdf
  }
  function ehExterno(url) { return /^https?:/i.test(url); }

  // ---------- Leitura de conteudo.js ----------
  function ler(texto) {
    var paginas = [];
    var pag = null, secao = null, grupo = null;
    var CAMPOS = ['menu', 'area', 'resumo', 'etiqueta', 'titulo', 'descricao'];

    function alvo() {
      if (grupo) return grupo.blocos;
      if (secao) return secao.blocos;
      return null;
    }
    function addFicha(lista, partes) {
      var rotulo = (partes[0] || '').trim();
      var linha = { texto: (partes[1] || '').trim(), link: linkSeguro(partes[2]) };
      var ult = lista[lista.length - 1];
      if (ult && ult.tipo === 'fichas') {
        var f = ult.itens[ult.itens.length - 1];
        if (f && f.rotulo === rotulo) { f.linhas.push(linha); return; }
        ult.itens.push({ rotulo: rotulo, linhas: [linha] });
      } else {
        lista.push({ tipo: 'fichas', itens: [{ rotulo: rotulo, linhas: [linha] }] });
      }
    }

    texto.split(/\r?\n/).forEach(function (bruta, n) {
      var l = bruta.trim();
      if (!l || l.indexOf('//') === 0) return;

      if (l.charAt(0) === '@') {
        var id = l.slice(1).trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-');
        pag = { id: id, fichas: [], secoes: [] };
        CAMPOS.forEach(function (c) { pag[c] = ''; });
        paginas.push(pag); secao = null; grupo = null;
        return;
      }
      if (!pag) return;

      var m = l.match(/^([a-zçã]+):\s*(.*)$/i);
      var chave = m ? m[1].toLowerCase().replace('ç', 'c').replace('ã', 'a') : '';
      if (m && chave === 'ficha') {
        addFicha(alvo() || pag.fichas, m[2].split('|'));
        return;
      }
      if (m && !secao && CAMPOS.indexOf(chave) > -1) { pag[chave] = m[2].trim(); return; }

      if (/^##\s*/.test(l)) {
        if (!secao) { secao = { titulo: '', selo: '', blocos: [] }; pag.secoes.push(secao); }
        grupo = { tipo: 'grupo', titulo: l.replace(/^##\s*/, ''), blocos: [] };
        secao.blocos.push(grupo);
        return;
      }
      if (/^#\s*/.test(l)) {
        var p = l.replace(/^#\s*/, '').split('|');
        secao = { titulo: p[0].trim(), selo: (p[1] || '').trim(), blocos: [] };
        pag.secoes.push(secao); grupo = null;
        return;
      }

      var dest = alvo();
      if (!dest) { // texto solto antes da primeira seção
        secao = { titulo: '', selo: '', blocos: [] }; pag.secoes.push(secao); dest = secao.blocos;
      }

      if (l.charAt(0) === '>') { dest.push({ tipo: 'nota', texto: l.slice(1).trim() }); return; }
      if (/^-\s+/.test(l)) {
        var ult = dest[dest.length - 1];
        if (!ult || ult.tipo !== 'lista') { ult = { tipo: 'lista', itens: [] }; dest.push(ult); }
        ult.itens.push(l.replace(/^-\s+/, ''));
        return;
      }
      if (l.indexOf('|') > -1) {
        var comp = false;
        if (l.charAt(0) === '*') { comp = true; l = l.slice(1).trim(); }
        var q = l.split('|');
        var ultI = dest[dest.length - 1];
        if (!ultI || ultI.tipo !== 'itens') { ultI = { tipo: 'itens', itens: [] }; dest.push(ultI); }
        ultI.itens.push({ titulo: q[0].trim(), link: linkSeguro(q[1]), desc: (q.slice(2).join('|')).trim(), comp: comp });
        return;
      }
      dest.push({ tipo: 'paragrafo', texto: l });
    });
    return paginas;
  }

  // ---------- Montagem do HTML ----------
  function htmlItem(it) {
    var url = it.link, icone, classe = '', acao = '';
    var low = url.toLowerCase();
    if (/open\.spotify\.com|spotify\.link/.test(low)) { icone = ICONES.spotify; classe = 'verde'; }
    else if (/youtube\.com|youtu\.be/.test(low)) { icone = ICONES.youtube; classe = 'vermelho'; }
    else if (/\.pdf($|[?#])/.test(low)) { icone = /slides/i.test(it.desc + ' ' + it.titulo) && !it.comp ? ICONES.slides : ICONES.pdf; acao = 'Abrir PDF'; }
    else if (/portal\.ufsm\.br/.test(low)) { icone = ICONES.pdf; }
    else { icone = ICONES.link; }
    if (it.comp) { icone = ICONES.livro; classe = 'ouro'; }

    var miolo = '<span class="item-icone ' + classe + '">' + icone + '</span>' +
      '<span class="item-texto"><strong>' + esc(it.titulo) + '</strong>' +
      (it.desc ? '<span class="sub">' + esc(it.desc) + '</span>' : '') + '</span>';

    if (!url) {
      return '<li><div class="item sem-link">' + miolo + '<span class="item-acao em-breve">Em breve</span></div></li>';
    }
    if (acao) miolo += '<span class="item-acao">' + acao + '</span>';
    return '<li><a class="item" href="' + esc(url) + '" target="_blank" rel="noopener">' + miolo + '</a></li>';
  }

  function htmlFichas(b) {
    return '<div class="fichas">' + b.itens.map(function (f) {
      return '<div class="ficha"><span class="card-rotulo">' + esc(f.rotulo) + '</span><span class="ficha-valor">' +
        f.linhas.map(function (ln) {
          if (!ln.link) return esc(ln.texto);
          var m = ln.texto.match(/^(.*?)(\s*\([^)]*\))?$/); // "Téc. em Zootecnia (TZ)" → link só no nome
          var ext = ehExterno(ln.link) ? ' target="_blank" rel="noopener"' : '';
          return '<a href="' + esc(ln.link) + '"' + ext + '>' + esc(m[1]) + '</a>' + esc(m[2] || '');
        }).join('<br>') + '</span></div>';
    }).join('') + '</div>';
  }

  function htmlBlocos(blocos) {
    return blocos.map(function (b) {
      switch (b.tipo) {
        case 'grupo': return '<div class="grupo">' + (b.titulo ? '<h3>' + esc(b.titulo) + '</h3>' : '') + htmlBlocos(b.blocos) + '</div>';
        case 'nota': return '<p class="painel-nota">' + esc(b.texto) + '</p>';
        case 'paragrafo': return '<p class="texto">' + esc(b.texto) + '</p>';
        case 'lista': return '<ul class="lista">' + b.itens.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
        case 'itens': return '<ul class="itens">' + b.itens.map(htmlItem).join('') + '</ul>';
        case 'fichas': return htmlFichas(b);
      }
      return '';
    }).join('');
  }

  function htmlPagina(p) {
    var longa = p.descricao.length > 300;
    var h = '<div data-view="' + esc(p.id) + '" hidden>' +
      '<section class="banda disc-hero"><div class="wrap">' +
      '<a class="voltar" href="#">' + ICONES.voltar + 'Voltar ao início</a>' +
      (p.etiqueta ? '<span class="etiqueta">' + esc(p.etiqueta) + '</span>' : '') +
      '<h1>' + esc(p.titulo || p.menu) + '</h1>' +
      (p.descricao ? '<p class="disc-lead' + (longa ? ' justificado' : '') + '"' + (longa ? '' : ' style="max-width:720px"') + '>' + esc(p.descricao) + '</p>' : '') +
      (p.fichas.length ? htmlFichas(p.fichas[0]) : '') +
      '</div></section><main class="wrap conteudo">';
    p.secoes.forEach(function (s) {
      var topo = s.titulo ? '<h2>' + esc(s.titulo) + '</h2>' : '';
      if (s.selo) topo = '<div class="painel-topo">' + topo + '<span class="area">' + esc(s.selo) + '</span></div>';
      h += '<section class="painel">' + topo + htmlBlocos(s.blocos) + '</section>';
    });
    return h + '</main></div>';
  }

  function htmlCartao(p) {
    return '<a class="disc" href="#' + esc(p.id) + '"><div class="disc-topo"><span class="icone">' + ICONES.cartao + '</span>' +
      (p.area ? '<span class="area">' + esc(p.area) + '</span>' : '') + '</div>' +
      '<h3>' + esc(p.menu || p.titulo) + '</h3>' + (p.resumo ? '<p>' + esc(p.resumo) + '</p>' : '') +
      '<span class="disc-acao">Acessar disciplina ' + ICONES.seta + '</span></a>';
  }

  // ---------- Montagem ----------
  var grade = document.getElementById('grade-disciplinas');
  var menuInicio = document.getElementById('menu-inicio');
  var menuDisc = document.getElementById('menu-disciplinas');
  var paginas = [];

  if (typeof window.CONTEUDO !== 'string') {
    grade.innerHTML = '<div class="erro-conteudo"><strong>Não foi possível ler o arquivo conteudo.js.</strong><br>' +
      'Verifique se as duas linhas com o acento grave ( ` ) no início e no fim do conteúdo continuam no lugar e se não há acento grave no meio do texto.</div>';
  } else {
    paginas = ler(window.CONTEUDO);
    grade.innerHTML = paginas.map(htmlCartao).join('');
    document.getElementById('paginas').innerHTML = paginas.map(htmlPagina).join('');
    menuDisc.insertAdjacentHTML('beforeend', paginas.map(function (p) {
      return '<a href="#' + esc(p.id) + '" data-rota="' + esc(p.id) + '">' + esc(p.menu || p.titulo) + '</a>';
    }).join(''));
  }

  // ---------- Navegação ----------
  var HOME_ANCHORS = ['inicio', 'disciplinas', 'sobre', 'contato'];
  function route() {
    var h = decodeURIComponent((location.hash || '').replace('#', ''));
    var pag = null;
    paginas.forEach(function (p) { if (p.id === h) pag = p; });
    var view = pag ? pag.id : 'inicio';
    var atual = document.querySelector('[data-view]:not([hidden])');
    var mudou = !atual || atual.getAttribute('data-view') !== view;
    document.querySelectorAll('[data-view]').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== view; });
    var home = !pag;
    menuInicio.hidden = !home;
    menuDisc.hidden = home;
    menuDisc.querySelectorAll('a[data-rota]').forEach(function (a) {
      if (a.getAttribute('data-rota') === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = pag ? (pag.menu || pag.titulo) + ' – ' + NOME_SITE : NOME_SITE;
    if (home && HOME_ANCHORS.indexOf(h) > 0) {
      var el = document.getElementById(h);
      if (el) {
        var y = el.getBoundingClientRect().top + window.scrollY - document.querySelector('.topo').offsetHeight;
        window.scrollTo(0, Math.max(0, y));
      }
    } else if (mudou || !h) {
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener('hashchange', route);
  route();

  // ---------- Copiar e-mail ----------
  document.querySelectorAll('[data-copiar]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-copiar');
      var ok = function () { b.textContent = 'E-mail copiado'; setTimeout(function () { b.textContent = 'Copiar e-mail'; }, 2000); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(t).then(ok, function () { window.location.href = 'mailto:' + t; });
      } else {
        var ta = document.createElement('textarea');
        ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); ok(); } catch (e) { window.location.href = 'mailto:' + t; }
        document.body.removeChild(ta);
      }
    });
  });
})();
