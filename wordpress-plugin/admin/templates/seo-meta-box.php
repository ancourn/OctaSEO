<?php
/**
 * SEO Meta Box Template
 *
 * @package SEO_AI_Pro
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}
?>

<div class="seo-ai-pro-meta-field">
    <label for="seo_ai_pro_focus_keyword"><?php _e('Focus Keyword', 'seo-ai-pro'); ?></label>
    <input type="text" id="seo_ai_pro_focus_keyword" name="seo_ai_pro_focus_keyword" 
           value="<?php echo esc_attr($focus_keyword); ?>" 
           placeholder="<?php _e('Enter your main keyword', 'seo-ai-pro'); ?>">
    <p class="description"><?php _e('The main keyword or phrase this content targets.', 'seo-ai-pro'); ?></p>
</div>

<div class="seo-ai-pro-meta-field">
    <label for="seo_ai_pro_seo_title"><?php _e('SEO Title', 'seo-ai-pro'); ?></label>
    <input type="text" id="seo_ai_pro_seo_title" name="seo_ai_pro_seo_title" 
           value="<?php echo esc_attr($seo_title); ?>" 
           placeholder="<?php echo esc_attr(get_the_title()); ?>"
           maxlength="60">
    <p class="description">
        <?php _e('Custom title for search engines. Leave empty to use post title.', 'seo-ai-pro'); ?>
        <span class="seo-ai-pro-title-count"><?php echo strlen($seo_title); ?>/60</span>
    </p>
</div>

<div class="seo-ai-pro-meta-field">
    <label for="seo_ai_pro_meta_description"><?php _e('Meta Description', 'seo-ai-pro'); ?></label>
    <textarea id="seo_ai_pro_meta_description" name="seo_ai_pro_meta_description" 
              rows="3" maxlength="160"
              placeholder="<?php _e('Write a compelling description for search results...', 'seo-ai-pro'); ?>"><?php echo esc_textarea($meta_description); ?></textarea>
    <p class="description">
        <?php _e('Description that appears in search results. Keep it under 160 characters.', 'seo-ai-pro'); ?>
        <span class="seo-ai-pro-description-count"><?php echo strlen($meta_description); ?>/160</span>
    </p>
</div>

<div class="seo-ai-pro-meta-field">
    <label for="seo_ai_pro_canonical_url"><?php _e('Canonical URL', 'seo-ai-pro'); ?></label>
    <input type="url" id="seo_ai_pro_canonical_url" name="seo_ai_pro_canonical_url" 
           value="<?php echo esc_url($canonical_url); ?>" 
           placeholder="<?php echo esc_url(get_permalink()); ?>">
    <p class="description"><?php _e('The canonical URL for this post. Leave empty to use post permalink.', 'seo-ai-pro'); ?></p>
</div>

<div class="seo-ai-pro-checkbox-field">
    <input type="checkbox" id="seo_ai_pro_noindex" name="seo_ai_pro_noindex" 
           value="1" <?php checked($noindex); ?>>
    <label for="seo_ai_pro_noindex"><?php _e('Noindex this post', 'seo-ai-pro'); ?></label>
    <p class="description"><?php _e('Prevent search engines from indexing this post.', 'seo-ai-pro'); ?></p>
</div>

<?php if (get_option('seo_ai_pro_license_status') === 'active'): ?>
    <div class="seo-ai-pro-meta-field">
        <button type="button" class="button button-secondary" id="seo-ai-pro-analyze-meta">
            <?php _e('Analyze SEO', 'seo-ai-pro'); ?>
        </button>
        <div id="seo-ai-pro-analysis-result" style="margin-top: 10px;"></div>
    </div>
<?php endif; ?>

<script type="text/javascript">
jQuery(document).ready(function($) {
    // Character counters
    $('#seo_ai_pro_seo_title').on('input', function() {
        var length = $(this).val().length;
        $('.seo-ai-pro-title-count').text(length + '/60');
        
        if (length > 60) {
            $('.seo-ai-pro-title-count').css('color', 'red');
        } else {
            $('.seo-ai-pro-title-count').css('color', '');
        }
    });

    $('#seo_ai_pro_meta_description').on('input', function() {
        var length = $(this).val().length;
        $('.seo-ai-pro-description-count').text(length + '/160');
        
        if (length > 160) {
            $('.seo-ai-pro-description-count').css('color', 'red');
        } else {
            $('.seo-ai-pro-description-count').css('color', '');
        }
    });

    // SEO Analysis
    $('#seo-ai-pro-analyze-meta').on('click', function() {
        var $button = $(this);
        var $result = $('#seo-ai-pro-analysis-result');
        
        $button.prop('disabled', true);
        $result.html('<div class="spinner"></div> <?php _e('Analyzing...', 'seo-ai-pro'); ?>');
        
        $.ajax({
            url: ajaxurl,
            type: 'POST',
            data: {
                action: 'seo_ai_pro_analyze',
                nonce: '<?php echo wp_create_nonce('seo_ai_pro_analysis'); ?>',
                post_id: $('#seo_ai_pro_post_id').val()
            },
            success: function(response) {
                if (response.success) {
                    var score = response.data.seoScore || 0;
                    var scoreClass = score >= 80 ? 'excellent' : (score >= 60 ? 'good' : (score >= 40 ? 'fair' : 'poor'));
                    
                    $result.html(
                        '<div class="seo-ai-pro-score-display">' +
                        '<div class="seo-ai-pro-score-circle ' + scoreClass + '">' + score + '</div>' +
                        '<div class="seo-ai-pro-score-label"><?php _e('SEO Score', 'seo-ai-pro'); ?></div>' +
                        '</div>'
                    );
                } else {
                    $result.html('<div class="error"><?php _e('Analysis failed. Please try again.', 'seo-ai-pro'); ?></div>');
                }
            },
            error: function() {
                $result.html('<div class="error"><?php _e('Analysis failed. Please try again.', 'seo-ai-pro'); ?></div>');
            },
            complete: function() {
                $button.prop('disabled', false);
            }
        });
    });
});
</script>

<style type="text/css">
.seo-ai-pro-title-count,
.seo-ai-pro-description-count {
    float: right;
    font-size: 12px;
    color: #666;
}

.seo-ai-pro-score-display {
    text-align: center;
    margin: 10px 0;
}

.seo-ai-pro-score-circle {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    margin: 0 auto 5px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: bold;
    color: white;
}

.seo-ai-pro-score-circle.excellent {
    background: linear-gradient(135deg, #10b981, #059669);
}

.seo-ai-pro-score-circle.good {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
}

.seo-ai-pro-score-circle.fair {
    background: linear-gradient(135deg, #f59e0b, #d97706);
}

.seo-ai-pro-score-circle.poor {
    background: linear-gradient(135deg, #ef4444, #dc2626);
}

.seo-ai-pro-score-label {
    font-size: 12px;
    color: #666;
    font-weight: 500;
}

.spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid #f3f4f6;
    border-top: 3px solid #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-right: 10px;
    vertical-align: middle;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
</style>

<input type="hidden" id="seo_ai_pro_post_id" value="<?php echo get_the_ID(); ?>">