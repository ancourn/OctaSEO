// SEO AI Pro Content Script
class SEOContentAnalyzer {
  constructor() {
    this.init();
  }

  init() {
    // Set up message listener
    chrome.runtime.onMessage.addListener(this.handleMessage.bind(this));
    
    // Auto-analyze if enabled
    this.checkAutoAnalyze();
    
    console.log('SEO AI Pro Content Analyzer initialized');
  }

  async handleMessage(message, sender, sendResponse) {
    try {
      switch (message.action) {
        case 'getPageData':
          const pageData = this.getPageData();
          sendResponse({ success: true, data: pageData });
          break;
          
        case 'highlightIssues':
          this.highlightSEOIssues(message.issues);
          sendResponse({ success: true });
          break;
          
        case 'removeHighlights':
          this.removeHighlights();
          sendResponse({ success: true });
          break;
          
        case 'getStructuredData':
          const structuredData = this.getStructuredData();
          sendResponse({ success: true, data: structuredData });
          break;
          
        case 'analyzePerformance':
          const performance = this.analyzePerformance();
          sendResponse({ success: true, data: performance });
          break;
          
        default:
          sendResponse({ success: false, error: 'Unknown action' });
      }
    } catch (error) {
      console.error('Content script error:', error);
      sendResponse({ success: false, error: error.message });
    }
    
    return true; // Keep message channel open for async responses
  }

  getPageData() {
    return {
      url: window.location.href,
      title: this.getTitle(),
      metaDescription: this.getMetaDescription(),
      content: this.getMainContent(),
      headings: this.getHeadings(),
      images: this.getImages(),
      links: this.getLinks(),
      structuredData: this.getStructuredData(),
      performance: this.getPerformanceMetrics(),
      accessibility: this.getAccessibilityMetrics(),
      wordCount: this.getWordCount(),
      readabilityScore: this.calculateReadabilityScore(),
      tabId: this.getTabId()
    };
  }

  getTitle() {
    const title = document.querySelector('title');
    return title ? title.textContent.trim() : '';
  }

  getMetaDescription() {
    const metaDesc = document.querySelector('meta[name="description"]');
    return metaDesc ? metaDesc.getAttribute('content').trim() : '';
  }

  getMainContent() {
    // Try to find main content area
    const mainSelectors = [
      'main',
      '[role="main"]',
      'article',
      '.content',
      '.main-content',
      '#content',
      '#main'
    ];

    let contentElement = null;
    for (const selector of mainSelectors) {
      contentElement = document.querySelector(selector);
      if (contentElement) break;
    }

    // Fallback to body if no main content found
    if (!contentElement) {
      contentElement = document.body;
    }

    // Remove scripts, styles, and other non-content elements
    const content = contentElement.cloneNode(true);
    const elementsToRemove = content.querySelectorAll('script, style, noscript, iframe, nav, header, footer, aside');
    elementsToRemove.forEach(el => el.remove());

    return content.textContent.trim();
  }

  getHeadings() {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    return Array.from(headings).map(heading => ({
      level: parseInt(heading.tagName.substring(1)),
      text: heading.textContent.trim(),
      id: heading.id || null,
      position: this.getElementPosition(heading)
    }));
  }

  getImages() {
    const images = document.querySelectorAll('img');
    return Array.from(images).map(img => ({
      src: img.src,
      alt: img.alt || '',
      title: img.title || '',
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      hasAlt: img.hasAttribute('alt'),
      altLength: img.alt ? img.alt.length : 0,
      position: this.getElementPosition(img)
    }));
  }

  getLinks() {
    const links = document.querySelectorAll('a[href]');
    return Array.from(links).map(link => ({
      href: link.href,
      text: link.textContent.trim(),
      title: link.title || '',
      isInternal: this.isInternalLink(link.href),
      isNoFollow: link.rel?.includes('nofollow') || false,
      position: this.getElementPosition(link)
    }));
  }

