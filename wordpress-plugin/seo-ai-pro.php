<?php
/**
 * Plugin Name: SEO AI Pro
 * Plugin URI: https://seo-ai-pro.com
 * Description: Advanced AI-powered SEO analysis and optimization plugin for WordPress
 * Version: 1.0.0
 * Author: SEO AI Pro Team
 * Author URI: https://seo-ai-pro.com
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: seo-ai-pro
 * Domain Path: /languages
 * Requires at least: 6.0
 * Requires PHP: 7.4
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('SEO_AI_PRO_VERSION', '1.0.0');
define('SEO_AI_PRO_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('SEO_AI_PRO_PLUGIN_URL', plugin_dir_url(__FILE__));
define('SEO_AI_PRO_API_BASE_URL', 'http://localhost:3000/api');

// Autoloader
spl_autoload_register(function ($class_name) {
    $prefix = 'SEO_AI_Pro\\';
    $base_dir = SEO_AI_PRO_PLUGIN_DIR . 'includes/';
    
    if (strpos($class_name, $prefix) === 0) {
        $relative_class = substr($class_name, strlen($prefix));
        $file = $base_dir . str_replace('\\', '/', $relative_class) . '.php';
        
        if (file_exists($file)) {
            require_once $file;
        }
    }
});

// Initialize the plugin
function seo_ai_pro_init() {
    // Load text domain
    load_plugin_textdomain('seo-ai-pro', false, dirname(plugin_basename(__FILE__)) . '/languages');
    
    // Initialize core components
    if (class_exists('SEO_AI_Pro\\Core\\Init')) {
        SEO_AI_Pro\Core\Init::get_instance();
    }
}
add_action('plugins_loaded', 'seo_ai_pro_init');

// Activation hook
register_activation_hook(__FILE__, 'seo_ai_pro_activate');
function seo_ai_pro_activate() {
    // Create database tables
    require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/activator.php';
    SEO_AI_Pro\Activator::activate();
    
    // Set default options
    $default_options = [
        'license_key' => '',
        'license_status' => 'inactive',
        'auto_analyze' => true,
        'show_metabox' => true,
        'enable_sitemap' => true,
        'enable_schema' => true,
        'enable_open_graph' => true,
        'enable_twitter_cards' => true,
        'analysis_depth' => 'standard',
        'notifications_enabled' => true
    ];
    
    foreach ($default_options as $option => $value) {
        if (get_option('seo_ai_pro_' . $option) === false) {
            add_option('seo_ai_pro_' . $option, $value);
        }
    }
}

// Deactivation hook
register_deactivation_hook(__FILE__, 'seo_ai_pro_deactivate');
function seo_ai_pro_deactivate() {
    // Cleanup tasks
    require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/deactivator.php';
    SEO_AI_Pro\Deactivator::deactivate();
}

// Uninstall hook
register_uninstall_hook(__FILE__, 'seo_ai_pro_uninstall');
function seo_ai_pro_uninstall() {
    // Remove plugin data
    require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/uninstaller.php';
    SEO_AI_Pro\Uninstaller::uninstall();
}

// Admin notices
add_action('admin_notices', 'seo_ai_pro_admin_notices');
function seo_ai_pro_admin_notices() {
    $license_status = get_option('seo_ai_pro_license_status', 'inactive');
    
    if ($license_status === 'inactive' || $license_status === 'expired') {
        ?>
        <div class="notice notice-warning is-dismissible">
            <p>
                <?php 
                printf(
                    __('SEO AI Pro: %s <a href="%s">Activate your license</a> to unlock all features.', 'seo-ai-pro'),
                    $license_status === 'expired' ? __('Your license has expired.', 'seo-ai-pro') : __('Please activate your license.', 'seo-ai-pro'),
                    admin_url('options-general.php?page=seo-ai-pro-settings')
                );
                ?>
            </p>
        </div>
        <?php
    }
}

// Add plugin action links
add_filter('plugin_action_links_' . plugin_basename(__FILE__), 'seo_ai_pro_action_links');
function seo_ai_pro_action_links($links) {
    $settings_link = '<a href="' . admin_url('options-general.php?page=seo-ai-pro-settings') . '">' . __('Settings', 'seo-ai-pro') . '</a>';
    array_unshift($links, $settings_link);
    
    if (get_option('seo_ai_pro_license_status') === 'inactive') {
        $upgrade_link = '<a href="https://seo-ai-pro.com/pricing" target="_blank" style="color: #46b450; font-weight: bold;">' . __('Upgrade to Pro', 'seo-ai-pro') . '</a>';
        array_unshift($links, $upgrade_link);
    }
    
    return $links;
}

// Add plugin meta links
add_filter('plugin_row_meta', 'seo_ai_pro_meta_links', 10, 2);
function seo_ai_pro_meta_links($links, $file) {
    if (plugin_basename(__FILE__) === $file) {
        $links[] = '<a href="https://seo-ai-pro.com/docs" target="_blank">' . __('Documentation', 'seo-ai-pro') . '</a>';
        $links[] = '<a href="https://seo-ai-pro.com/support" target="_blank">' . __('Support', 'seo-ai-pro') . '</a>';
    }
    return $links;
}

// Enqueue admin scripts and styles
add_action('admin_enqueue_scripts', 'seo_ai_pro_admin_enqueue_scripts');
function seo_ai_pro_admin_enqueue_scripts($hook) {
    // Only load on relevant admin pages
    $relevant_pages = [
        'post.php',
        'post-new.php',
        'edit.php',
        'options-general.php',
        'toplevel_page_seo-ai-pro-dashboard'
    ];
    
    if (in_array($hook, $relevant_pages) || strpos($hook, 'seo-ai-pro') !== false) {
        // Admin styles
        wp_enqueue_style(
            'seo-ai-pro-admin',
            SEO_AI_PRO_PLUGIN_URL . 'assets/css/admin.css',
            [],
            SEO_AI_PRO_VERSION
        );
        
        // Admin scripts
        wp_enqueue_script(
            'seo-ai-pro-admin',
            SEO_AI_PRO_PLUGIN_URL . 'assets/js/admin.js',
            ['jquery'],
            SEO_AI_PRO_VERSION,
            true
        );
        
        // Localize script
        wp_localize_script('seo-ai-pro-admin', 'seoAIPro', [
            'ajaxUrl' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('seo_ai_pro_nonce'),
            'pluginUrl' => SEO_AI_PRO_PLUGIN_URL,
            'apiBaseUrl' => SEO_AI_PRO_API_BASE_URL,
            'licenseStatus' => get_option('seo_ai_pro_license_status', 'inactive'),
            'strings' => [
                'analyzing' => __('Analyzing...', 'seo-ai-pro'),
                'analysisComplete' => __('Analysis complete!', 'seo-ai-pro'),
                'errorOccurred' => __('An error occurred. Please try again.', 'seo-ai-pro'),
                'licenseRequired' => __('Pro license required for this feature.', 'seo-ai-pro')
            ]
        ]);
    }
}

// Enqueue frontend scripts and styles
add_action('wp_enqueue_scripts', 'seo_ai_pro_enqueue_scripts');
function seo_ai_pro_enqueue_scripts() {
    if (get_option('seo_ai_pro_enable_frontend', false)) {
        // Frontend styles
        wp_enqueue_style(
            'seo-ai-pro-frontend',
            SEO_AI_PRO_PLUGIN_URL . 'assets/css/frontend.css',
            [],
            SEO_AI_PRO_VERSION
        );
        
        // Frontend scripts
        wp_enqueue_script(
            'seo-ai-pro-frontend',
            SEO_AI_PRO_PLUGIN_URL . 'assets/js/frontend.js',
            ['jquery'],
            SEO_AI_PRO_VERSION,
            true
        );
    }
}

// Add SEO meta boxes to post editor
add_action('add_meta_boxes', 'seo_ai_pro_add_meta_boxes');
function seo_ai_pro_add_meta_boxes() {
    if (!get_option('seo_ai_pro_show_metabox', true)) {
        return;
    }
    
    $post_types = get_post_types(['public' => true], 'names');
    
    foreach ($post_types as $post_type) {
        add_meta_box(
            'seo-ai-pro-analysis',
            __('SEO AI Pro Analysis', 'seo-ai-pro'),
            'seo_ai_pro_meta_box_callback',
            $post_type,
            'side',
            'high'
        );
    }
}

function seo_ai_pro_meta_box_callback($post) {
    ?>
    <div id="seo-ai-pro-metabox">
        <div class="seo-ai-pro-score-display">
            <div class="score-circle" id="seo-score-circle">
                <span id="seo-score-value">--</span>
            </div>
            <div class="score-label" id="seo-score-label"><?php _e('Not analyzed', 'seo-ai-pro'); ?></div>
        </div>
        
        <div class="seo-ai-pro-actions">
            <button type="button" class="button button-primary" id="seo-analyze-btn">
                <?php _e('Analyze SEO', 'seo-ai-pro'); ?>
            </button>
            <button type="button" class="button" id="seo-view-report-btn" style="display: none;">
                <?php _e('View Report', 'seo-ai-pro'); ?>
            </button>
        </div>
        
        <div class="seo-ai-pro-loading" id="seo-loading" style="display: none;">
            <div class="spinner"></div>
            <span><?php _e('Analyzing...', 'seo-ai-pro'); ?></span>
        </div>
        
        <div class="seo-ai-pro-issues" id="seo-issues" style="display: none;"></div>
        
        <input type="hidden" id="seo-post-id" value="<?php echo $post->ID; ?>">
        <input type="hidden" id="seo-nonce" value="<?php echo wp_create_nonce('seo_ai_pro_analysis'); ?>">
    </div>
    <?php
}

// AJAX handler for SEO analysis
add_action('wp_ajax_seo_ai_pro_analyze', 'seo_ai_pro_ajax_analyze');
function seo_ai_pro_ajax_analyze() {
    check_ajax_referer('seo_ai_pro_nonce', 'nonce');
    
    if (!current_user_can('edit_posts')) {
        wp_die(__('Permission denied.', 'seo-ai-pro'));
    }
    
    $post_id = intval($_POST['post_id']);
    
    if (!$post_id) {
        wp_die(__('Invalid post ID.', 'seo-ai-pro'));
    }
    
    $post = get_post($post_id);
    if (!$post) {
        wp_die(__('Post not found.', 'seo-ai-pro'));
    }
    
    // Get post content
    $content = $post->post_content;
    $title = $post->post_title;
    $excerpt = $post->post_excerpt;
    
    // Get focus keyword from post meta
    $focus_keyword = get_post_meta($post_id, '_seo_ai_pro_focus_keyword', true);
    
    // Prepare analysis data
    $analysis_data = [
        'content' => $content,
        'title' => $title,
        'excerpt' => $excerpt,
        'focus_keyword' => $focus_keyword,
        'url' => get_permalink($post_id),
        'post_type' => $post->post_type,
        'context' => [
            'user_type' => 'wordpress-plugin',
            'source' => 'wordpress',
            'post_id' => $post_id,
            'license_key' => get_option('seo_ai_pro_license_key', '')
        ]
    ];
    
    // Send to API
    $response = wp_remote_post(SEO_AI_PRO_API_BASE_URL . '/seo-analysis', [
        'headers' => [
            'Content-Type' => 'application/json',
            'x-user-type' => 'wordpress-plugin',
            'x-license-key' => get_option('seo_ai_pro_license_key', '')
        ],
        'body' => json_encode($analysis_data),
        'timeout' => 30
    ]);
    
    if (is_wp_error($response)) {
        wp_send_json_error([
            'message' => __('API request failed.', 'seo-ai-pro'),
            'error' => $response->get_error_message()
        ]);
    }
    
    $body = wp_remote_retrieve_body($response);
    $data = json_decode($body, true);
    
    if (!$data || !isset($data['seoScore'])) {
        wp_send_json_error([
            'message' => __('Invalid API response.', 'seo-ai-pro')
        ]);
    }
    
    // Save analysis results
    update_post_meta($post_id, '_seo_ai_pro_last_analysis', $data);
    update_post_meta($post_id, '_seo_ai_pro_last_score', $data['seoScore']);
    update_post_meta($post_id, '_seo_ai_pro_last_analysis_date', current_time('mysql'));
    
    wp_send_json_success($data);
}

// Register REST API endpoints
add_action('rest_api_init', 'seo_ai_pro_register_rest_routes');
function seo_ai_pro_register_rest_routes() {
    register_rest_route('seo-ai-pro/v1', '/analyze', [
        'methods' => 'POST',
        'callback' => 'seo_ai_pro_rest_analyze',
        'permission_callback' => function() {
            return current_user_can('edit_posts');
        }
    ]);
    
    register_rest_route('seo-ai-pro/v1', '/license/validate', [
        'methods' => 'POST',
        'callback' => 'seo_ai_pro_rest_validate_license',
        'permission_callback' => function() {
            return current_user_can('manage_options');
        }
    ]);
}

function seo_ai_pro_rest_analyze($request) {
    $params = $request->get_params();
    $post_id = intval($params['post_id']);
    
    if (!$post_id) {
        return new WP_Error('invalid_post', 'Invalid post ID', ['status' => 400]);
    }
    
    // Similar analysis logic as AJAX handler
    // ... (implementation similar to seo_ai_pro_ajax_analyze)
    
    return new WP_REST_Response(['success' => true, 'data' => []], 200);
}

function seo_ai_pro_rest_validate_license($request) {
    $params = $request->get_params();
    $license_key = sanitize_text_field($params['license_key']);
    
    if (!$license_key) {
        return new WP_Error('invalid_license', 'License key is required', ['status' => 400]);
    }
    
    // Validate license with main API
    $response = wp_remote_post(SEO_AI_PRO_API_BASE_URL . '/auth/validate-license', [
        'headers' => [
            'Content-Type' => 'application/json'
        ],
        'body' => json_encode([
            'licenseKey' => $license_key,
            'platform' => 'wordpress-plugin'
        ]),
        'timeout' => 15
    ]);
    
    if (is_wp_error($response)) {
        return new WP_Error('api_error', 'License validation failed', ['status' => 500]);
    }
    
    $body = wp_remote_retrieve_body($response);
    $data = json_decode($body, true);
    
    if ($data && $data['isValid']) {
        update_option('seo_ai_pro_license_key', $license_key);
        update_option('seo_ai_pro_license_status', $data['status']);
        update_option('seo_ai_pro_license_tier', $data['tier']);
        update_option('seo_ai_pro_license_features', $data['features']);
        
        return new WP_REST_Response(['success' => true, 'data' => $data], 200);
    }
    
    return new WP_Error('invalid_license', 'Invalid license key', ['status' => 400]);
}