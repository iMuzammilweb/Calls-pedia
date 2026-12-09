/* Callspeedia — small, dependency-free site script */
(function () {
  'use strict';

  /* Sticky header shadow */
  var header = document.querySelector('[data-header]');
  var onScroll = function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  var mnav = document.querySelector('[data-mnav]');
  var burger = document.querySelector('[data-burger]');
  var lastFocus = null;
  function openNav() {
    if (!mnav) return;
    lastFocus = document.activeElement;
    mnav.classList.add('is-open');
    mnav.setAttribute('aria-hidden', 'false');
    burger && burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
    var first = mnav.querySelector('.mnav-panel a, .mnav-panel button');
    first && setTimeout(function () { first.focus(); }, 50);
  }
  function closeNav() {
    if (!mnav || !mnav.classList.contains('is-open')) return;
    mnav.classList.remove('is-open');
    mnav.setAttribute('aria-hidden', 'true');
    burger && burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  burger && burger.addEventListener('click', openNav);
  document.querySelectorAll('[data-mnav-close]').forEach(function (b) { b.addEventListener('click', closeNav); });
  mnav && mnav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeNav(); closeMega(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1023) closeNav(); });

  /* Mega menu — hover on desktop (CSS), tap/keyboard toggle as fallback */
  var mega = document.querySelector('[data-mega]');
  var trigger = mega && mega.querySelector('.mega-trigger');
  function closeMega() {
    if (!mega) return;
    mega.classList.remove('open');
    trigger && trigger.setAttribute('aria-expanded', 'false');
  }
  if (mega && trigger) {
    var hoverCapable = window.matchMedia('(hover: hover)').matches;
    trigger.addEventListener('click', function (e) {
      if (!hoverCapable && !mega.classList.contains('open')) {
        e.preventDefault();
        mega.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
    mega.addEventListener('mouseenter', function () { trigger.setAttribute('aria-expanded', 'true'); });
    mega.addEventListener('mouseleave', function () { closeMega(); });
    document.addEventListener('click', function (e) { if (!mega.contains(e.target)) closeMega(); });
    mega.addEventListener('focusout', function (e) { if (!mega.contains(e.relatedTarget)) closeMega(); });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Portfolio filter */
  var grid = document.querySelector('[data-portfolio]');
  if (grid) {
    var buttons = document.querySelectorAll('[data-filter]');
    var empty = document.querySelector('[data-empty]');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        var shown = 0;
        buttons.forEach(function (x) {
          var on = x === b;
          x.classList.toggle('is-active', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        grid.querySelectorAll('[data-cats]').forEach(function (card) {
          var show = f === 'all' || (' ' + card.getAttribute('data-cats') + ' ').indexOf(' ' + f + ' ') > -1;
          card.hidden = !show;
          if (show) { shown++; card.classList.add('in'); }
        });
        if (empty) empty.hidden = shown > 0;
      });
    });
  }

  /* Forms: redirect to our thank-you page, preselect service, loading state */
  var params = new URLSearchParams(window.location.search);
  var wanted = params.get('service');
  document.querySelectorAll('[data-form]').forEach(function (form) {
    var next = form.querySelector('[data-next]');
    if (next && /^https?:/.test(window.location.protocol)) next.value = window.location.origin + '/thank-you/';
    if (wanted) {
      var opt = form.querySelector('option[data-slug="' + wanted.replace(/[^a-z0-9-]/gi, '') + '"]');
      if (opt) opt.selected = true;
    }
    form.addEventListener('submit', function () {
      var btn = form.querySelector('[data-submit]');
      if (btn) {
        btn.disabled = true;
        var label = btn.querySelector('span');
        if (label) label.textContent = 'Sending…';
      }
    });
  });

  /* Statement text fills in word by word as it scrolls through the viewport */
  var fills = document.querySelectorAll('[data-fill]');
  if (fills.length && !reduce) {
    var ticking = false;
    var paint = function () {
      ticking = false;
      var vh = window.innerHeight;
      fills.forEach(function (el) {
        var r = el.getBoundingClientRect();
        // 0 when the block's top hits 85% of the viewport, 1 when its bottom reaches 45%
        var start = vh * 0.85, end = vh * 0.45;
        var p = (start - r.top) / (r.height + start - end);
        p = Math.max(0, Math.min(1, p));
        var ws = el.querySelectorAll('.w');
        var n = Math.round(p * ws.length);
        for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('on', i < n);
      });
    };
    var queue = function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    paint();
  } else {
    fills.forEach(function (el) { el.querySelectorAll('.w').forEach(function (w) { w.classList.add('on'); }); });
  }

  /* Service rows: each pinned card shrinks and dims as the next one slides over it */
  var stack = Array.prototype.slice.call(document.querySelectorAll('[data-stack]'));
  var stackMq = window.matchMedia('(min-width: 1024px) and (min-height: 700px)');
  if (stack.length > 1 && !reduce) {
    var stackTick = false;
    var paintStack = function () {
      stackTick = false;
      var on = stackMq.matches;
      for (var i = 0; i < stack.length; i++) {
        var el = stack[i], next = stack[i + 1];
        var p = 0;
        if (on && next) {
          var a = el.getBoundingClientRect(), b = next.getBoundingClientRect();
          p = Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height));
        }
        el.style.setProperty('--sc', (1 - p * 0.06).toFixed(4));
        el.style.setProperty('--dim', (p * 0.35).toFixed(3));
      }
    };
    var queueStack = function () { if (!stackTick) { stackTick = true; requestAnimationFrame(paintStack); } };
    window.addEventListener('scroll', queueStack, { passive: true });
    window.addEventListener('resize', queueStack);
    paintStack();
  }

  /* Hero photo: gentle parallax on scroll + WebGL ripple / RGB-split that follows the cursor */
  var hero = document.querySelector('[data-hero]');
  var heroMedia = hero && hero.querySelector('[data-hero-media]');
  if (hero && heroMedia && !reduce) {
    var parTick = false;
    var paintPar = function () {
      parTick = false;
      var y = window.scrollY, h = hero.offsetHeight;
      if (y > h) return;
      heroMedia.style.transform = 'translate3d(0,' + (y * 0.28).toFixed(1) + 'px,0) scale(' + (1 + (y / h) * 0.08).toFixed(4) + ')';
    };
    window.addEventListener('scroll', function () { if (!parTick) { parTick = true; requestAnimationFrame(paintPar); } }, { passive: true });
  }
  var canHover = !reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var glHost = hero && hero.querySelector('[data-gl]');
  if (glHost && canHover) initHeroGL(hero, glHost);
  // Photos in cards get the same effect, created on first hover so pages stay light.
  if (canHover) {
    document.querySelectorAll('[data-gl-card]').forEach(function (fig) {
      var host = fig.querySelector('[data-gl]');
      if (!host) return;
      var area = fig.closest('.svc-row, .about-side') || fig;
      var start = function (e) {
        area.removeEventListener('mouseenter', start);
        initHeroGL(area, host, e);
      };
      area.addEventListener('mouseenter', start);
    });
  }

  function initHeroGL(area, host, firstEvent) {
    var canvas = document.createElement('canvas');
    var gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    var vs = 'attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}';
    var fs = [
      'precision mediump float;',
      'varying vec2 vUv;',
      'uniform sampler2D uTex;uniform vec2 uCover;uniform vec2 uMouse;uniform float uAspect;uniform float uPower;uniform float uTime;',
      'vec2 toTex(vec2 p){return (p-0.5)*uCover+0.5;}',
      'void main(){',
      '  vec2 d=vUv-uMouse; d.x*=uAspect;',
      '  float dist=length(d);',
      '  vec2 n=dist>0.0001?d/dist:vec2(0.0); n.x/=uAspect;',
      '  float fall=smoothstep(0.38,0.0,dist)*uPower;',
      '  float ripple=sin(dist*42.0-uTime*5.0)*0.011*fall;',
      '  vec2 p=vUv+n*ripple;',
      '  vec2 off=n*0.014*fall;',
      '  float r=texture2D(uTex,toTex(p+off)).r;',
      '  float g=texture2D(uTex,toTex(p)).g;',
      '  float b=texture2D(uTex,toTex(p-off)).b;',
      '  gl_FragColor=vec4(r,g,b,1.0);',
      '}'
    ].join('\n');
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return;
    var prog = gl.createProgram();
    gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var u = {};
    ['uTex', 'uCover', 'uMouse', 'uAspect', 'uPower', 'uTime'].forEach(function (k) { u[k] = gl.getUniformLocation(prog, k); });

    var img = new Image();
    var iw = 1, ih = 1, ready = false, raf = 0, visible = true;
    var mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }, power = 0, target = 0, lastMove = 0, t0 = performance.now();

    function size() {
      var w = host.clientWidth, h = host.clientHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      var ca = w / Math.max(1, h), ia = iw / ih;
      // object-fit: cover
      if (ca > ia) gl.uniform2f(u.uCover, 1, ia / ca); else gl.uniform2f(u.uCover, ca / ia, 1);
      gl.uniform1f(u.uAspect, ca);
      draw();
    }
    function draw() {
      if (!ready) return;
      gl.uniform2f(u.uMouse, mouse.x, mouse.y);
      gl.uniform1f(u.uPower, power);
      gl.uniform1f(u.uTime, (performance.now() - t0) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    function loop() {
      raf = 0;
      if (performance.now() - lastMove > 140) target = 0;
      power += (target - power) * 0.07;
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      draw();
      if (visible && (power > 0.002 || target > 0)) raf = requestAnimationFrame(loop);
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(loop); }

    area.addEventListener('mousemove', onMove);
    function onMove(e) {
      var r = host.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      if (power < 0.01) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      target = 1; lastMove = performance.now();
      kick();
    }
    area.addEventListener('mouseleave', function () { target = 0; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) kick(); }).observe(area);
    }

    img.onload = function () {
      iw = img.naturalWidth; ih = img.naturalHeight;
      var tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(u.uTex, 0);
      ready = true;
      host.appendChild(canvas);
      size();
      host.classList.add('is-ready');
      if (firstEvent) { onMove(firstEvent); firstEvent = null; }
    };
    img.src = host.getAttribute('data-gl');
    window.addEventListener('resize', size);
  }

  /* Colour theme preview (?theme=orange etc. — stored for this browser tab only) */
  var root = document.documentElement;
  var THEMES = { blue: '#2878FF', orange: '#FF6A1A', lime: '#C6F135', violet: '#7B61FF' };
  var defaultTheme = root.getAttribute('data-default-theme') || 'blue';
  function stored() { try { return sessionStorage.getItem('cp-theme'); } catch (e) { return null; } }
  function setTheme(t) {
    try { sessionStorage.setItem('cp-theme', t); } catch (e) {}
    root.setAttribute('data-theme', t);
    showBar();
  }
  function exitPreview() {
    try { sessionStorage.removeItem('cp-theme'); } catch (e) {}
    root.setAttribute('data-theme', defaultTheme);
    var bar = document.querySelector('.theme-bar');
    bar && bar.remove();
  }
  function showBar() {
    var current = root.getAttribute('data-theme');
    var bar = document.querySelector('.theme-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'theme-bar';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Colour theme preview');
      var html = '<span>Preview colour:</span>';
      Object.keys(THEMES).forEach(function (k) {
        html += '<button type="button" data-tb="' + k + '" style="background:' + THEMES[k] + '" aria-label="' + k + ' theme"></button>';
      });
      html += '<a class="tb-exit" href="/colour-options/">Compare</a><button type="button" class="tb-exit" data-tb-exit>Exit</button>';
      bar.innerHTML = html;
      document.body.appendChild(bar);
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-tb]');
        if (b) setTheme(b.getAttribute('data-tb'));
        if (e.target.closest('[data-tb-exit]')) exitPreview();
      });
    }
    bar.querySelectorAll('[data-tb]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-tb') === current ? 'true' : 'false');
    });
  }
  if (stored()) showBar();
  document.querySelectorAll('[data-set-theme]').forEach(function (b) {
    b.addEventListener('click', function () { setTheme(b.getAttribute('data-set-theme')); });
  });

  /* Footer year */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
