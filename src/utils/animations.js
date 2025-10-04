// utils/animations.js

// Intersection Observer for scroll-triggered animations
export const initScrollAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Add staggered animation for feature items
        if (entry.target.classList.contains('feature-item-final')) {
          const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 0.2;
          entry.target.style.transitionDelay = `${delay}s`;
          entry.target.classList.add('animate');
        }
      }
    });
  }, observerOptions);

  // Observe all elements with animation classes
  const animatedElements = document.querySelectorAll(
    '.fade-in, .slide-in-left, .slide-in-right, .scale-in, .feature-item-final'
  );
  
  animatedElements.forEach(el => observer.observe(el));
};

// Navbar scroll behavior
export const initNavbarScroll = () => {
  let lastScrollTop = 0;
  const navbar = document.querySelector('.navbar');
  
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class for styling
    if (scrollTop > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Hide/show navbar on scroll (optional - can be removed if not desired)
    if (scrollTop > lastScrollTop && scrollTop > 200) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
    
    lastScrollTop = scrollTop;
  });
};

// Smooth scroll to section
export const smoothScrollTo = (targetId) => {
  const target = document.getElementById(targetId);
  if (target) {
    const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
    const targetPosition = target.offsetTop - navbarHeight - 20;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
};

// Parallax effect for background elements
export const initParallax = () => {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.parallax || 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
};

// Typing animation utility
export const typeWriter = (element, text, speed = 100, callback) => {
  let i = 0;
  element.innerHTML = '';
  
  const timer = setInterval(() => {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
      if (callback) callback();
    }
  }, speed);
};

// Add loading animation to images
export const initImageLoading = () => {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('fade-in');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
};

// Initialize all animations
export const initAllAnimations = () => {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initScrollAnimations();
      initNavbarScroll();
      initParallax();
      initImageLoading();
    });
  } else {
    initScrollAnimations();
    initNavbarScroll();
    initParallax();
    initImageLoading();
  }
};

// Mobile-specific animations
export const initMobileAnimations = () => {
  const isMobile = window.innerWidth <= 768;
  
  if (isMobile) {
    // Reduce animation intensity on mobile
    document.documentElement.style.setProperty('--transition-smooth', 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)');
    document.documentElement.style.setProperty('--transition-bounce', 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)');
  }
};

// Touch gesture support for mobile
export const initTouchGestures = () => {
  let startY = 0;
  let startX = 0;
  
  document.addEventListener('touchstart', (e) => {
    startY = e.touches[0].clientY;
    startX = e.touches[0].clientX;
  });
  
  document.addEventListener('touchend', (e) => {
    const endY = e.changedTouches[0].clientY;
    const endX = e.changedTouches[0].clientX;
    const diffY = startY - endY;
    const diffX = startX - endX;
    
    // Swipe up gesture
    if (diffY > 50 && Math.abs(diffX) < 50) {
      // Trigger scroll down animation
      const currentSection = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      if (currentSection && currentSection.tagName === 'SECTION') {
        const nextSection = currentSection.nextElementSibling;
        if (nextSection && nextSection.tagName === 'SECTION') {
          smoothScrollTo(nextSection.id);
        }
      }
    }
  });
};

// Performance optimization for animations
export const optimizeAnimations = () => {
  // Use requestAnimationFrame for smooth animations
  const elements = document.querySelectorAll('.feature-item-final, .btn, .nav-link');
  
  elements.forEach(element => {
    element.style.willChange = 'transform, opacity';
    
    // Clean up will-change after animation
    element.addEventListener('transitionend', () => {
      element.style.willChange = 'auto';
    });
  });
}; 