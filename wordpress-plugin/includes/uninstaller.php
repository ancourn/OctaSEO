<?php
namespace SEO_AI_Pro;

class Uninstaller {
    public static function uninstall() {
        // Check if user has proper permissions
        if (!defined('WP_UNINSTALL_PLUGIN') || !current_user_can('activate_plugins')) {
            return;
        }

        // Get option to keep data
        $keep_data = get_option('seo_ai_pro_keep_data_on_uninstall', false);
        
        if (!$keep_data) {
            // Remove database tables
            self::remove_tables();
            
            // Remove options
            self::remove_options();
            
            // Remove uploaded files
            self::remove_files();
        }
        
        // Clear scheduled cron jobs
        self::clear_cron_jobs();
        
        // Flush rewrite rules
        flush_rewrite_rules();
    }

    private static function remove_tables() {
        global $wpdb;
        
        $tables = [
            $wpdb->prefix . 'seo_ai_pro_analysis_history',
            $wpdb->prefix . 'seo_ai_pro_keyword_research',
            $wpdb->prefix . 'seo_ai_pro_competitor_analysis'
        ];
        
        foreach ($tables as $table) {
            $wpdb->query("DROP TABLE IF EXISTS $table");
        }
    }

    private static function remove_options() {
        // Remove all plugin options
        $options = [
            'seo_ai_pro_license_key',
            'seo_ai_pro_license_status',
            'seo_ai_pro_license_tier',
            'seo_ai_pro_license_features',
            'seo_ai_pro_license_expires',
            'seo_ai_pro_last_license_validation',
            'seo_ai_pro_auto_analyze',
            'seo_ai_pro_show_metabox',
            'seo_ai_pro_analysis_depth',
            'seo_ai_pro_enable_sitemap',
            'seo_ai_pro_enable_schema',
            'seo_ai_pro_enable_open_graph',
            'seo_ai_pro_enable_twitter_cards',
            'seo_ai_pro_enable_frontend',
            'seo_ai_pro_notifications_enabled',
            'seo_ai_pro_email_notifications',
            'seo_ai_pro_api_base_url',
            'seo_ai_pro_api_timeout',
            'seo_ai_pro_twitter_handle',
            'seo_ai_pro_version',
            'seo_ai_pro_install_date',
            'seo_ai_pro_upgrade_notice_dismissed',
            'seo_ai_pro_keep_data_on_uninstall'
        ];
        
        foreach ($options as $option) {
            delete_option($option);
        }
        
        // Remove post meta data
        self::remove_post_meta();
    }

    private static function remove_post_meta() {
        global $wpdb;
        
        $meta_keys = [
            '_seo_ai_pro_focus_keyword',
            '_seo_ai_pro_meta_description',
            '_seo_ai_pro_seo_title',
            '_seo_ai_pro_canonical_url',
            '_seo_ai_pro_noindex',
            '_seo_ai_pro_last_analysis',
            '_seo_ai_pro_last_score',
            '_seo_ai_pro_last_analysis_date'
        ];
        
        foreach ($meta_keys as $meta_key) {
            $wpdb->delete(
                $wpdb->postmeta,
                ['meta_key' => $meta_key],
                ['%s']
            );
        }
    }

    private static function remove_files() {
        $upload_dir = wp_upload_dir();
        $plugin_upload_dir = $upload_dir['basedir'] . '/seo-ai-pro';
        
        if (file_exists($plugin_upload_dir)) {
            // Remove all files in the directory
            self::remove_directory_contents($plugin_upload_dir);
            
            // Remove the directory itself
            @rmdir($plugin_upload_dir);
        }
    }

    private static function remove_directory_contents($dir) {
        if (!is_dir($dir)) {
            return;
        }
        
        $files = scandir($dir);
        foreach ($files as $file) {
            if ($file !== '.' && $file !== '..') {
                $path = $dir . '/' . $file;
                
                if (is_dir($path)) {
                    self::remove_directory_contents($path);
                    @rmdir($path);
                } else {
                    @unlink($path);
                }
            }
        }
    }

    private static function clear_cron_jobs() {
        // Clear all scheduled cron jobs
        wp_clear_scheduled_hook('seo_ai_pro_daily_license_check');
        wp_clear_scheduled_hook('seo_ai_pro_weekly_cleanup');
        wp_clear_scheduled_hook('seo_ai_pro_monthly_report');
    }
}