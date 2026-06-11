/**
 * PROTEJA-SE ONLINE — Projeto Social Hero
 * JavaScript Vanilla + GSAP
 * Funcionalidades: Navbar, Scroll Reveal, Lightbox, Accordion, Count Up
 */

(function () {
  'use strict';

  /* ==========================================================================
     INICIALIZAÇÃO GSAP
     ========================================================================== */
  gsap.registerPlugin(ScrollTrigger);

  /* ==========================================================================
     NAVBAR — Scroll, blur, active link
     ========================================================================== */
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav__link');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const sections = document.querySelectorAll('section[id]');

  // Estado inicial: navbar transparente
  header.classList.add('header--transparent');

  /** Atualiza estilo da navbar conforme scroll */
  function handleNavbarScroll() {
    if (window.scrollY > 80) {
      header.classList.remove('header--transparent');
      header.classList.add('header--scrolled');
    } else {
      header.classList.add('header--transparent');
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /** Menu mobile toggle */
  navToggle.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /** Fecha menu ao clicar em um link */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /** Intersection Observer — Active Link Indicator */
  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === id) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      root: null,
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /* ==========================================================================
     HERO — Animações GSAP (Fade Up, Stagger, Parallax)
     ========================================================================== */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero__label', { opacity: 0, y: 30, duration: 0.8 })
    .from('.hero__title', { opacity: 0, y: 40, duration: 0.9 }, '-=0.5')
    .from('.hero__subtitle', { opacity: 0, y: 30, duration: 0.8 }, '-=0.5')
    .from('.hero__description', { opacity: 0, y: 25, duration: 0.7 }, '-=0.4')
    .fromTo('.hero__cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
    .from('.hero__image-wrapper', { opacity: 0, x: 60, duration: 1 }, '-=0.8')
    .to('.hero__scroll', { opacity: 1, duration: 0.6 }, '-=0.3');

  // Parallax suave na imagem do hero
  gsap.to('.hero__image', {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // Parallax no fundo do hero
  gsap.to('.hero__bg', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  /* ==========================================================================
     SCROLL REVEAL — Fade Up com Stagger
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  const staggerParents = '.impacto__grid, .ministrantes__grid, .galeria__grid, .resultados__grid, .accordion';

  revealElements.forEach(function (el) {
    // Evita animação duplicada em grids com stagger
    if (el.closest(staggerParents)) return;

    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Stagger nos cards de impacto
  gsap.to('.impacto__card.reveal', {
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.impacto__grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // Stagger nos ministrantes
  gsap.to('.ministrante__card.reveal', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.ministrantes__grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // Stagger na galeria
  gsap.to('.galeria__item.reveal', {
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.galeria__grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // Stagger nos resultados
  gsap.to('.resultado__card.reveal', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.resultados__grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // Stagger no accordion
  gsap.to('.accordion__item.reveal', {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.accordion',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });

  /* ==========================================================================
     COUNT UP — Estatísticas animadas com GSAP
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.resultado__number');

  statNumbers.forEach(function (el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const counter = { value: 0 };

    gsap.to(counter, {
      value: target,
      duration: 2.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      onUpdate: function () {
        el.textContent = Math.round(counter.value) + suffix;
      }
    });
  });

  /* ==========================================================================
     LIGHTBOX — Galeria em JavaScript puro
     ========================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const galleryItems = document.querySelectorAll('.galeria__item');

  let currentIndex = 0;
  let galleryImages = [];

  // Coleta dados das imagens da galeria
  galleryItems.forEach(function (item, index) {
    const img = item.querySelector('img');
    galleryImages.push({
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt')
    });

    item.addEventListener('click', function () {
      openLightbox(index);
    });
  });

  /** Abre o lightbox na imagem selecionada */
  function openLightbox(index) {
    currentIndex = index;
    updateLightboxImage();
    lightbox.hidden = false;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Animação de entrada
    gsap.fromTo(
      lightboxImage,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }
    );
  }

  /** Fecha o lightbox */
  function closeLightbox() {
    gsap.to(lightboxImage, {
      opacity: 0,
      scale: 0.9,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: function () {
        lightbox.classList.remove('active');
        lightbox.hidden = true;
        document.body.style.overflow = '';
      }
    });
  }

  /** Atualiza imagem e legenda */
  function updateLightboxImage() {
    const current = galleryImages[currentIndex];
    lightboxImage.setAttribute('src', current.src);
    lightboxImage.setAttribute('alt', current.alt);
    lightboxCaption.textContent = current.alt;
  }

  /** Navega para imagem anterior */
  function prevImage() {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    animateImageChange();
  }

  /** Navega para próxima imagem */
  function nextImage() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    animateImageChange();
  }

  /** Anima transição entre imagens */
  function animateImageChange() {
    gsap.to(lightboxImage, {
      opacity: 0,
      x: -20,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: function () {
        updateLightboxImage();
        gsap.fromTo(
          lightboxImage,
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' }
        );
      }
    });
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', prevImage);
  lightboxNext.addEventListener('click', nextImage);

  // Fecha ao clicar fora da imagem
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Navegação por teclado
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;

    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        prevImage();
        break;
      case 'ArrowRight':
        nextImage();
        break;
    }
  });

  /* ==========================================================================
     ACCORDION — Resumo do Conteúdo
     ========================================================================== */
  const accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach(function (item) {
    const headerBtn = item.querySelector('.accordion__header');
    const panel = item.querySelector('.accordion__panel');

    headerBtn.addEventListener('click', function () {
      const isActive = item.classList.contains('active');

      // Fecha todos os outros
      accordionItems.forEach(function (otherItem) {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.accordion__header').setAttribute('aria-expanded', 'false');
          otherItem.querySelector('.accordion__panel').hidden = true;
        }
      });

      // Toggle do item atual
      if (isActive) {
        item.classList.remove('active');
        headerBtn.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
      } else {
        item.classList.add('active');
        headerBtn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;

        // Animação suave de abertura
        gsap.from(panel.querySelector('p'), {
          opacity: 0,
          y: 10,
          duration: 0.4,
          ease: 'power2.out'
        });
      }
    });
  });

  /* ==========================================================================
     SMOOTH SCROLL — Reforço para links âncora
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    });
  });

})();
