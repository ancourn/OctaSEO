<?php
namespace SEO_AI_Pro\Core;

class Init {
    private static $instance = null;
    private $loader;
    private $admin;
    private $frontend;
    private $api;
    private $license;

    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    private function __construct() {
        $this->load_dependencies();
        $this->define_admin_hooks();
        $this->define_frontend_hooks();
        $this->define_api_hooks();
        $this->define_license_hooks();
        $this->run();
    }

    private function load_dependencies() {
        require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/class-loader.php';
        require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/class-admin.php';
        require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/class-frontend.php';
        require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/class-api.php';
        require_once SEO_AI_PRO_PLUGIN_DIR . 'includes/class-license.php';
        
        $this->loader = new Loader();
        $this->admin = new Admin();
        $this->frontend = new Frontend();
        $this->api = new API();
        $this->license = new License();
    }

    private function define_admin_hooks() {
        // Admin menu
        $this->loader->add_action('admin_menu', $this->admin, 'add_admin_menu');
        $this->loader->add_action('admin_init', $this->admin, 'register_settings');
        
        // Admin scripts and styles
        $this->loader->add_action('admin_enqueue_scripts', $this->admin, 'enqueue_styles');
        $this->loader->add_action('admin_enqueue_scripts', $this->admin, 'enqueue_scripts');
        
        // Post meta boxes
        $this->loader->add_action('add_meta_boxes', $this->admin, 'add_seo_meta_boxes');
        $this->loader->add_action('save_post', $this->admin, 'save_seo_meta');
        
        // Admin columns
        $this->loader->add_filter('manage_posts_columns', $this->admin, 'add_seo_columns');
        $this->loader->add_action('manage_posts_custom_column', $this->admin, 'render_seo_columns', 10, 2);
        
        // Dashboard widget
        $this->loader->add_action('wp_dashboard_setup', $this->admin, 'add_dashboard_widget');
    }

    private function define_frontend_hooks() {
        // Frontend scripts and styles
        $this->loader->add_action('wp_enqueue_scripts', $this->frontend, 'enqueue_styles');
        $this->loader->add_action('wp_enqueue_scripts', $this->frontend, 'enqueue_scripts');
        
        // SEO meta tags
        $this->loader->add_action('wp_head', $this->frontend, 'output_seo_meta', 1);
        
        // Open Graph tags
        $this->loader->add_action('wp_head', $this->frontend, 'output_open_graph', 5);
        
        // Twitter Cards
        $this->loader->add_action('wp_head', $this->frontend, 'output_twitter_cards', 6);
        
        // Schema markup
        $this->loader->add_action('wp_head', $this->frontend, 'output_schema_markup', 10);
        
        // XML sitemap
        $this->loader->add_action('init', $this->frontend, 'add_sitemap_rewrite_rule');
        $this->loader->add_action('template_redirect', $this->frontend, 'handle_sitemap_request');
        
        // Robots.txt
        $this->loader->add_filter('robots_txt', $this->frontend, 'custom_robots_txt', 10, 2);
        
        // Canonical URL
        $this->loader->add_action('wp_head', $this->frontend, 'output_canonical_url', 12);
    }

    private function define_api_hooks() {
        // REST API endpoints
        $this->loader->add_action('rest_api_init', $this->api, 'register_routes');
        
        // AJAX handlers
        $this->loader->add_action('wp_ajax_seo_ai_pro_analyze', $this->api, 'handle_analysis_request');
        $this->loader->add_action('wp_ajax_seo_ai_pro_keyword_research', $this->api, 'handle_keyword_research');
        $this->loader->add_action('wp_ajax_seo_ai_pro_competitor_analysis', $this->api, 'handle_competitor_analysis');
        $this->loader->add_action('wp_ajax_seo_ai_pro_save_settings', $this->api, 'handle_save_settings');
    }

    private function define_license_hooks() {
        // License validation
        $this->loader->add_action('admin_init', $this->license, 'validate_license');
        $this->loader->add_action('wp_ajax_seo_ai_pro_validate_license', $this->license, 'ajax_validate_license');
        
        // License status check
        $this->loader->add_action('admin_init', $this->license, 'check_license_status');
        $this->loader->add_action('wp_ajax_seo_ai_pro_check_license', $this->license, 'ajax_check_license');
        
        // License deactivation
        $this->loader->add_action('wp_ajax_seo_ai_pro_deactivate_license', $this->license, 'ajax_deactivate_license');
        
        // Daily license validation
        $this->loader->add_action('seo_ai_pro_daily_license_check', $this->license, 'daily_license_check');
        
        // Schedule daily license check
        if (!wp_next_scheduled('seo_ai_pro_daily_license_check')) {
            wp_schedule_event(time(), 'daily', 'seo_ai_pro_daily_license_check');
        }
    }

    private function run() {
        $this->loader->run();
    }
}