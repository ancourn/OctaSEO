// SEO AI Pro Options Page JavaScript
class SEOOptions {
  constructor() {
    this.settings = {};
    this.licenseStatus = 'free';
    
    this.init();
  }

  async init() {
    // Initialize event listeners
    this.initEventListeners();
    
    // Load current settings
    await this.loadSettings();
    
    // Load license status
    await this.loadLicenseStatus();
    
    // Load extension info
    this.loadExtensionInfo();
    
    console.log('SEO AI Pro Options initialized');
  }

  initEventListeners() {
    // Save button
    document.getElementById('saveBtn').addEventListener('click', () => {
      this.saveSettings();
    });

    // Reset button
    document.getElementById('resetBtn').addEventListener('click', () => {
      this.resetSettings();
    });

    // License activation
    document.getElementById('activateLicenseBtn').addEventListener('click', () => {
      this.showLicenseModal();
    });

    document.getElementById('upgradeBtn').addEventListener('click', () => {
      this.openUpgradePage();
    });

    // License modal
    document.getElementById('closeLicenseModal').addEventListener('click', () => {
      this.hideLicenseModal();
    });

    document.getElementById('cancelLicenseBtn').addEventListener('click', () => {
      this.hideLicenseModal();
    });

    document.getElementById('validateLicenseBtn').addEventListener('click', () => {
      this.validateLicense();
    });

    // Clear data button
    document.getElementById('clearDataBtn').addEventListener('click', () => {
      this.clearAllData();
    });

    // Settings changes
    const settingsInputs = [
      'autoAnalyze', 'showNotifications', 'theme', 'language',
      'analysisDepth', 'includeCompetitorAnalysis', 'enableRealTime',
      'analyticsEnabled', 'localDataOnly'
    ];

    settingsInputs.forEach(inputId => {
      const input = document.getElementById(inputId);
      if (input) {
        input.addEventListener('change', () => {
          this.updateSetting(inputId, input.type === 'checkbox' ? input.checked : input.value);
        });
      }
    });

    // Back button
    document.getElementById('backBtn').addEventListener('click', () => {
      window.close();
    });

    // Close modal when clicking outside
    document.getElementById('licenseModal').addEventListener('click', (e) => {
      if (e.target.id === 'licenseModal') {
        this.hideLicenseModal();
      }
    });
  }

