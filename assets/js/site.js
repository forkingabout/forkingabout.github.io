// Small enhancements; the site works without them.
//  - Code blocks get a terminal-style title bar with the language and a Copy button.
//  - Images in posts open full size when clicked.
(function () {
  'use strict';

  // ---------- Code blocks ----------
  var LANG_NAMES = {
    sh: 'bash', shell: 'bash', zsh: 'zsh', console: 'terminal', shell_session: 'terminal',
    ps1: 'powershell', posh: 'powershell', pwsh: 'powershell', powershell: 'powershell',
    py: 'python', js: 'javascript', ts: 'typescript', cs: 'c#', csharp: 'c#', cpp: 'c++',
    yml: 'yaml', plaintext: 'text', text: 'text', nasm: 'asm', asm: 'asm'
  };

  function langOf(block) {
    var code = block.querySelector('code[data-lang]');
    var lang = code && code.getAttribute('data-lang');
    if (!lang) {
      var m = (block.className + ' ' + (code ? code.className : '')).match(/language-([\w+#-]+)/);
      lang = m && m[1];
    }
    lang = (lang || 'text').toLowerCase();
    return LANG_NAMES[lang] || lang;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  var blocks = document.querySelectorAll('.prose figure.highlight, .prose div.highlighter-rouge');
  Array.prototype.forEach.call(blocks, function (block) {
    if (block.parentNode.classList.contains('code-block')) return;
    var pre = block.querySelector('pre');
    if (!pre) return;

    // Rouge leaves a trailing newline that shows as an empty last line.
    var last = (pre.querySelector('code') || pre).lastChild;
    while (last && last.nodeType === 1 && last.lastChild) last = last.lastChild;
    if (last && last.nodeType === 3) last.nodeValue = last.nodeValue.replace(/\n+$/, '');

    var wrap = document.createElement('div');
    wrap.className = 'code-block';
    var head = document.createElement('div');
    head.className = 'code-head';

    var label = document.createElement('span');
    label.className = 'code-lang';
    label.textContent = langOf(block);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code to clipboard');
    btn.addEventListener('click', function () {
      var code = pre.querySelector('code') || pre;
      copyText(code.innerText.replace(/\n$/, '')).then(function () {
        btn.textContent = 'Copied'; btn.classList.add('is-done');
      }, function () {
        btn.textContent = 'Press Ctrl+C';
      }).then(function () {
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('is-done'); }, 1800);
      });
    });

    head.appendChild(label);
    head.appendChild(btn);
    block.parentNode.insertBefore(wrap, block);
    wrap.appendChild(head);
    wrap.appendChild(block);
  });

  // ---------- Image viewer ----------
  var images = document.querySelectorAll('.prose img');
  if (!images.length || typeof HTMLDialogElement !== 'function') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', 'Full-size image');
  var big = document.createElement('img');
  var caption = document.createElement('p');
  dialog.appendChild(big);
  dialog.appendChild(caption);
  document.body.appendChild(dialog);
  dialog.addEventListener('click', function () { dialog.close(); });

  Array.prototype.forEach.call(images, function (img) {
    if (img.closest('a')) return; // linked images keep their link
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    function open() {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      var fig = img.closest('figure');
      var cap = fig && fig.querySelector('figcaption');
      caption.textContent = cap ? cap.textContent : img.alt;
      caption.hidden = !caption.textContent;
      dialog.showModal();
    }
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
})();
