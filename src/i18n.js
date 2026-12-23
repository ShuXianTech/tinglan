/* 听澜 · 界面语言层（中 / 英）
 * 思路：不改动原有模板与脚本，按「中文原文 → 英文」的对照表在渲染后翻译 DOM；
 * 动态生成的节点由 MutationObserver 继续处理，切回中文时按记录还原。
 * 更新日志（VERSION_LOG）不在对照表内，保持中文原文。
 */
(function () {
  'use strict';

  var KEY = 'tinglan-lang';
  var DICT = window.TINGLAN_I18N_DICT || {};
  var RULES = window.TINGLAN_I18N_RULES || [];
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };

  var lang = 'zh';
  var textPairs = new WeakMap();
  var attrPairs = new WeakMap();
  var observer = null;
  var pending = false;

  function detect() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) {}
    var nav = String(navigator.language || navigator.userLanguage || 'zh').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function translate(zh) {
    var key = String(zh || '').trim();
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for (var i = 0; i < RULES.length; i++) {
      var re = RULES[i][0];
      var rep = RULES[i][1];
      if (re.test(key)) return key.replace(re, rep);
    }
    return null;
  }

  function applyText(node) {
    if (!node || node.nodeType !== 3) return;
    var parent = node.parentNode;
    if (parent && SKIP[parent.nodeName]) return;
    var raw = node.nodeValue;
    if (!raw || !raw.trim()) return;
    var pair = textPairs.get(node);
    if (pair && raw === pair.en) return;
    var out = translate(raw);
    if (out === null) {
      textPairs.delete(node);
      return;
    }
    var lead = (raw.match(/^\s*/) || [''])[0];
    var tail = (raw.match(/\s*$/) || [''])[0];
    var en = lead + out + tail;
    textPairs.set(node, { zh: raw, en: en });
    if (raw !== en) node.nodeValue = en;
  }

  function restoreText(node) {
    var pair = textPairs.get(node);
    if (!pair) return;
    if (node.nodeValue === pair.en) node.nodeValue = pair.zh;
    textPairs.delete(node);
  }

  function applyAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    var store = attrPairs.get(el);
    var changed = false;
    for (var i = 0; i < ATTRS.length; i++) {
      var name = ATTRS[i];
      var val = el.getAttribute && el.getAttribute(name);
      if (!val || !val.trim()) continue;
      var out = translate(val);
      if (out === null) continue;
      var pair = store && store[name];
      if (pair && val === pair.en) continue;
      if (!store) { store = {}; attrPairs.set(el, store); }
      store[name] = { zh: val, en: out };
      el.setAttribute(name, out);
      changed = true;
    }
    return changed;
  }

  function restoreAttrs(el) {
    var store = attrPairs.get(el);
    if (!store) return;
    for (var name in store) {
      if (!Object.prototype.hasOwnProperty.call(store, name)) continue;
      if (el.getAttribute(name) === store[name].en) el.setAttribute(name, store[name].zh);
    }
    attrPairs.delete(el);
  }

  function eachTextNode(root, fn) {
    if (!root) return;
    if (root.nodeType === 3) { fn(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = tw.nextNode())) fn(n);
  }

  function eachElement(root, fn) {
    if (!root || root.nodeType !== 1) return;
    fn(root);
    var list = root.querySelectorAll('*');
    for (var i = 0; i < list.length; i++) fn(list[i]);
  }

  function applyAll(root) {
    eachTextNode(root, applyText);
    eachElement(root, applyAttrs);
    if (document.title) {
      var t = translate(document.title);
      if (t) {
        if (!document.__zhTitle) document.__zhTitle = document.title;
        document.title = t;
      }
    }
  }

  function restoreAll() {
    eachTextNode(document.body, restoreText);
    eachElement(document.body, restoreAttrs);
    if (document.__zhTitle) document.title = document.__zhTitle;
  }

  function flush() {
    pending = false;
    if (lang !== 'en') return;
    if (observer && observer.takeRecords) observer.takeRecords().forEach(handle);
  }

  function handle(m) {
    if (lang !== 'en') return;
    if (m.type === 'characterData') { applyText(m.target); return; }
    if (m.type === 'attributes') { applyAttrs(m.target); return; }
    if (m.addedNodes) {
      for (var i = 0; i < m.addedNodes.length; i++) applyAll(m.addedNodes[i]);
    }
  }

  function onRecords(records) {
    if (lang !== 'en') return;
    for (var i = 0; i < records.length; i++) handle(records[i]);
  }

  function startObserver() {
    if (observer) return;
    observer = new MutationObserver(onRecords);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  function stopObserver() {
    if (!observer) return;
    observer.disconnect();
    observer = null;
  }

  function updateChoice() {
    var box = document.getElementById('langChoice');
    if (box) {
      var btns = box.querySelectorAll('[data-lang-choice]');
      for (var i = 0; i < btns.length; i++) {
        var on = btns[i].getAttribute('data-lang-choice') === lang;
        btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        btns[i].classList.toggle('active', on);
      }
    }
    var badge = document.getElementById('langBadge');
    if (badge) badge.textContent = lang === 'en' ? 'English' : '中文';
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  }

  function setLang(next, silent) {
    next = next === 'en' ? 'en' : 'zh';
    if (next === lang && !silent) { updateChoice(); return; }
    var was = lang;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    try {
      if (window.electronAPI && typeof window.electronAPI.setLang === 'function') {
        window.electronAPI.setLang(lang);
      }
    } catch (e) {}
    if (lang === 'en') {
      applyAll(document.body);
      startObserver();
    } else {
      stopObserver();
      if (was === 'en') restoreAll();
    }
    updateChoice();
  }

  function boot() {
    lang = detect();
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    if (lang === 'en') {
      applyAll(document.body);
      startObserver();
    }
    updateChoice();
    document.addEventListener('click', function (e) {
      var el = e.target;
      while (el && el !== document) {
        if (el.getAttribute && el.getAttribute('data-lang-choice')) {
          setLang(el.getAttribute('data-lang-choice'));
          return;
        }
        el = el.parentNode;
      }
    });
    // 视图切换后补一遍（有些面板是 display 切换，文本已存在但新插入的节点要走一次）
    window.addEventListener('focus', function () {
      if (lang === 'en') applyAll(document.body);
    });
  }

  window.TingLanI18n = {
    get: function () { return lang; },
    set: setLang,
    t: translate,
    apply: function () { if (lang === 'en') applyAll(document.body); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
