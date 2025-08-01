// SEO AI Pro Background Service Worker
class SEOBackgroundService {
  constructor() {
    this.apiBaseUrl = 'http://localhost:3000/api';
    this.licenseCache = new Map();
    this.analysisCache = new Map();
    this.init();
  }

  async init() {
    // Set up event listeners
    chrome.runtime.onInstalled.addListener(this.handleInstall.bind(this));
    chrome.runtime.onMessage.addListener(this.handleMessage.bind(this));
    chrome.action.onClicked.addListener(this.handleActionClick.bind(this));
    
    // Set up periodic license validation
    setInterval(this.validateLicense.bind(this), 3600000); // Every hour
    
    console.log('SEO AI Pro Background Service initialized');
  }

  async handleInstall(details) {
    if (details.reason === 'install') {
      // First-time installation
      await this.setDefaults();
      chrome.tabs.create({
        url: chrome.runtime.getURL('welcome.html')
      });
    } else if (details.reason === 'update') {
      // Extension update
      console.log('SEO AI Pro updated to version', chrome.runtime.getManifest().version);
    }
  }

  async setDefaults() {
    await chrome.storage.local.set({
      licenseKey: '',
      licenseStatus: 'free',
      analysisHistory: [],
      settings: {
        autoAnalyze: true,
        showNotifications: true,
        theme: 'light',
        language: 'en'
      }
    });
  }

  async handleMessage(message, sender, sendResponse) {
    try {
      switch (message.action) {
        case 'analyzePage':
          const analysis = await this.analyzePage(sender.tab);
          sendResponse({ success: true, data: analysis });
          break;
          
        case 'validateLicense':
          const licenseResult = await this.validateLicense(message.licenseKey);
          sendResponse({ success: true, data: licenseResult });
          break;
          
        case 'getLicenseStatus':
          const status = await this.getLicenseStatus();
          sendResponse({ success: true, data: status });
          break;
          
        case 'getAnalysisHistory':
          const history = await this.getAnalysisHistory();
          sendResponse({ success: true, data: history });
          break;
          
        case 'saveAnalysis':
          await this.saveAnalysis(message.analysis);
          sendResponse({ success: true });
          break;
          
        case 'getSettings':
          const settings = await this.getSettings();
          sendResponse({ success: true, data: settings });
          break;
          
        case 'updateSettings':
          await this.updateSettings(message.settings);
          sendResponse({ success: true });
          break;
          
        default:
          sendResponse({ success: false, error: 'Unknown action' });
      }
    } catch (error) {
      console.error('Background service error:', error);
      sendResponse({ success: false, error: error.message });
    }
    
    return true; // Keep message channel open for async responses
  }

  async handleActionClick(tab) {
    // Open popup when extension icon is clicked
    // This is handled automatically by Chrome, but we can add custom logic here
    console.log('Extension icon clicked on tab:', tab.id);
  }

  async analyzePage(tab) {
    try {
      // Get page content through content script
      const pageData = await this.executeContentScript(tab.id, {
        action: 'getPageData'
      });

      // Perform SEO analysis
      const analysis = await this.performSEOAnalysis(pageData);
      
      // Cache the analysis
      this.analysisCache.set(tab.id, {
        data: analysis,
        timestamp: Date.now()
      });

      return analysis;
    } catch (error) {
      console.error('Page analysis failed:', error);
      throw error;
    }
  }

  async executeContentScript(tabId, message) {
    return new Promise((resolve, reject) => {
      chrome.tabs.sendMessage(tabId, message, (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else if (response && response.success) {
          resolve(response.data);
        } else {
          reject(new Error(response?.error || 'Content script communication failed'));
        }
      });
    });
  }

