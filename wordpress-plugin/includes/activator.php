<?php
namespace SEO_AI_Pro;

class Activator {
    public static function activate() {
        // Create database tables
        self::create_tables();
        
        // Set default options
        self::set_default_options();
        
        // Create necessary directories
        self::create_directories();
        
        // Flush rewrite rules
        flush_rewrite_rules();
        
        // Schedule cron jobs
        self::schedule_cron_jobs();
    }

    private static function create_tables() {
        global $wpdb;
        
        $charset_collate = $wpdb->get_charset_collate();
        
        // Analysis history table
        $table_name = $wpdb->prefix . 'seo_ai_pro_analysis_history';
        
        $sql = "CREATE TABLE $table_name (
            id bigint(20) NOT NULL AUTO_INCREMENT,
            post_id bigint(20) NOT NULL,
            user_id bigint(20) NOT NULL,
            analysis_data longtext NOT NULL,
            seo_score int(11) NOT NULL,
            analysis_type varchar(50) NOT NULL,
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY  (id),
            KEY post_id (post_id),
            KEY user_id (user_id),
            KEY created_at (created_at)
        ) $charset_collate;";
        
        require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
        dbDelta($sql);
        
        // Keyword research table
        $table_name = $wpdb->prefix . 'seo_ai_pro_keyword_research';
        
        $sql = "CREATE TABLE $table_name (
            id bigint(20) NOT NULL AUTO_INCREMENT,
            keyword varchar(255) NOT NULL,
            user_id bigint(20) NOT NULL,
            research_data longtext NOT NULL,
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY  (id),
            KEY keyword (keyword),
            KEY user_id (user_id),
            KEY created_at (created_at)
        ) $charset_collate;";
        
        dbDelta($sql);
        
        // Competitor analysis table
        $table_name = $wpdb->prefix . 'seo_ai_pro_competitor_analysis';
        
        $sql = "CREATE TABLE $table_name (
            id bigint(20) NOT NULL AUTO_INCREMENT,
            url varchar(500) NOT NULL,
            user_id bigint(20) NOT NULL,
            analysis_data longtext NOT NULL,
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY  (id),
            KEY url (url),
            KEY user_id (user_id),
            KEY created_at (created_at)
        ) $charset_collate;";
        
        dbDelta($sql);
    }

    private static function set_default_options() {
        $default_options = [
            // License options
            'seo_ai_pro_license_key' => '',
            'seo_ai_pro_license_status' => 'inactive',
            'seo_ai_pro_license_tier' => 'free',
            'seo_ai_pro_license_features' => '',
            'seo_ai_pro_license_expires' => '',
            'seo_ai_pro_last_license_validation' => 0,
            
            // General settings
            'seo_ai_pro_auto_analyze' => true,
            'seo_ai_pro_show_metabox' => true,
            'seo_ai_pro_analysis_depth' => 'standard',
            
            // Feature settings
            'seo_ai_pro_enable_sitemap' => true,
            'seo_ai_pro_enable_schema' => true,
            'seo_ai_pro_enable_open_graph' => true,
            'seo_ai_pro_enable_twitter_cards' => true,
            'seo_ai_pro_enable_frontend' => false,
            
            // Notification settings
            'seo_ai_pro_notifications_enabled' => true,
            'seo_ai_pro_email_notifications' => true,
            
            // API settings
            'seo_ai_pro_api_base_url' => 'https://api.seo-ai-pro.com',
            'seo_ai_pro_api_timeout' => 30,
            
            // Twitter settings
            'seo_ai_pro_twitter_handle' => '',
            
            // Version tracking
            'seo_ai_pro_version' => SEO_AI_PRO_VERSION,
            'seo_ai_pro_install_date' => current_time('mysql'),
            'seo_ai_pro_upgrade_notice_dismissed' => false
        ];

        foreach ($default_options as $option => $value) {
            if (get_option($option) === false) {
                add_option($option, $value);
            }
        }
    }

    private static function create_directories() {
        $upload_dir = wp_upload_dir();
        $plugin_upload_dir = $upload_dir['basedir'] . '/seo-ai-pro';
        
        if (!file_exists($plugin_upload_dir)) {
            wp_mkdir_p($plugin_upload_dir);
        }
        
        // Create .htaccess to protect the directory
        $htaccess_file = $plugin_upload_dir . '/.htaccess';
        if (!file_exists($htaccess_file)) {
            $htaccess_content = "Order deny,allow\nDeny from all";
            file_put_contents($htaccess_file, $htaccess_content);
        }
        
        // Create index.php to prevent directory listing
        $index_file = $plugin_upload_dir . '/index.php';
        if (!file_exists($index_file)) {
            file_put_contents($index_file, '<?php // Silence is golden ?>');
        }
    }

    private static function schedule_cron_jobs() {
        // Schedule daily license check
        if (!wp_next_scheduled('seo_ai_pro_daily_license_check')) {
            wp_schedule_event(time(), 'daily', 'seo_ai_pro_daily_license_check');
        }
        
        // Schedule weekly cleanup
        if (!wp_next_scheduled('seo_ai_pro_weekly_cleanup')) {
            wp_schedule_event(time(), 'weekly', 'seo_ai_pro_weekly_cleanup');
        }
        
        // Schedule monthly report
        if (!wp_next_scheduled('seo_ai_pro_monthly_report')) {
            wp_schedule_event(time(), 'monthly', 'seo_ai_pro_monthly_report');
        }
    }
}