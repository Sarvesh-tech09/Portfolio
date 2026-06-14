/**
 * Sarvesh K - Personal Portfolio Javascript Logic
 * Core functionality: Loader, Theme Toggle, Typing, Scroll Reveal, Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. Page Preloader
  // ==========================================================================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      // Small timeout for smooth experience
      setTimeout(() => {
        preloader.classList.add('fade-out');
      }, 500);
    });
  }

  // ==========================================================================
  // 2. Light / Dark Theme Toggle
  // ==========================================================================
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  
  // Set default theme to dark if not defined in localStorage
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcons(savedTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });

  function updateThemeIcons(theme) {
    themeToggleBtns.forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) {
        if (theme === 'light') {
          icon.className = 'bi bi-moon-stars-fill';
        } else {
          icon.className = 'bi bi-sun-fill';
        }
      }
    });
  }

  // ==========================================================================
  // 3. Navbar Scroll Behavior
  // ==========================================================================
  const navbar = document.querySelector('.navbar-custom');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });

  // Mobile navigation auto-close on link click
  const navLinks = document.querySelectorAll('.nav-link-custom');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // ==========================================================================
  // 4. Typing Animation (Typewriter Effect)
  // ==========================================================================
  const typingElement = document.getElementById('typing-text');
  const words = [
    'FullStack Developer'
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;
  let erasingDelay = 50;
  let newWordDelay = 2000; // Delay between words

  function type() {
    if (!typingElement) return;
    
    const currentWord = words[wordIndex];
    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = erasingDelay;
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      if (words.length === 1) {
        return; // Stop animation when single word is fully typed
      }
      typingDelay = newWordDelay;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingDelay = 500;
    }

    setTimeout(type, typingDelay);
  }

  // Start the typing animation after page load
  if (typingElement) {
    setTimeout(type, 1000);
  }

  // ==========================================================================
  // 5. Scroll Reveal Animation using Intersection Observer
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // 6. Skills Section Progress Bar Animations
  // ==========================================================================
  const progressBars = document.querySelectorAll('.progress-bar-fill');
  
  const progressObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const widthVal = bar.getAttribute('data-width');
        bar.style.width = widthVal + '%';
        observer.unobserve(bar);
      }
    });
  }, {
    threshold: 0.1
  });

  progressBars.forEach(bar => progressObserver.observe(bar));

  // ==========================================================================
  // 7. Active Navigation Link Sync on Scroll
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  
  const activeLinkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: '-10% 0px -50% 0px'
  });

  sections.forEach(sec => activeLinkObserver.observe(sec));

  // ==========================================================================
  // 8. Contact Form Validation
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');
  const formSuccessAlert = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');
      
      let isValid = true;

      // Helper functions for validation status
      const setInvalid = (input) => {
        input.classList.add('is-invalid');
        isValid = false;
      };
      
      const setValid = (input) => {
        input.classList.remove('is-invalid');
      };

      // Name Validation
      if (!nameInput.value.trim()) {
        setInvalid(nameInput);
      } else {
        setValid(nameInput);
      }

      // Email Validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
        setInvalid(emailInput);
      } else {
        setValid(emailInput);
      }

      // Subject Validation
      if (!subjectInput.value.trim()) {
        setInvalid(subjectInput);
      } else {
        setValid(subjectInput);
      }

      // Message Validation
      if (!messageInput.value.trim()) {
        setInvalid(messageInput);
      } else {
        setValid(messageInput);
      }

      if (isValid) {
        // Mock successful form submission
        formSuccessAlert.classList.add('show');
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          formSuccessAlert.classList.remove('show');
        }, 5000);
      }
    });

    // Remove is-invalid class on input
    const inputs = contactForm.querySelectorAll('.form-control-custom');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          input.classList.remove('is-invalid');
        }
      });
    });
  }

  // ==========================================================================
  // 9. Scroll To Top Button
  // ==========================================================================
  const scrollTopBtn = document.getElementById('scrollTop');
  
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
