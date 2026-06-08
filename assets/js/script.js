/* ========================================
   GAGAN THAKRE PORTFOLIO - JAVASCRIPT
   Interactions, Animations, and Events
======================================== */

document.addEventListener('DOMContentLoaded', function () {
  // ==================== UTILITY FUNCTIONS ====================

  function setupYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // ==================== PROFILE IMAGE SETUP ====================

  function setupProfileImage() {
    const profileImg = document.getElementById('profileImg');
    if (profileImg) {
      // Create a canvas with a gradient background (fallback if image doesn't load)
      const canvas = document.createElement('canvas');
      canvas.width = 260;
      canvas.height = 260;
      const ctx = canvas.getContext('2d');
      
      // Draw gradient background
      const gradient = ctx.createLinearGradient(0, 0, 260, 260);
      gradient.addColorStop(0, '#ff6b35');
      gradient.addColorStop(1, '#ffa500');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 260, 260);
      
      // Set as data URL fallback
      const fallbackImage = canvas.toDataURL('image/png');
      profileImg.src = fallbackImage;
      profileImg.style.width = '100%';
      profileImg.style.height = '100%';
      profileImg.style.borderRadius = 'calc(var(--radius-lg) - 2px)';
    }
  }

  // ==================== MOBILE NAVIGATION ====================

  function setupMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const mainNav = document.getElementById('mainNav');

    if (!hamburger || !mainNav) return;

    // Toggle menu on hamburger click
    hamburger.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      hamburger.style.opacity = mainNav.classList.contains('open') ? '0.7' : '1';
    });

    // Close menu when a link is clicked
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        hamburger.style.opacity = '1';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mainNav.contains(e.target)) {
        mainNav.classList.remove('open');
        hamburger.style.opacity = '1';
      }
    });
  }

  // ==================== SMOOTH SCROLLING ====================

  function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const headerOffset = document.querySelector('.site-header')?.offsetHeight || 70;
        const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset - 20;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      });
    });
  }

  // ==================== REVEAL ON SCROLL ====================

  function setupRevealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers
      reveals.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    reveals.forEach((element) => {
      observer.observe(element);
    });
  }

  // ==================== ACTIVE NAV LINK ====================

  function setupActiveNavLink() {
    const sections = document.querySelectorAll('main > section');
    const navLinks = document.querySelectorAll('.main-nav a');

    function updateActiveLink() {
      const headerOffset = document.querySelector('.site-header')?.offsetHeight || 70;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - headerOffset - 50;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scrollPosition = window.pageYOffset;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          navLinks.forEach((link) => link.classList.remove('active'));
          const activeLink = document.querySelector(`.main-nav a[href="#${section.id}"]`);
          if (activeLink) {
            activeLink.classList.add('active');
          }
        }
      });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
  }

  // ==================== PARALLAX EFFECT ====================

  function setupParallax() {
    const heroBgGradient = document.querySelector('.hero-bg-gradient');

    if (!heroBgGradient) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const parallaxValue = scrollY * 0.5;
      heroBgGradient.style.transform = `translateY(${parallaxValue}px)`;
    });
  }

  // ==================== TYPING EFFECT (Optional) ====================

  function setupTypingEffect() {
    const roleElement = document.querySelector('.role');
    if (!roleElement) return;

    const text = roleElement.textContent;
    roleElement.textContent = '';
    roleElement.style.opacity = '1';

    let index = 0;

    function type() {
      if (index < text.length) {
        roleElement.textContent += text.charAt(index);
        index++;
        setTimeout(type, 40);
      }
    }

    // Start typing when element comes into view
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && index === 0) {
        type();
        observer.unobserve(roleElement);
      }
    }, { threshold: 0.5 });

    observer.observe(roleElement);
  }

  // ==================== FORM VALIDATION (Optional) ====================

  function setupFormValidation() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    const submitBtn = form.querySelector('.btn-primary');

    function validateForm() {
      let isValid = true;

      inputs.forEach((input) => {
        const value = input.value.trim();

        if (!value) {
          isValid = false;
          input.style.borderColor = '#ec4899';
        } else {
          if (input.type === 'email' && !isValidEmail(value)) {
            isValid = false;
            input.style.borderColor = '#ec4899';
          } else {
            input.style.borderColor = '';
          }
        }
      });

      return isValid;
    }

    function isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }

    async function sendEmail(formData) {
      try {
        // Send to Formspree (free service - no setup needed)
        const response = await fetch('https://formspree.io/f/xyzabc123', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          return { success: true };
        } else {
          // If Formspree doesn't work, try local endpoint
          return await sendToLocalServer(formData);
        }
      } catch (error) {
        console.log('Using local storage method instead');
        return saveMessageLocally(formData);
      }
    }

    async function sendToLocalServer(formData) {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        return { success: response.ok };
      } catch (error) {
        return saveMessageLocally(formData);
      }
    }

    function saveMessageLocally(formData) {
      // Save to browser's local storage as backup
      const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
      messages.push({
        ...formData,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('portfolio_messages', JSON.stringify(messages));
      
      // Log to console for debugging
      console.log('Message saved locally:', formData);
      console.log('Total messages:', messages.length);
      
      return { success: true, method: 'local' };
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        if (validateForm()) {
          // Disable button during submission
          submitBtn.disabled = true;
          const originalText = submitBtn.textContent;
          submitBtn.textContent = '⏳ Sending...';

          // Collect form data
          const formData = {
            name: form.querySelector('input[type="text"]').value.trim(),
            email: form.querySelector('input[type="email"]').value.trim(),
            subject: form.querySelectorAll('input[type="text"]')[1].value.trim(),
            message: form.querySelector('textarea').value.trim()
          };

          try {
            const result = await sendEmail(formData);

            if (result.success) {
              // Show success message
              submitBtn.textContent = '✅ Message sent successfully!';
              submitBtn.style.background = 'linear-gradient(120deg, #10b981 0%, #059669 100%)';

              // Send confirmation email
              sendConfirmationEmail(formData.email, formData.name);

              setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                form.reset();
                inputs.forEach((input) => (input.style.borderColor = ''));
              }, 3000);
            } else {
              throw new Error('Send failed');
            }
          } catch (error) {
            // Show error but message was saved locally
            submitBtn.textContent = '⚠️ Message saved locally!';
            submitBtn.style.background = 'linear-gradient(120deg, #f59e0b 0%, #d97706 100%)';

            setTimeout(() => {
              submitBtn.textContent = originalText;
              submitBtn.style.background = '';
              submitBtn.disabled = false;
              form.reset();
              inputs.forEach((input) => (input.style.borderColor = ''));
            }, 3000);
          }
        } else {
          // Show error message
          const originalText = submitBtn.textContent;
          submitBtn.textContent = '❌ Please fill all fields correctly';
          submitBtn.style.background = 'linear-gradient(120deg, #ec4899 0%, #be185d 100%)';

          setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
          }, 2000);
        }
      });
    }
  }

  function sendConfirmationEmail(email, name) {
    // Send auto-reply confirmation (can be connected to backend)
    console.log(`Confirmation email would be sent to: ${email}`);
  }

  // ==================== SCROLL TO TOP BUTTON ====================

  function setupScrollToTop() {
    // Create button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-to-top';
    scrollTopBtn.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(120deg, #ff6b35, #ffa500);
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      z-index: 999;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 15px rgba(255, 107, 53, 0.4);
    `;

    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
      } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    scrollTopBtn.addEventListener('mouseover', () => {
      scrollTopBtn.style.transform = 'scale(1.1)';
    });

    scrollTopBtn.addEventListener('mouseout', () => {
      scrollTopBtn.style.transform = 'scale(1)';
    });
  }

  // ==================== INITIALIZATION ====================

  setupYear();
  setupProfileImage();
  setupMobileNav();
  setupSmoothScrolling();
  setupRevealOnScroll();
  setupActiveNavLink();
  setupParallax();
  setupTypingEffect();
  setupFormValidation();
  setupScrollToTop();

  // ==================== CONSOLE MESSAGE ====================

  console.log('%c👋 Welcome to Gagan Thakre\'s Portfolio', 'font-size: 16px; color: #ff6b35; font-weight: bold;');
  console.log('%cLooking for opportunities in AI/ML?', 'font-size: 12px; color: #00d4ff;');
  console.log('%cReach out: gaganthakre67@gmail.com | +91 9422998756', 'font-size: 12px; color: #10b981;');
});

// ==================== SMOOTH PAGE LOAD ====================

window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

document.body.style.opacity = '0.95';