  getStructuredData() {
    const structuredData = [];
    
    // JSON-LD structured data
    const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
    jsonLdScripts.forEach(script => {
      try {
        const data = JSON.parse(script.textContent);
        structuredData.push({
          type: 'json-ld',
          data: data
        });
      } catch (error) {
        console.warn('Invalid JSON-LD structured data:', error);
      }
    });

    // Microdata
    const microdataElements = document.querySelectorAll('[itemscope]');
    microdataElements.forEach(element => {
      const microdata = this.extractMicrodata(element);
      if (microdata) {
        structuredData.push({
          type: 'microdata',
          data: microdata
        });
      }
    });

    return structuredData;
  }

  extractMicrodata(element) {
    const data = {};
    
    if (element.hasAttribute('itemtype')) {
      data['@type'] = element.getAttribute('itemtype');
    }

    const properties = element.querySelectorAll('[itemprop]');
    properties.forEach(prop => {
      const name = prop.getAttribute('itemprop');
      let value = prop.getAttribute('content') || prop.textContent.trim();
      
      // Handle nested properties
      if (prop.hasAttribute('itemscope')) {
        value = this.extractMicrodata(prop);
      }
      
      if (data[name]) {
        if (Array.isArray(data[name])) {
          data[name].push(value);
        } else {
          data[name] = [data[name], value];
        }
      } else {
        data[name] = value;
      }
    });

    return Object.keys(data).length > 0 ? data : null;
  }

  getPerformanceMetrics() {
    if (!window.performance) {
      return { error: 'Performance API not available' };
    }

    const navigation = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByType('paint');
    
    return {
      loadTime: navigation ? navigation.loadEventEnd - navigation.loadEventStart : 0,
      domReadyTime: navigation ? navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart : 0,
      firstPaint: paint.find(p => p.name === 'first-paint')?.startTime || 0,
      firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime || 0,
      resourceCount: performance.getEntriesByType('resource').length,
      timestamp: Date.now()
    };
  }

  getAccessibilityMetrics() {
    const metrics = {
      missingAltText: 0,
      missingLabels: 0,
      poorContrast: 0,
      missingHeadings: 0,
      totalImages: 0,
      totalFormElements: 0,
      totalLinks: 0
    };

    // Check images for alt text
    const images = document.querySelectorAll('img');
    metrics.totalImages = images.length;
    images.forEach(img => {
      if (!img.alt || img.alt.trim() === '') {
        metrics.missingAltText++;
      }
    });

    // Check form elements for labels
    const formElements = document.querySelectorAll('input, textarea, select');
    metrics.totalFormElements = formElements.length;
    formElements.forEach(element => {
      const id = element.id;
      if (id && !document.querySelector(`label[for="${id}"]`)) {
        metrics.missingLabels++;
      }
    });

    // Check for heading structure
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    if (headings.length === 0) {
      metrics.missingHeadings = 1;
    }

    // Check links
    const links = document.querySelectorAll('a[href]');
    metrics.totalLinks = links.length;

    return metrics;
  }

  getWordCount() {
    const content = this.getMainContent();
    return content.split(/\s+/).filter(word => word.length > 0).length;
  }

  calculateReadabilityScore() {
    const content = this.getMainContent();
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = content.split(/\s+/).filter(word => word.length > 0);
    
    if (sentences.length === 0 || words.length === 0) {
      return 0;
    }

    const avgWordsPerSentence = words.length / sentences.length;
    const avgSyllablesPerWord = this.calculateAverageSyllables(words);
    
    // Flesch Reading Ease formula
    const score = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);
    
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  calculateAverageSyllables(words) {
    let totalSyllables = 0;
    let validWords = 0;

    words.forEach(word => {
      const syllables = this.countSyllables(word);
      if (syllables > 0) {
        totalSyllables += syllables;
        validWords++;
      }
    });

    return validWords > 0 ? totalSyllables / validWords : 0;
  }

  countSyllables(word) {
    word = word.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length <= 3) return 1;
    
    word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
    word = word.replace(/^y/, '');
    const matches = word.match(/[aeiouy]{1,2}/g);
    
