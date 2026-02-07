/**
 * ASH BOOTH - Main JavaScript
 * Handles interactions, animations, and enhancements
 */

(function() {
  'use strict';

  // ---------- DOM Ready ----------
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initMobileMenu();
    initBinaryBackground();
    initPixelDecorations();
    initScrollAnimations();
    initSmoothScroll();
    initActiveNavLink();
  }

  // ---------- Mobile Menu ----------
  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.classList.toggle('active');

      // Animate hamburger to X
      const spans = toggle.querySelectorAll('span');
      if (toggle.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu when clicking a link
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('active');
        const spans = toggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // ---------- Binary Background ----------
  function initBinaryBackground() {
    const binaryBg = document.getElementById('binaryBg');
    if (!binaryBg) return;

    const columnCount = Math.floor(window.innerWidth / 80);

    for (let i = 0; i < columnCount; i++) {
      const column = document.createElement('div');
      column.className = 'binary-column';
      column.style.left = `${(i / columnCount) * 100 + Math.random() * 5}%`;
      column.style.animationDuration = `${15 + Math.random() * 20}s`;
      column.style.animationDelay = `${Math.random() * -20}s`;

      // Generate random binary string
      let binary = '';
      const length = 30 + Math.floor(Math.random() * 20);
      for (let j = 0; j < length; j++) {
        binary += Math.random() > 0.5 ? '1' : '0';
        if (j % 4 === 3) binary += ' ';
      }
      column.textContent = binary;

      binaryBg.appendChild(column);
    }
  }

  // ---------- Pixel Decorations (legacy, keeping for compatibility) ----------
  function initPixelDecorations() {
    const pixelGrid = document.querySelector('.pixel-grid');
    if (!pixelGrid) return;

    const pixelCount = 30;

    for (let i = 0; i < pixelCount; i++) {
      const pixel = document.createElement('div');
      pixel.className = 'pixel';
      pixel.style.left = `${Math.random() * 100}%`;
      pixel.style.top = `${Math.random() * 100}%`;
      pixel.style.animationDelay = `${Math.random() * 5}s`;
      pixelGrid.appendChild(pixel);
    }
  }

  // ---------- Scroll Animations ----------
  function initScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe elements with data-animate attribute
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });

    // Observe cards
    document.querySelectorAll('.card, .blog-card').forEach((el, index) => {
      el.style.opacity = '0';
      el.style.animationDelay = `${index * 0.1}s`;
      observer.observe(el);
    });
  }

  // ---------- Smooth Scroll ----------
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // ---------- Active Nav Link ----------
  function initActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav a');

    navLinks.forEach(link => {
      const linkPath = new URL(link.href).pathname;

      // Check for exact match or section match
      if (currentPath === linkPath ||
          (linkPath !== '/' && currentPath.startsWith(linkPath))) {
        link.classList.add('active');
      }
    });
  }

  // ---------- Utility: Debounce ----------
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // ---------- Header Scroll Effect ----------
  let lastScroll = 0;
  const header = document.querySelector('.header');

  if (header) {
    window.addEventListener('scroll', debounce(() => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }

      lastScroll = currentScroll;
    }, 10));
  }

  // ---------- Glitch Effect on Hover ----------
  document.querySelectorAll('.glitch').forEach(el => {
    el.setAttribute('data-text', el.textContent);
  });

})();
