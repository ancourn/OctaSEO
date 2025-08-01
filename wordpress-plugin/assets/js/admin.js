(function($) {
    'use strict';

    // SEO AI Pro Admin JavaScript
    var SEOAIProAdmin = {
        init: function() {
            this.bindEvents();
            this.initializePlugins();
            this.checkLicenseStatus();
        },

        bindEvents: function() {
            // License validation
            $(document).on('click', '#seo-ai-pro-validate-license', this.validateLicense.bind(this));
            $(document).on('click', '#seo-ai-pro-deactivate-license', this.deactivateLicense.bind(this));

            // Settings save
            $(document).on('click', '#seo-ai-pro-save-settings', this.saveSettings.bind(this));

            // SEO analysis
            $(document).on('click', '#seo-analyze-btn', this.analyzeContent.bind(this));
            $(document).on('click', '#seo-view-report-btn', this.viewReport.bind(this));

            // Keyword research
            $(document).on('click', '#seo-keyword-research-btn', this.keywordResearch.bind(this));

            // Competitor analysis
            $(document).on('click', '#seo-competitor-analysis-btn', this.competitorAnalysis.bind(this));

            // Form submissions
            $(document).on('submit', '.seo-ai-pro-form', this.handleFormSubmit.bind(this));
        },

        initializePlugins: function() {
            // Initialize tooltips if available
            if (typeof $.fn.tooltip === 'function') {
                $('[data-toggle="tooltip"]').tooltip();
            }

            // Initialize select2 if available
            if (typeof $.fn.select2 === 'function') {
                $('.seo-ai-pro-select2').select2({
                    width: '100%',
                    placeholder: function() {
                        return $(this).data('placeholder');
                    }
                });
            }
        },

        checkLicenseStatus: function() {
            var status = seoAIProAdmin.licenseStatus;
            this.updateLicenseUI(status);
        },

        updateLicenseUI: function(status) {
            var $badge = $('.seo-ai-pro-license-badge');
            var $status = $('.seo-ai-pro-license-status');

            $badge.removeClass('active inactive expired').addClass(status);
            $status.removeClass('active inactive expired').addClass(status);

            // Update pro features availability
            if (status !== 'active') {
                $('.seo-ai-pro-pro-feature').addClass('disabled').prop('disabled', true);
                $('.seo-ai-pro-pro-notice').show();
            } else {
                $('.seo-ai-pro-pro-feature').removeClass('disabled').prop('disabled', false);
                $('.seo-ai-pro-pro-notice').hide();
            }
        },

        validateLicense: function(e) {
            e.preventDefault();
            
            var $button = $(e.currentTarget);
            var $licenseKey = $('#seo-ai-pro-license-key');
            var licenseKey = $licenseKey.val().trim();

            if (!licenseKey) {
                this.showNotice('Please enter a license key.', 'error');
                return;
            }

            this.showLoading($button);
            
            $.ajax({
                url: seoAIProAdmin.ajaxUrl,
                type: 'POST',
                data: {
                    action: 'seo_ai_pro_validate_license',
                    nonce: seoAIProAdmin.nonce,
                    license_key: licenseKey
                },
                success: function(response) {
                    if (response.success) {
                        this.showNotice(seoAIProAdmin.strings.licenseActivated, 'success');
                        this.updateLicenseUI('active');
                        location.reload();
                    } else {
                        this.showNotice(response.data.message || seoAIProAdmin.strings.licenseError, 'error');
                    }
                }.bind(this),
                error: function() {
                    this.showNotice('An error occurred while validating the license.', 'error');
                }.bind(this),
                complete: function() {
                    this.hideLoading($button);
                }.bind(this)
            });
        },

        deactivateLicense: function(e) {
            e.preventDefault();
            
            if (!confirm('Are you sure you want to deactivate the license?')) {
                return;
            }

            var $button = $(e.currentTarget);
            this.showLoading($button);
            
            $.ajax({
                url: seoAIProAdmin.ajaxUrl,
                type: 'POST',
                data: {
                    action: 'seo_ai_pro_deactivate_license',
                    nonce: seoAIProAdmin.nonce
                },
                success: function(response) {
                    if (response.success) {
                        this.showNotice('License deactivated successfully.', 'success');
                        this.updateLicenseUI('inactive');
                        $('#seo-ai-pro-license-key').val('');
                        location.reload();
                    } else {
                        this.showNotice(response.data.message || 'Failed to deactivate license.', 'error');
                    }
                }.bind(this),
                error: function() {
                    this.showNotice('An error occurred while deactivating the license.', 'error');
                }.bind(this),
                complete: function() {
                    this.hideLoading($button);
                }.bind(this)
            });
        },

        saveSettings: function(e) {
            e.preventDefault();
            
            var $button = $(e.currentTarget);
            var $form = $button.closest('form');
            var formData = $form.serialize();

            this.showLoading($button);
            
            $.ajax({
                url: seoAIProAdmin.ajaxUrl,
                type: 'POST',
                data: formData + '&action=seo_ai_pro_save_settings&nonce=' + seoAIProAdmin.nonce,
                success: function(response) {
                    if (response.success) {
                        this.showNotice(seoAIProAdmin.strings.saveSettings, 'success');
                    } else {
                        this.showNotice(response.data.message || 'Failed to save settings.', 'error');
                    }
                }.bind(this),
                error: function() {
                    this.showNotice('An error occurred while saving settings.', 'error');
                }.bind(this),
                complete: function() {
                    this.hideLoading($button);
                }.bind(this)
            });
        },

        analyzeContent: function(e) {
            e.preventDefault();
            
            var $button = $(e.currentTarget);
            var $metabox = $button.closest('#seo-ai-pro-analysis');
            var postId = $('#seo-post-id').val();
            var nonce = $('#seo-nonce').val();

            if (!postId || !nonce) {
                this.showNotice('Invalid post data.', 'error');
                return;
            }

            this.showLoading($button);
            this.showAnalysisLoading($metabox);
            
            $.ajax({
                url: seoAIProAdmin.ajaxUrl,
                type: 'POST',
                data: {
                    action: 'seo_ai_pro_analyze',
                    nonce: nonce,
                    post_id: postId
                },
                success: function(response) {
                    if (response.success) {
                        this.displayAnalysisResults(response.data, $metabox);
                        this.showNotice(seoAIProAdmin.strings.analysisComplete, 'success');
                    } else {
                        this.showNotice(response.data.message || seoAIProAdmin.strings.errorOccurred, 'error');
                    }
                }.bind(this),
                error: function() {
                    this.showNotice(seoAIProAdmin.strings.errorOccurred, 'error');
                }.bind(this),
                complete: function() {
                    this.hideLoading($button);
                    this.hideAnalysisLoading($metabox);
                }.bind(this)
            });
        },

        displayAnalysisResults: function(data, $metabox) {
            var score = data.seoScore || 0;
            var $scoreCircle = $('#seo-score-circle');
            var $scoreValue = $('#seo-score-value');
            var $scoreLabel = $('#seo-score-label');
            var $issues = $('#seo-issues');

            // Update score display
            $scoreValue.text(score);
            $scoreCircle.removeClass('excellent good fair poor');
            
            if (score >= 80) {
                $scoreCircle.addClass('excellent');
                $scoreLabel.text('Excellent');
            } else if (score >= 60) {
                $scoreCircle.addClass('good');
                $scoreLabel.text('Good');
            } else if (score >= 40) {
                $scoreCircle.addClass('fair');
                $scoreLabel.text('Fair');
            } else {
                $scoreCircle.addClass('poor');
                $scoreLabel.text('Needs Improvement');
            }

            // Display issues
            $issues.empty();
            if (data.recommendations && data.recommendations.length > 0) {
                data.recommendations.slice(0, 5).forEach(function(recommendation) {
                    var $issue = $('<div class="seo-ai-pro-issue ' + recommendation.priority + '">');
                    $issue.append('<div class="seo-ai-pro-issue-title">' + recommendation.issue + '</div>');
                    $issue.append('<div class="seo-ai-pro-issue-description">' + recommendation.solution + '</div>');
                    $issues.append($issue);
                });
                $issues.show();
            }

            // Show view report button
            $('#seo-view-report-btn').show();
        },

        viewReport: function(e) {
            e.preventDefault();
            // Open detailed report modal or redirect to report page
            alert('Detailed report feature coming soon!');
        },

        keywordResearch: function(e) {
            e.preventDefault();
            
            var $button = $(e.currentTarget);
            var $input = $('#seo-keyword-input');
            var keyword = $input.val().trim();

            if (!keyword) {
                this.showNotice('Please enter a keyword to research.', 'error');
                return;
            }

            if (seoAIProAdmin.licenseStatus !== 'active') {
                this.showNotice(seoAIProAdmin.strings.licenseRequired, 'warning');
                return;
            }

            this.showLoading($button);
            
            $.ajax({
                url: seoAIProAdmin.ajaxUrl,
                type: 'POST',
                data: {
                    action: 'seo_ai_pro_keyword_research',
                    nonce: seoAIProAdmin.nonce,
                    keyword: keyword
                },
                success: function(response) {
                    if (response.success) {
                        this.displayKeywordResults(response.data);
                    } else {
                        this.showNotice(response.data.message || 'Keyword research failed.', 'error');
                    }
                }.bind(this),
                error: function() {
                    this.showNotice('An error occurred during keyword research.', 'error');
                }.bind(this),
                complete: function() {
                    this.hideLoading($button);
                }.bind(this)
            });
        },

        displayKeywordResults: function(data) {
            var $results = $('#seo-keyword-results');
            $results.empty();

            if (data.keywords && data.keywords.length > 0) {
                var $table = $('<table class="wp-list-table widefat fixed striped">');
                $table.append('<thead><tr><th>Keyword</th><th>Volume</th><th>Competition</th><th>Intent</th></tr></thead>');
                var $tbody = $('<tbody>');
                
                data.keywords.forEach(function(keyword) {
                    var $row = $('<tr>');
                    $row.append('<td>' + keyword.keyword + '</td>');
                    $row.append('<td>' + keyword.volume + '</td>');
                    $row.append('<td>' + keyword.competition + '</td>');
                    $row.append('<td>' + keyword.intent + '</td>');
                    $tbody.append($row);
                });
                
                $table.append($tbody);
                $results.append($table);
            } else {
                $results.append('<p>No keyword results found.</p>');
            }
            
            $results.show();
        },

        competitorAnalysis: function(e) {
            e.preventDefault();
            
            var $button = $(e.currentTarget);
            var $urlInput = $('#seo-competitor-url');
            var url = $urlInput.val().trim();

            if (!url) {
                this.showNotice('Please enter a competitor URL.', 'error');
                return;
            }

            if (seoAIProAdmin.licenseStatus !== 'active') {
                this.showNotice(seoAIProAdmin.strings.licenseRequired, 'warning');
                return;
            }

            this.showLoading($button);
            
            $.ajax({
                url: seoAIProAdmin.ajaxUrl,
                type: 'POST',
                data: {
                    action: 'seo_ai_pro_competitor_analysis',
                    nonce: seoAIProAdmin.nonce,
                    url: url
                },
                success: function(response) {
                    if (response.success) {
                        this.displayCompetitorResults(response.data);
                    } else {
                        this.showNotice(response.data.message || 'Competitor analysis failed.', 'error');
                    }
                }.bind(this),
                error: function() {
                    this.showNotice('An error occurred during competitor analysis.', 'error');
                }.bind(this),
                complete: function() {
                    this.hideLoading($button);
                }.bind(this)
            });
        },

        displayCompetitorResults: function(data) {
            var $results = $('#seo-competitor-results');
            $results.empty();

            // Display competitor analysis results
            var $score = $('<div class="seo-ai-pro-competitor-score">');
            $score.append('<h3>Competitor Score: ' + (data.score || 'N/A') + '/100</h3>');
            $results.append($score);

            if (data.strengths && data.strengths.length > 0) {
                var $strengths = $('<div class="seo-ai-pro-competitor-strengths">');
                $strengths.append('<h4>Strengths</h4>');
                var $list = $('<ul>');
                data.strengths.forEach(function(strength) {
                    $list.append('<li>' + strength + '</li>');
                });
                $strengths.append($list);
                $results.append($strengths);
            }

            if (data.weaknesses && data.weaknesses.length > 0) {
                var $weaknesses = $('<div class="seo-ai-pro-competitor-weaknesses">');
                $weaknesses.append('<h4>Weaknesses</h4>');
                var $list = $('<ul>');
                data.weaknesses.forEach(function(weakness) {
                    $list.append('<li>' + weakness + '</li>');
                });
                $weaknesses.append($list);
                $results.append($weaknesses);
            }
            
            $results.show();
        },

        handleFormSubmit: function(e) {
            e.preventDefault();
            var $form = $(e.currentTarget);
            var $button = $form.find('button[type="submit"]');
            
            this.showLoading($button);
            
            $.ajax({
                url: $form.attr('action'),
                type: $form.attr('method'),
                data: $form.serialize(),
                success: function(response) {
                    if (response.success) {
                        this.showNotice(response.data.message || 'Operation completed successfully.', 'success');
                        if (response.data.redirect) {
                            window.location.href = response.data.redirect;
                        }
                    } else {
                        this.showNotice(response.data.message || 'Operation failed.', 'error');
                    }
                }.bind(this),
                error: function() {
                    this.showNotice('An error occurred. Please try again.', 'error');
                }.bind(this),
                complete: function() {
                    this.hideLoading($button);
                }.bind(this)
            });
        },

        showLoading: function($element) {
            $element.prop('disabled', true);
            var originalText = $element.text();
            $element.data('original-text', originalText);
            $element.text(seoAIProAdmin.strings.analyzing || 'Loading...');
        },

        hideLoading: function($element) {
            $element.prop('disabled', false);
            var originalText = $element.data('original-text');
            if (originalText) {
                $element.text(originalText);
            }
        },

        showAnalysisLoading: function($metabox) {
            $metabox.find('#seo-loading').show();
            $metabox.find('#seo-analyze-btn').hide();
        },

        hideAnalysisLoading: function($metabox) {
            $metabox.find('#seo-loading').hide();
            $metabox.find('#seo-analyze-btn').show();
        },

        showNotice: function(message, type) {
            type = type || 'info';
            
            var $notice = $('<div class="seo-ai-pro-notice ' + type + '">');
            $notice.text(message);
            
            // Insert at the top of the page
            $('.wrap h1').first().after($notice);
            
            // Auto-hide after 5 seconds
            setTimeout(function() {
                $notice.fadeOut(function() {
                    $notice.remove();
                });
            }, 5000);
        }
    };

    // Initialize when document is ready
    $(document).ready(function() {
        SEOAIProAdmin.init();
    });

})(jQuery);