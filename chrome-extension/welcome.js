// SEO AI Pro Welcome Page JavaScript
class SEOWelcome {
  constructor() {
    this.init();
  }

  init() {
    // Initialize event listeners
    this.initEventListeners();
    
    // Track page view for analytics
    this.trackPageView();
    
    console.log('SEO AI Pro Welcome page initialized');
  }

  initEventListeners() {
    // CTA buttons
    const startAnalyzingBtn = document.getElementById('startAnalyzing');
    if (startAnalyzingBtn) {
      startAnalyzingBtn.addEventListener('click', () => {
        this.startAnalyzing();
      });
    }

    const learnMoreBtn = document.getElementById('learnMore');
    if (learnMoreBtn) {
      learnMoreBtn.addEventListener('click', () => {
        this.learnMore();
      });
    }

    // Upgrade buttons
    const upgradeToProBtn = document.getElementById('upgradeToPro');
    if (upgradeToProBtn) {
      upgradeToProBtn.addEventListener('click', () => {
        this.upgradeToPro();
      });
    }

    // Contact sales button
    const contactSalesBtns = document.querySelectorAll('.pricing-btn.secondary');
    contactSalesBtns.forEach(btn => {
      if (btn.textContent.includes('Contact Sales')) {
        btn.addEventListener('click', () => {
          this.contactSales();
        });
      }
    });

    // Footer links
    const footerLinks = document.querySelectorAll('.footer-links a, .footer-social a');
    footerLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        if (link.getAttribute('href').startsWith('#')) {
          e.preventDefault();
        } else {
          // Track outbound links
          this.trackOutboundLink(link.getAttribute('href'));
        }
      });
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Add scroll animations
    this.initScrollAnimations();
  }

  startAnalyzing() {
    // Close the welcome page and open the extension popup
    window.close();
    
    // Focus on the extension (this might not work in all browsers)
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        // Try to open the extension popup
        chrome.action.openPopup();
      }
    });

    // Track this action
    this.trackUserAction('start_analyzing');
  }

  learnMore() {
    // Open documentation page
    chrome.tabs.create({
      url: 'https://seo-ai-pro.com/docs'
    });
    
    this.trackUserAction('learn_more');
  }

  upgradeToPro() {
    // Open pricing page
    chrome.tabs.create({
      url: 'https://seo-ai-pro.com/pricing?source=extension-welcome'
    });
    
    this.trackUserAction('upgrade_to_pro');
  }

  contactSales() {
    // Open contact page
    chrome.tabs.create({
      url: 'https://seo-ai-pro.com/contact?source=extension-welcome'
    });
    
    this.trackUserAction('contact_sales');
  }

  initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe elements that should animate
    const animateElements = document.querySelectorAll(
      '.step-item, .feature-card, .pricing-card, .tutorial-step'
    );

    animateElements.forEach(element => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(element);
    });
  }

  trackPageView() {
    // Send analytics data if enabled
    this.sendAnalytics({
      event: 'page_view',
      page: 'welcome',
      timestamp: new Date().toISOString()
    });
  }

  trackUserAction(action) {
    this.sendAnalytics({
      event: 'user_action',
      action: action,
      page: 'welcome',
      timestamp: new Date().toISOString()
    });
  }

  trackOutboundLink(url) {
    this.sendAnalytics({
      event: 'outbound_link',
      url: url,
      page: 'welcome',
      timestamp: new Date().toISOString()
    });
  }

  async sendAnalytics(data) {
    try {
      // Check if analytics is enabled
      const settings = await this.getSettings();
      if (!settings.analyticsEnabled) {
        return;
      }

      // Send to background script for processing
      chrome.runtime.sendMessage({
        action: 'sendAnalytics',
        data: data
      });
    } catch (error) {
      console.error('Failed to send analytics:', error);
    }
  }

  async getSettings() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getSettings' }, (response) => {
        resolve(response?.data || {
          analyticsEnabled: true,
          theme: 'light',
          language: 'en'
        });
      });
    });
  }

  // Add some interactive features
  addInteractiveFeatures() {
    // Add hover effects to pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
      });
      
      card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('featured')) {
          card.style.transform = 'translateY(0)';
        } else {
          card.style.transform = 'scale(1.05)';
        }
      });
    });

    // Add click animation to buttons
    const buttons = document.querySelectorAll('.cta-btn, .pricing-btn');
    buttons.forEach(button => {
      button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          top: ${y}px;
          left: ${x}px;
          pointer-events: none;
          transform: scale(0);
          animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
      });
    });
  }

  // Add CSS animation for ripple effect
  addRippleAnimation() {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Add some utility methods
class SEOUtils {
  static debounce(func, wait) {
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

  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  static formatNumber(num) {
    return new Intl.NumberFormat().format(num);
  }

  static formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  }
}

// Initialize welcome page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const welcome = new SEOWelcome();
  
  // Add interactive features after a short delay
  setTimeout(() => {
    welcome.addInteractiveFeatures();
    welcome.addRippleAnimation();
  }, 100);
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Page is hidden, pause animations or heavy operations
    console.log('Welcome page hidden');
  } else {
    // Page is visible again
    console.log('Welcome page visible');
  }
});

// Handle before unload to save any necessary state
window.addEventListener('beforeunload', () => {
  // Save any necessary state before page unloads
  console.log('Welcome page unloading');
});