    return matches ? matches.length : 1;
  }

  getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
      height: rect.height
    };
  }

  isInternalLink(href) {
    try {
      const url = new URL(href);
      const currentUrl = new URL(window.location.href);
      return url.hostname === currentUrl.hostname;
    } catch (error) {
      return false;
    }
  }

  getTabId() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getTabId' }, (response) => {
        resolve(response?.tabId || null);
      });
    });
  }

  async checkAutoAnalyze() {
    try {
      const settings = await this.getSettings();
      if (settings.autoAnalyze) {
        // Wait for page to fully load
        setTimeout(() => {
          this.performAutoAnalysis();
        }, 2000);
      }
    } catch (error) {
      console.error('Auto-analysis check failed:', error);
    }
  }

  async performAutoAnalysis() {
    try {
      const pageData = this.getPageData();
      const response = await chrome.runtime.sendMessage({
        action: 'analyzePage',
        pageData: pageData
      });

      if (response.success && response.data) {
        this.showAutoAnalysisResults(response.data);
      }
    } catch (error) {
      console.error('Auto-analysis failed:', error);
    }
  }

  showAutoAnalysisResults(analysis) {
    // Create a small notification overlay
    const overlay = document.createElement('div');
    overlay.id = 'seo-ai-pro-overlay';
    overlay.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 16px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 300px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      ">
        <div style="display: flex; align-items: center; margin-bottom: 8px;">
          <div style="width: 20px; height: 20px; background: #4CAF50; border-radius: 50%; margin-right: 8px;"></div>
          <strong style="font-size: 14px;">SEO AI Pro</strong>
        </div>
        <div style="font-size: 12px; color: #666; margin-bottom: 8px;">
          Page analyzed automatically
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span style="font-size: 18px; font-weight: bold; color: ${this.getScoreColor(analysis.seoScore)};">
            ${analysis.seoScore}/100
          </span>
          <button onclick="this.closest('#seo-ai-pro-overlay').remove()" style="
            background: #f5f5f5;
            border: none;
            border-radius: 4px;
            padding: 4px 8px;
            cursor: pointer;
            font-size: 12px;
          ">Dismiss</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Auto-remove after 10 seconds
    setTimeout(() => {
      const element = document.getElementById('seo-ai-pro-overlay');
      if (element) element.remove();
    }, 10000);
  }

  getScoreColor(score) {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#FF9800';
    return '#F44336';
  }

  highlightSEOIssues(issues) {
    // Remove existing highlights
    this.removeHighlights();

    issues.forEach(issue => {
      if (issue.elementSelector) {
        const elements = document.querySelectorAll(issue.elementSelector);
        elements.forEach(element => {
          this.highlightElement(element, issue.severity);
        });
      }
    });
  }

  highlightElement(element, severity) {
    const highlight = document.createElement('div');
    highlight.className = `seo-highlight seo-highlight-${severity}`;
    highlight.style.cssText = `
      position: absolute;
      border: 2px solid ${this.getSeverityColor(severity)};
      background: ${this.getSeverityColor(severity)}20;
      pointer-events: none;
      z-index: 9999;
      border-radius: 2px;
    `;

    const rect = element.getBoundingClientRect();
    highlight.style.top = `${rect.top + window.scrollY}px`;
    highlight.style.left = `${rect.left + window.scrollX}px`;
    highlight.style.width = `${rect.width}px`;
    highlight.style.height = `${rect.height}px`;

    document.body.appendChild(highlight);
  }

  getSeverityColor(severity) {
    switch (severity) {
      case 'critical': return '#F44336';
      case 'warning': return '#FF9800';
      case 'info': return '#2196F3';
      default: return '#9E9E9E';
    }
  }

  removeHighlights() {
    const highlights = document.querySelectorAll('.seo-highlight');
    highlights.forEach(highlight => highlight.remove());
  }

  async getSettings() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getSettings' }, (response) => {
        resolve(response?.data || {});
      });
    });
  }
}

// Initialize the content analyzer
const seoAnalyzer = new SEOContentAnalyzer();