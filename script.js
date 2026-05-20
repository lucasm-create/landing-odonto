/* ==========================================================================
   DENTAL PREMIUM - LÓGICA DE INTERACCIÓN Y FUNCIONALIDAD PREMIUM
   JavaScript puro (Vanilla JS), altamente optimizado y estructurado.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --- 1. MENÚ MÓVIL HAMBURGUESA --- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinksMenu = document.getElementById('nav-links-menu');
  const navLinks = document.querySelectorAll('.nav-item');

  if (mobileMenuBtn && navLinksMenu) {
    const toggleMenu = () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenuBtn.classList.toggle('active-toggle');
      navLinksMenu.classList.toggle('active-menu');
      
      // Bloquear scroll de la página con menú abierto
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);

    // Cerrar menú al hacer clic en cualquier enlace
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navLinksMenu.classList.contains('active-menu')) {
          toggleMenu();
        }
      });
    });

    // Cerrar menú al hacer clic fuera del contenedor en mobile
    document.addEventListener('click', (e) => {
      if (navLinksMenu.classList.contains('active-menu') && 
          !navLinksMenu.contains(e.target) && 
          !mobileMenuBtn.contains(e.target)) {
        toggleMenu();
      }
    });
  }


  /* --- 2. EFECTO DINÁMICO AL SCROLL EN NAVBAR --- */
  const mainNav = document.getElementById('main-nav');
  
  const handleNavbarScroll = () => {
    if (window.scrollY > 40) {
      mainNav.classList.add('navbar-scrolled');
    } else {
      mainNav.classList.remove('navbar-scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll);
  // Ejecución inicial para resguardar recargas a mitad de página
  handleNavbarScroll();


  /* --- 3. ANIMACIÓN DE ENTRADA AL SCROLL (REVEAL) --- */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          // Dejar de observar una vez que el elemento ya se ha revelado
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px' // Se activa un poco antes de entrar por completo
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback para navegadores antiguos
    revealElements.forEach(element => {
      element.classList.add('reveal-active');
    });
  }


  /* --- 4. CONTADORES NUMÉRICOS ANIMADOS --- */
  const statsCounterSection = document.getElementById('stats-counter-section');
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // 2 segundos de animación
      const startTime = performance.now();
      
      const updateNumber = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing out cuadrático para ralentizar al final
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(easeProgress * target);
        
        stat.textContent = currentValue;
        
        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          stat.textContent = target; // Asegura el número exacto al final
        }
      };
      
      requestAnimationFrame(updateNumber);
    });
  };

  if ('IntersectionObserver' in window && statsCounterSection) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          animateStats();
          statsAnimated = true;
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });
    
    statsObserver.observe(statsCounterSection);
  } else if (statsCounterSection) {
    // Fallback directo si no se soporta IntersectionObserver
    animateStats();
  }


  /* --- 5. CARRUSEL / SLIDER DE TESTIMONIOS INTERACTIVO --- */
  const slider = document.getElementById('testimonials-slider');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('slider-prev-btn');
  const nextBtn = document.getElementById('slider-next-btn');
  const dotsContainer = document.getElementById('slider-dots-container');
  
  let currentSlideIndex = 0;
  const slideCount = slides.length;
  let autoSlideTimer = null;
  const autoSlideDelay = 5000; // 5 segundos

  if (slider && slides.length > 0) {
    // Crear y manejar los dots dinámicamente
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.slider-dot') : [];

    const updateSliderPosition = () => {
      // Trasladar el contenedor horizontalmente
      slider.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
      
      // Actualizar clases activas en slides
      slides.forEach((slide, index) => {
        if (index === currentSlideIndex) {
          slide.classList.add('active-slide');
        } else {
          slide.classList.remove('active-slide');
        }
      });

      // Actualizar clases de dots
      dots.forEach((dot, index) => {
        if (index === currentSlideIndex) {
          dot.classList.add('active-dot');
        } else {
          dot.classList.remove('active-dot');
        }
      });
    };

    const goToNextSlide = () => {
      currentSlideIndex = (currentSlideIndex + 1) % slideCount;
      updateSliderPosition();
    };

    const goToPrevSlide = () => {
      currentSlideIndex = (currentSlideIndex - 1 + slideCount) % slideCount;
      updateSliderPosition();
    };

    // Auto rotación automática
    const startAutoSlide = () => {
      stopAutoSlide(); // Prevenir duplicados
      autoSlideTimer = setInterval(goToNextSlide, autoSlideDelay);
    };

    const stopAutoSlide = () => {
      if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
      }
    };

    // Event listeners para botones de navegación
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToNextSlide();
        stopAutoSlide(); // Detener auto-rotación al interactuar manualmente
        startAutoSlide(); // Reiniciar el timer
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToPrevSlide();
        stopAutoSlide();
        startAutoSlide();
      });
    }

    // Event listeners para los dots indicadores
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentSlideIndex = index;
        updateSliderPosition();
        stopAutoSlide();
        startAutoSlide();
      });
    });

    // Iniciar funcionalidad automática
    startAutoSlide();
    
    // Pausar auto-avance al pasar el mouse por encima
    const sliderContainer = document.querySelector('.testimonials-slider-wrapper');
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', stopAutoSlide);
      sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }
  }


  /* --- 6. DETECCIÓN DE NAVEGACIÓN ACTIVA (SCROLL LINK HIGHLIGHT) --- */
  const navSections = document.querySelectorAll('section[id], header[id]');
  
  const highlightNavLink = () => {
    let scrollPos = window.scrollY + 120; // Compensar altura del sticky navbar
    
    navSections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active-link');
          }
        });
      }
    });
  };
  
  window.addEventListener('scroll', highlightNavLink);
  highlightNavLink();

});
