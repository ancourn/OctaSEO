// SEO AI Pro Popup JavaScript
class SEOPopup {
  constructor() {
    this.currentAnalysis = null;
    this.currentTab = null;
    this.licenseStatus = 'free';
    
    this.init();
  }

  async init() {
    // Initialize event listeners
    this.initEventListeners();
    
    // Get current tab info
    await this.getCurrentTab();
    
    // Load license status
    await this.loadLicenseStatus();
    
    // Load any existing analysis for current tab
    await this.loadCurrentAnalysis();
    
    console.log('SEO AI Pro Popup initialized');
  }

  initEventListeners() {
    // Analyze button
    document.getElementById('analyzeBtn').addEventListener('click', () => {
      this.analyzeCurrentPage();
    });

    // Settings button
    document.getElementById('settingsBtn').addEventListener('click', () => {
      this.openSettings();
    });

    // Highlight issues button
    document.getElementById('highlightBtn').addEventListener('click', () => {
      this.highlightIssues();
    });

    // Export button
    document.getElementById('exportBtn').addEventListener('click', () => {
      this.exportAnalysis();
    });

    // History button
    document.getElementById('historyBtn').addEventListener('click', () => {
      this.openHistory();
    });

    // Upgrade button
    document.getElementById('upgradeBtn').addEventListener('click', () => {
      this.openUpgradePage();
    });

    // Footer links
    document.getElementById('optionsLink').addEventListener('click', (e) => {
      e.preventDefault();
      this.openSettings();
    });

    document.getElementById('helpLink').addEventListener('click', (e) => {
      e.preventDefault();
      this.openHelp();
    });
  }

