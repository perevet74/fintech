(function () {
  'use strict';

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  var header = document.querySelector('.header');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.classList.toggle('nav-open', isOpen);
    });
  }

  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 80);
    }, { passive: true });
  }

  // Paycatch tabs: switch between Bank Transfer and Card payment
  var tabs = document.querySelectorAll('.paycatch-tabs .tab');
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
      });
    });
  }

  // Discover accordion: expand/collapse
  var accordionHeads = document.querySelectorAll('.discover-accordion-head');
  accordionHeads.forEach(function (head) {
    head.addEventListener('click', function () {
      var item = this.closest('.discover-accordion-item');
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.discover-accordion-item').forEach(function (el) {
        el.classList.remove('is-open');
        el.querySelector('.discover-accordion-head').setAttribute('aria-expanded', 'false');
        el.querySelector('.discover-accordion-chevron').textContent = '\u2228';
      });
      if (!isOpen) {
        item.classList.add('is-open');
        this.setAttribute('aria-expanded', 'true');
        this.querySelector('.discover-accordion-chevron').textContent = '\u2227';
      }
    });
  });
})();