  async loadSettings() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'getSettings'
      });

      if (response.success) {
        this.settings = response.data;
        this.updateSettingsUI();
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      this.showError('Failed to load settings');
    }
  }

  updateSettingsUI() {
    // Update checkboxes
    const checkboxes = ['autoAnalyze', 'showNotifications', 'includeCompetitorAnalysis', 'enableRealTime', 'analyticsEnabled', 'localDataOnly'];
    checkboxes.forEach(setting => {
      const element = document.getElementById(setting);
      if (element) {
        element.checked = this.settings[setting] || false;
      }
    });

    // Update selects
    const selects = {
      theme: this.settings.theme || 'light',
      language: this.settings.language || 'en',
      analysisDepth: this.settings.analysisDepth || 'standard'
    };

    Object.entries(selects).forEach(([key, value]) => {
      const element = document.getElementById(key);
      if (element) {
        element.value = value;
      }
    });

    // Disable Pro features for free users
    this.updateProFeatureAvailability();
  }

  updateProFeatureAvailability() {
    const isPro = this.licenseStatus === 'pro' || this.licenseStatus === 'enterprise';
    
    const proFeatures = ['enableRealTime', 'includeCompetitorAnalysis'];
    proFeatures.forEach(featureId => {
      const element = document.getElementById(featureId);
      if (element) {
        element.disabled = !isPro;
        if (!isPro) {
          element.parentElement.style.opacity = '0.5';
          element.parentElement.style.position = 'relative';
          
          // Add upgrade badge
          if (!element.parentElement.querySelector('.upgrade-badge')) {
            const badge = document.createElement('span');
            badge.className = 'upgrade-badge';
            badge.textContent = 'Pro';
            badge.style.cssText = `
              position: absolute;
              top: -8px;
              right: -8px;
              background: #f59e0b;
              color: white;
              padding: 2px 6px;
              border-radius: 4px;
              font-size: 10px;
              font-weight: bold;
            `;
            element.parentElement.appendChild(badge);
          }
        } else {
          element.parentElement.style.opacity = '1';
          const badge = element.parentElement.querySelector('.upgrade-badge');
          if (badge) badge.remove();
        }
      }
    });
  }

  async loadLicenseStatus() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'getLicenseStatus'
      });

      if (response.success) {
        this.licenseStatus = response.data;
        this.updateLicenseUI();
      }
    } catch (error) {
      console.error('Failed to load license status:', error);
    }
  }

  updateLicenseUI() {
    // Update license badge
    const licenseBadge = document.getElementById('currentLicenseStatus');
    if (licenseBadge) {
      licenseBadge.textContent = this.licenseStatus.charAt(0).toUpperCase() + this.licenseStatus.slice(1);
      licenseBadge.className = `license-badge ${this.licenseStatus}`;
    }

    // Update email display
    const emailElement = document.getElementById('licenseEmail');
    if (emailElement) {
      // Try to get email from storage
      chrome.storage.local.get(['userEmail'], (result) => {
        emailElement.textContent = result.userEmail || 'Not logged in';
      });
    }

    // Show/hide feature lists
    const freeFeatures = document.getElementById('freeFeatures');
    const proFeatures = document.getElementById('proFeatures');
    
    if (freeFeatures) {
      freeFeatures.style.display = this.licenseStatus === 'free' ? 'block' : 'none';
    }
    
    if (proFeatures) {
      proFeatures.style.display = this.licenseStatus !== 'free' ? 'block' : 'none';
    }

    // Update button visibility
    const activateBtn = document.getElementById('activateLicenseBtn');
    const upgradeBtn = document.getElementById('upgradeBtn');
    
    if (activateBtn) {
      activateBtn.style.display = this.licenseStatus === 'free' ? 'block' : 'none';
    }
    
    if (upgradeBtn) {
      upgradeBtn.style.display = this.licenseStatus === 'free' ? 'block' : 'none';
    }

    // Update Pro feature availability
    this.updateProFeatureAvailability();
  }

  loadExtensionInfo() {
    const manifest = chrome.runtime.getManifest();
    
    // Update version
    const versionElement = document.getElementById('extensionVersion');
    if (versionElement) {
      versionElement.textContent = manifest.version;
    }

    // Update last updated (use install time)
    chrome.management && chrome.management.getSelf((info) => {
      const installTime = new Date(info.installTime);
      const updatedElement = document.getElementById('lastUpdated');
      if (updatedElement) {
        updatedElement.textContent = installTime.toLocaleDateString();
      }
    });
  }

  updateSetting(key, value) {
    this.settings[key] = value;
  }

  async saveSettings() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'updateSettings',
        settings: this.settings
      });

      if (response.success) {
        this.showSuccess('Settings saved successfully');
      } else {
        this.showError('Failed to save settings');
      }
    } catch (error) {
      console.error('Failed to save settings:', error);
      this.showError('Failed to save settings');
    }
  }

  async resetSettings() {
    if (!confirm('Are you sure you want to reset all settings to defaults?')) {
      return;
    }

    try {
      const defaultSettings = {
        autoAnalyze: true,
        showNotifications: true,
        theme: 'light',
        language: 'en',
        analysisDepth: 'standard',
        includeCompetitorAnalysis: false,
        enableRealTime: false,
        analyticsEnabled: true,
        localDataOnly: false
      };

      const response = await chrome.runtime.sendMessage({
        action: 'updateSettings',
        settings: defaultSettings
      });

      if (response.success) {
        this.settings = defaultSettings;
        this.updateSettingsUI();
        this.showSuccess('Settings reset to defaults');
      } else {
        this.showError('Failed to reset settings');
      }
    } catch (error) {
      console.error('Failed to reset settings:', error);
      this.showError('Failed to reset settings');
    }
  }

  showLicenseModal() {
    const modal = document.getElementById('licenseModal');
    if (modal) {
      modal.style.display = 'flex';
      
      // Clear previous inputs
      document.getElementById('licenseKey').value = '';
      document.getElementById('licenseEmailInput').value = '';
      document.getElementById('licenseError').style.display = 'none';
    }
  }

  hideLicenseModal() {
    const modal = document.getElementById('licenseModal');
    if (modal) {
      modal.style.display = 'none';
    }
  }

  async validateLicense() {
    const licenseKey = document.getElementById('licenseKey').value.trim();
    const email = document.getElementById('licenseEmailInput').value.trim();
    const errorElement = document.getElementById('licenseError');

    // Clear previous errors
    errorElement.style.display = 'none';

    // Validation
    if (!licenseKey) {
      this.showLicenseError('Please enter a license key');
      return;
    }

    if (!email) {
      this.showLicenseError('Please enter your email address');
      return;
    }

    if (!this.isValidEmail(email)) {
      this.showLicenseError('Please enter a valid email address');
      return;
    }

    try {
      // Show loading state
      const validateBtn = document.getElementById('validateLicenseBtn');
      const originalText = validateBtn.textContent;
      validateBtn.textContent = 'Validating...';
      validateBtn.disabled = true;

      const response = await chrome.runtime.sendMessage({
        action: 'validateLicense',
        licenseKey: licenseKey
      });

      if (response.success && response.data.isValid) {
        // Save license key and email
        await chrome.storage.local.set({
          licenseKey: licenseKey,
          userEmail: email
        });

        // Update license status
        this.licenseStatus = response.data.status;
        this.updateLicenseUI();
        
        this.hideLicenseModal();
        this.showSuccess('License activated successfully!');
      } else {
        this.showLicenseError('Invalid license key. Please check and try again.');
      }
    } catch (error) {
      console.error('License validation failed:', error);
      this.showLicenseError('Failed to validate license. Please try again.');
    } finally {
      // Reset button state
      const validateBtn = document.getElementById('validateLicenseBtn');
      validateBtn.textContent = 'Activate';
      validateBtn.disabled = false;
    }
  }

  showLicenseError(message) {
    const errorElement = document.getElementById('licenseError');
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
    }
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  async clearAllData() {
    if (!confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      return;
    }

    if (!confirm('This will remove all analysis history, settings, and license information. Are you absolutely sure?')) {
      return;
    }

    try {
      // Clear all chrome storage
      await chrome.storage.local.clear();
      
      // Reset to defaults
      await this.setDefaults();
      
      // Reload settings and license status
      await this.loadSettings();
      await this.loadLicenseStatus();
      
      this.showSuccess('All data cleared successfully');
    } catch (error) {
      console.error('Failed to clear data:', error);
      this.showError('Failed to clear data');
    }
  }

  async setDefaults() {
    const defaults = {
      licenseKey: '',
      licenseStatus: 'free',
      userEmail: '',
      analysisHistory: [],
      settings: {
        autoAnalyze: true,
        showNotifications: true,
        theme: 'light',
        language: 'en',
        analysisDepth: 'standard',
        includeCompetitorAnalysis: false,
        enableRealTime: false,
        analyticsEnabled: true,
        localDataOnly: false
      }
    };

    await chrome.storage.local.set(defaults);
    this.settings = defaults.settings;
    this.licenseStatus = 'free';
  }

  openUpgradePage() {
    chrome.tabs.create({
      url: 'https://seo-ai-pro.com/pricing'
    });
  }

  showSuccess(message) {
    this.showNotification(message, 'success');
  }

  showError(message) {
    this.showNotification(message, 'error');
  }

  showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 20px;
      border-radius: 6px;
      color: white;
      font-weight: 500;
      z-index: 10000;
      max-width: 300px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    if (type === 'success') {
      notification.style.background = '#10b981';
    } else {
      notification.style.background = '#ef4444';
    }

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}

// Initialize options page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new SEOOptions();
});