  async performSEOAnalysis(pageData) {
    try {
      const response = await fetch(`${this.apiBaseUrl}/seo-analysis`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-type': 'extension',
          'x-license-key': await this.getStoredLicenseKey()
        },
        body: JSON.stringify({
          content: pageData.content,
          url: pageData.url,
          title: pageData.title,
          metaDescription: pageData.metaDescription,
          headings: pageData.headings,
          images: pageData.images,
          links: pageData.links,
          context: {
            userType: 'extension',
            source: 'chrome-extension',
            timestamp: new Date().toISOString()
          }
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const analysis = await response.json();
      
      // Add extension-specific metadata
      analysis.extensionData = {
        analyzedAt: new Date().toISOString(),
        url: pageData.url,
        tabId: pageData.tabId
      };

      return analysis;
    } catch (error) {
      console.error('SEO analysis API call failed:', error);
      // Fallback to basic analysis
      return this.performBasicAnalysis(pageData);
    }
  }

  performBasicAnalysis(pageData) {
    // Basic fallback analysis when API is unavailable
    const wordCount = pageData.content.split(' ').length;
    const titleLength = pageData.title?.length || 0;
    const metaLength = pageData.metaDescription?.length || 0;
    const headingCount = pageData.headings?.length || 0;
    const imageCount = pageData.images?.length || 0;
    const linkCount = pageData.links?.length || 0;

    return {
      seoScore: this.calculateBasicScore({
        wordCount, titleLength, metaLength, headingCount, imageCount, linkCount
      }),
      basicMetrics: {
        wordCount,
        titleLength,
        metaLength,
        headingCount,
        imageCount,
        linkCount
      },
      recommendations: this.generateBasicRecommendations({
        wordCount, titleLength, metaLength, headingCount, imageCount, linkCount
      }),
      isFallback: true
    };
  }

  calculateBasicScore(metrics) {
    let score = 0;
    
    // Title score (0-25 points)
    if (metrics.titleLength >= 30 && metrics.titleLength <= 60) score += 25;
    else if (metrics.titleLength > 0) score += 10;
    
    // Meta description score (0-20 points)
    if (metrics.metaLength >= 120 && metrics.metaLength <= 160) score += 20;
    else if (metrics.metaLength > 0) score += 10;
    
    // Content length score (0-25 points)
    if (metrics.wordCount >= 300) score += 25;
    else if (metrics.wordCount >= 150) score += 15;
    else if (metrics.wordCount > 0) score += 5;
    
    // Headings score (0-15 points)
    if (metrics.headingCount >= 1) score += 15;
    
    // Images score (0-10 points)
    if (metrics.imageCount >= 1) score += 10;
    
    // Links score (0-5 points)
    if (metrics.linkCount >= 1) score += 5;
    
    return Math.min(score, 100);
  }

  generateBasicRecommendations(metrics) {
    const recommendations = [];
    
    if (metrics.titleLength === 0) {
      recommendations.push({
        priority: 'high',
        category: 'technical',
        issue: 'Missing page title',
        solution: 'Add a descriptive title between 30-60 characters',
        whyThisMatters: 'Page titles are crucial for SEO and user experience'
      });
    } else if (metrics.titleLength < 30 || metrics.titleLength > 60) {
      recommendations.push({
        priority: 'medium',
        category: 'content',
        issue: 'Title length not optimal',
        solution: 'Adjust title length to 30-60 characters for better SEO',
        whyThisMatters: 'Optimal title length improves search engine visibility'
      });
    }
    
    if (metrics.metaLength === 0) {
      recommendations.push({
        priority: 'high',
        category: 'technical',
        issue: 'Missing meta description',
        solution: 'Add a compelling meta description between 120-160 characters',
        whyThisMatters: 'Meta descriptions improve click-through rates from search results'
      });
    } else if (metrics.metaLength < 120 || metrics.metaLength > 160) {
      recommendations.push({
        priority: 'medium',
        category: 'content',
        issue: 'Meta description length not optimal',
        solution: 'Adjust meta description to 120-160 characters',
        whyThisMatters: 'Optimal length ensures full display in search results'
      });
    }
    
    if (metrics.wordCount < 300) {
      recommendations.push({
        priority: 'medium',
        category: 'content',
        issue: 'Content too short',
        solution: 'Expand content to at least 300 words for better SEO',
        whyThisMatters: 'Longer content tends to rank better and provides more value'
      });
    }
    
    if (metrics.headingCount === 0) {
      recommendations.push({
        priority: 'medium',
        category: 'structure',
        issue: 'No headings found',
        solution: 'Add H1, H2, and H3 headings to structure content',
        whyThisMatters: 'Headings improve readability and SEO structure'
      });
    }
    
    return recommendations;
  }

  async validateLicense(licenseKey = null) {
    try {
      const key = licenseKey || await this.getStoredLicenseKey();
      
      if (!key) {
        return { status: 'free', isValid: true, tier: 'free' };
      }

      // Check cache first
      if (this.licenseCache.has(key)) {
        const cached = this.licenseCache.get(key);
        if (Date.now() - cached.timestamp < 3600000) { // 1 hour cache
          return cached.data;
        }
      }

      // Validate with API
      const response = await fetch(`${this.apiBaseUrl}/auth/validate-license`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          licenseKey: key,
          platform: 'chrome-extension'
        })
      });

      if (!response.ok) {
        throw new Error('License validation failed');
      }

      const result = await response.json();
      
      // Cache the result
      this.licenseCache.set(key, {
        data: result,
        timestamp: Date.now()
      });

      // Update storage
      await chrome.storage.local.set({ licenseStatus: result.status });

      return result;
    } catch (error) {
      console.error('License validation failed:', error);
      return { status: 'free', isValid: false, tier: 'free', error: error.message };
    }
  }

  async getStoredLicenseKey() {
    const result = await chrome.storage.local.get('licenseKey');
    return result.licenseKey || '';
  }

  async getLicenseStatus() {
    const result = await chrome.storage.local.get('licenseStatus');
    return result.licenseStatus || 'free';
  }

  async getAnalysisHistory() {
    const result = await chrome.storage.local.get('analysisHistory');
    return result.analysisHistory || [];
  }

  async saveAnalysis(analysis) {
    const history = await this.getAnalysisHistory();
    history.unshift({
      ...analysis,
      savedAt: new Date().toISOString()
    });
    
    // Keep only last 50 analyses
    const trimmedHistory = history.slice(0, 50);
    
    await chrome.storage.local.set({ analysisHistory: trimmedHistory });
  }

  async getSettings() {
    const result = await chrome.storage.local.get('settings');
    return result.settings || {
      autoAnalyze: true,
      showNotifications: true,
      theme: 'light',
      language: 'en'
    };
  }

  async updateSettings(settings) {
    const currentSettings = await this.getSettings();
    const updatedSettings = { ...currentSettings, ...settings };
    await chrome.storage.local.set({ settings: updatedSettings });
  }
}

// Initialize the background service
const seoService = new SEOBackgroundService();