/**
 * AMAUTA MED - Landing Page Scripts (VERSIÓN CORREGIDA - TRANSICIÓN PROFESIONAL)
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. EFECTO DE SCROLL EN NAVBAR
  // ==========================================
  const navbar = document.getElementById('navbar');

  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });


  // ==========================================
  // 2. MENÚ RESPONSIVO MÓVIL (TOGGLE)
  // ==========================================
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navActions = document.getElementById('nav-actions');
  let mobileMenuOpen = false;

  navToggle.addEventListener('click', () => {
    mobileMenuOpen = !mobileMenuOpen;
    navLinks.classList.toggle('mobile-open', mobileMenuOpen);
    navActions.classList.toggle('mobile-open', mobileMenuOpen);

    const spans = navToggle.querySelectorAll('span');
    if (mobileMenuOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenuOpen) navToggle.click();
    });
  });


  // ==========================================
  // 3. DESPLAZAMIENTO SUAVE (SMOOTH SCROLL)
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });


  // ==========================================
  // 4. ANIMACIONES AL HACER SCROLL (INTERSECTION OBSERVER)
  // ==========================================
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const parent = entry.target.parentElement;
        const siblings = parent ? parent.querySelectorAll('.animate-on-scroll') : [];
        let delay = 0;

        if (siblings.length > 1) {
          const siblingIndex = Array.from(siblings).indexOf(entry.target);
          delay = siblingIndex * 100;
        }

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  });

  animatedElements.forEach(el => observer.observe(el));


  // ==========================================
  // 5. PESTAÑAS DE HISTORIA/MISIÓN/VISIÓN - TRANSICIÓN PROFESIONAL (SIN PARPADEO)
  // ==========================================
  
  // Primero, añadir las clases CSS necesarias para la transición suave
  const addTransitionStyles = () => {
    if (!document.getElementById('tab-transition-styles')) {
      const style = document.createElement('style');
      style.id = 'tab-transition-styles';
      style.textContent = `
        /* Contenedor de pestañas - posicionamiento relativo */
        .history-text {
          position: relative;
          min-height: 380px;
        }
        
        /* Cada contenido de pestaña */
        .tab-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          pointer-events: none;
        }
        
        /* Pestaña activa - visible */
        .tab-content.active-tab {
          position: relative;
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }
        
        /* Animación de entrada suave */
        .tab-content.active-tab {
          animation: tabFadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        @keyframes tabFadeIn {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Ajuste del título para que no se mueva */
        .history-text h2 {
          position: relative;
          z-index: 2;
          margin-bottom: 24px;
        }
        
        /* Los párrafos dentro de la pestaña activa */
        .tab-content.active-tab p {
          animation: textSlideUp 0.4s ease-out 0.1s backwards;
        }
        
        .tab-content.active-tab .history-quote {
          animation: textSlideUp 0.4s ease-out 0.2s backwards;
        }
        
        @keyframes textSlideUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `;
      document.head.appendChild(style);
    }
  };
  
  addTransitionStyles();

  // Configurar las pestañas
  const historyTabs = document.querySelectorAll('.history-tab');
  const tabContents = {
    historia: document.getElementById('tab-content-historia'),
    mision: document.getElementById('tab-content-mision'),
    vision: document.getElementById('tab-content-vision')
  };
  
  // Eliminar estilos inline y display:none que causan parpadeo
  // Preparar todos los contenidos para el nuevo sistema
  Object.values(tabContents).forEach(content => {
    if (content) {
      // Eliminar estilos inline problemáticos
      content.style.display = '';
      content.style.opacity = '';
      content.style.transform = '';
      content.style.transition = '';
      
      // Asegurar que no estén visibles por defecto
      content.classList.remove('active-tab');
      
      // Si tiene style="display:none" inline, removerlo
      if (content.getAttribute('style') && content.getAttribute('style').includes('display:none')) {
        content.removeAttribute('style');
      }
    }
  });
  
  // Activar la primera pestaña por defecto (Historia)
  if (tabContents.historia) {
    tabContents.historia.classList.add('active-tab');
  }
  
  // Evento de cambio de pestaña
  historyTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Si ya está activa, no hacer nada
      if (tab.classList.contains('active')) return;
      
      // Remover estado activo de todas las pestañas
      historyTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const selectedTab = tab.getAttribute('data-tab');
      const activeContent = tabContents[selectedTab];
      
      if (!activeContent) return;
      
      // Ocultar todas las pestañas con transición suave
      Object.values(tabContents).forEach(content => {
        if (content && content !== activeContent) {
          content.classList.remove('active-tab');
        }
      });
      
      // Pequeño delay para que la transición sea más fluida
      setTimeout(() => {
        // Mostrar la nueva pestaña
        activeContent.classList.add('active-tab');
        
        // Scroll suave al contenido si es necesario (opcional)
        const historySection = document.querySelector('.history');
        if (historySection && window.innerWidth <= 768) {
          const tabBar = document.querySelector('.history-tabs');
          if (tabBar && tabBar.getBoundingClientRect().top < 0) {
            // Solo scroll si está fuera de vista en móvil
            const navHeight = navbar.offsetHeight;
            const targetPos = historySection.getBoundingClientRect().top + window.scrollY - navHeight - 20;
            if (Math.abs(window.scrollY - targetPos) > 100) {
              window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
          }
        }
      }, 10);
    });
  });


  // ==========================================
  // 6. FORMULARIO DE NEWSLETTER
  // ==========================================
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value;

      if (email) {
        const btn = document.getElementById('newsletter-submit');
        const originalText = btn.textContent;
        btn.textContent = '✓';
        btn.style.background = '#059669';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          document.getElementById('newsletter-email').value = '';
        }, 2000);
      }
    });
  }


  // ==========================================
  // 7. ENLACE DE NAVEGACIÓN ACTIVO DINÁMICO
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  const highlightActiveSection = () => {
    const scrollPos = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinksAll.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--gold-primary)';
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightActiveSection, { passive: true });


  // ==========================================
  // 8. EFECTO PARALLAX EN SECCIÓN HERO
  // ==========================================
  const heroVisual = document.querySelector('.hero-visual');

  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight && heroVisual) {
      heroVisual.style.transform = `translateY(${window.scrollY * 0.15}px)`;
    }
  }, { passive: true });


  // ==========================================
  // 9. ANIMACIÓN DE CONTADORES DE ESTADÍSTICAS
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const animateCounters = () => {
    if (statsAnimated) return;

    const heroSection = document.getElementById('inicio');
    const rect = heroSection.getBoundingClientRect();

    if (rect.top < window.innerHeight && rect.bottom > 0) {
      statsAnimated = true;

      statNumbers.forEach(stat => {
        const text = stat.textContent;
        const match = text.match(/([\d,]+)/);
        if (!match) return;

        const target = parseInt(match[1].replace(/,/g, ''));
        const suffix = text.replace(match[1], '').trim();
        const duration = 1500;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);

          stat.textContent = current.toLocaleString() + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            stat.textContent = text;
          }
        };

        requestAnimationFrame(updateCounter);
      });
    }
  };

  window.addEventListener('scroll', animateCounters, { passive: true });
  animateCounters();


  // ==========================================
  // 10. EFECTO RIPPLE EN EL BOTÓN CTA
  // ==========================================
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        transform: scale(0);
        animation: ripple-effect 0.6s ease-out;
        pointer-events: none;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  }

  // Inyección de estilos clave para la onda ripple
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes ripple-effect {
      to { transform: scale(2); opacity: 0; }
    }
  `;
  document.head.appendChild(rippleStyle);
  
});