  async getCurrentTab() {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      this.currentTab = tabs[0];
      
      // Update URL display
      if (this.currentTab) {
        const urlElement = document.getElementById('scoreUrl');
        if (urlElement) {
          urlElement.textContent = this.currentTab.url;
        }
      }
    } catch (error) {
      console.error('Failed to get current tab:', error);
    }
  }

  async loadLicenseStatus() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'getLicenseStatus'
      });

      if (response.success) {
        this.licenseStatus = response.data;
        this.updateLicenseDisplay();
      }
    } catch (error) {
      console.error('Failed to load license status:', error);
    }
  }

  updateLicenseDisplay() {
    const licenseBadge = document.getElementById('licenseBadge');
    if (licenseBadge) {
      licenseBadge.textContent = this.licenseStatus.charAt(0).toUpperCase() + this.licenseStatus.slice(1);
      licenseBadge.className = `license-badge ${this.licenseStatus}`;
    }

    // Update upgrade button visibility
    const upgradeBtn = document.getElementById('upgradeBtn');
    if (upgradeBtn) {
      upgradeBtn.style.display = this.licenseStatus === 'free' ? 'flex' : 'none';
    }
  }

  async loadCurrentAnalysis() {
    try {
      if (!this.currentTab) return;

      const response = await chrome.runtime.sendMessage({
        action: 'getAnalysisHistory'
      });

      if (response.success) {
        const history = response.data;
        const currentAnalysis = history.find(analysis => 
          analysis.extensionData && analysis.extensionData.url === this.currentTab.url
        );

        if (currentAnalysis) {
          this.currentAnalysis = currentAnalysis;
          this.displayAnalysisResults(currentAnalysis);
        }
      }
    } catch (error) {
      console.error('Failed to load current analysis:', error);
    }
  }

  async analyzeCurrentPage() {
    if (!this.currentTab) {
      this.showError('No active tab found');
      return;
    }

    // Show loading state
    this.showLoading(true);
    document.getElementById('analyzeBtn').disabled = true;

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'analyzePage'
      });

      if (response.success) {
        this.currentAnalysis = response.data;
        this.displayAnalysisResults(response.data);
        
        // Save analysis to history
        await chrome.runtime.sendMessage({
          action: 'saveAnalysis',
          analysis: response.data
        });
      } else {
        this.showError(response.error || 'Analysis failed');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      this.showError('Failed to analyze page. Please try again.');
    } finally {
      this.showLoading(false);
      document.getElementById('analyzeBtn').disabled = false;
    }
  }

  displayAnalysisResults(analysis) {
    // Hide placeholder, show results
    document.getElementById('analysisPlaceholder').style.display = 'none';
    document.getElementById('analysisResults').style.display = 'block';

    // Update score display
    this.updateScoreDisplay(analysis.seoScore || 0);
    
    // Update metrics
    this.updateMetricsDisplay(analysis);
    
    // Update issues
    this.updateIssuesDisplay(analysis.recommendations || []);
    
    // Enable action buttons
    this.enableActionButtons(true);
  }

  updateScoreDisplay(score) {
    const scoreValue = document.getElementById('scoreValue');
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreLabel = document.getElementById('scoreLabel');
    
    if (scoreValue) scoreValue.textContent = score;
    
    // Update circle styling based on score
    if (scoreCircle) {
      scoreCircle.className = 'score-circle';
      if (score >= 80) {
        scoreCircle.classList.add('score-excellent');
        if (scoreLabel) scoreLabel.textContent = 'Excellent';
      } else if (score >= 60) {
        scoreCircle.classList.add('score-good');
        if (scoreLabel) scoreLabel.textContent = 'Good';
      } else if (score >= 40) {
        scoreCircle.classList.add('score-fair');
        if (scoreLabel) scoreLabel.textContent = 'Fair';
      } else {
        scoreCircle.classList.add('score-poor');
        if (scoreLabel) scoreLabel.textContent = 'Needs Improvement';
      }
    }
  }

  updateMetricsDisplay(analysis) {
    // Update basic metrics
    const wordCount = document.getElementById('wordCount');
    const headingCount = document.getElementById('headingCount');
    const imageCount = document.getElementById('imageCount');
    const linkCount = document.getElementById('linkCount');

    if (wordCount) {
      wordCount.textContent = analysis.basicMetrics?.wordCount || 
                            analysis.wordCount || 
                            this.extractWordCount(analysis) || '--';
    }

    if (headingCount) {
      headingCount.textContent = analysis.basicMetrics?.headingCount || 
                               analysis.headings?.length || '--';
    }

    if (imageCount) {
      imageCount.textContent = analysis.basicMetrics?.imageCount || 
                             analysis.images?.length || '--';
    }

    if (linkCount) {
      linkCount.textContent = analysis.basicMetrics?.linkCount || 
                           analysis.links?.length || '--';
    }
  }

  extractWordCount(analysis) {
    // Try to extract word count from various possible locations
    if (analysis.content) {
      return analysis.content.split(/\s+/).filter(word => word.length > 0).length;
    }
    return null;
  }

  updateIssuesDisplay(recommendations) {
    const issuesList = document.getElementById('issuesList');
    if (!issuesList) return;

    // Clear existing issues
    issuesList.innerHTML = '';

    // Show top 3 issues
    const topIssues = recommendations.slice(0, 3);
    
    if (topIssues.length === 0) {
      issuesList.innerHTML = '<div class="issue-item info"><div class="issue-content"><div class="issue-title">No issues found</div><div class="issue-description">Great job! Your page looks well-optimized.</div></div></div>';
      return;
    }

    topIssues.forEach(issue => {
      const issueElement = this.createIssueElement(issue);
      issuesList.appendChild(issueElement);
    });
  }

  createIssueElement(issue) {
    const div = document.createElement('div');
    div.className = `issue-item ${issue.priority}`;
    
    const severity = issue.priority === 'high' ? 'critical' : 
                    issue.priority === 'medium' ? 'warning' : 'info';
    
    div.innerHTML = `
      <div class="issue-icon ${severity}">
        ${issue.priority === 'high' ? '!' : issue.priority === 'medium' ? '!' : 'i'}
      </div>
      <div class="issue-content">
        <div class="issue-title">${issue.issue}</div>
        <div class="issue-description">${issue.solution}</div>
      </div>
    `;
    
    return div;
  }

  enableActionButtons(enabled) {
    const buttons = ['highlightBtn', 'exportBtn'];
    buttons.forEach(btnId => {
      const btn = document.getElementById(btnId);
      if (btn) btn.disabled = !enabled;
    });
  }

  async highlightIssues() {
    if (!this.currentAnalysis || !this.currentTab) {
      this.showError('No analysis data available');
      return;
    }

    try {
      // Send message to content script to highlight issues
      const response = await chrome.tabs.sendMessage(this.currentTab.id, {
        action: 'highlightIssues',
        issues: this.currentAnalysis.recommendations || []
      });

      if (response && response.success) {
        this.showSuccess('Issues highlighted on the page');
      } else {
        this.showError('Failed to highlight issues');
      }
    } catch (error) {
      console.error('Failed to highlight issues:', error);
      this.showError('Failed to highlight issues. Please refresh the page and try again.');
    }
  }

  exportAnalysis() {
    if (!this.currentAnalysis) {
      this.showError('No analysis data available');
      return;
    }

    try {
      const exportData = {
        url: this.currentAnalysis.extensionData?.url || this.currentTab?.url || '',
        analyzedAt: this.currentAnalysis.extensionData?.analyzedAt || new Date().toISOString(),
        seoScore: this.currentAnalysis.seoScore || 0,
        metrics: this.currentAnalysis.basicMetrics || {},
        recommendations: this.currentAnalysis.recommendations || [],
        fullAnalysis: this.currentAnalysis
      };

      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `seo-analysis-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      
      URL.revokeObjectURL(url);
      this.showSuccess('Analysis exported successfully');
    } catch (error) {
      console.error('Failed to export analysis:', error);
      this.showError('Failed to export analysis');
    }
  }

  openHistory() {
    chrome.tabs.create({
      url: chrome.runtime.getURL('history.html')
    });
    window.close();
  }

  openSettings() {
    chrome.tabs.create({
      url: chrome.runtime.getURL('options.html')
    });
    window.close();
  }

  openHelp() {
    chrome.tabs.create({
      url: 'https://seo-ai-pro.com/help'
    });
    window.close();
  }

  openUpgradePage() {
    chrome.tabs.create({
      url: 'https://seo-ai-pro.com/pricing'
    });
    window.close();
  }

  showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
      overlay.style.display = show ? 'flex' : 'none';
    }
  }

  showError(message) {
    // Create a temporary error message
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #fee2e2;
      color: #991b1b;
      padding: 12px 20px;
      border-radius: 6px;
      border: 1px solid #fecaca;
      font-size: 14px;
      z-index: 1000;
      max-width: 300px;
      text-align: center;
    `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);

    setTimeout(() => {
      errorDiv.remove();
    }, 3000);
  }

  showSuccess(message) {
    // Create a temporary success message
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #d1fae5;
      color: #065f46;
      padding: 12px 20px;
      border-radius: 6px;
      border: 1px solid #a7f3d0;
      font-size: 14px;
      z-index: 1000;
      max-width: 300px;
      text-align: center;
    `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);

    setTimeout(() => {
      successDiv.remove();
    }, 3000);
  }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new SEOPopup();
});