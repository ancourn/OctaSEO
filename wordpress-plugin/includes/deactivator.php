<?php
namespace SEO_AI_Pro;

class Deactivator {
    public static function deactivate() {
        // Clear scheduled cron jobs
        self::clear_cron_jobs();
        
        // Flush rewrite rules
        flush_rewrite_rules();
        
        // Clear transients
        self::clear_transients();
        
        // Deactivate license
        self::deactivate_license();
    }

    private static function clear_cron_jobs() {
        // Clear all scheduled cron jobs
        wp_clear_scheduled_hook('seo_ai_pro_daily_license_check');
        wp_clear_scheduled_hook('seo_ai_pro_weekly_cleanup');
        wp_clear_scheduled_hook('seo_ai_pro_monthly_report');
    }

    private static function clear_transients() {
        // Clear plugin transients
        delete_transient('seo_ai_pro_license_info');
        delete_transient('seo_ai_pro_api_status');
        delete_transient('seo_ai_pro_analysis_cache');
        delete_transient('seo_ai_pro_keyword_cache');
        delete_transient('seo_ai_pro_competitor_cache');
    }

    private static function deactivate_license() {
        // Note: We don't actually deactivate the license on the server
        // We just clear the local validation cache
        delete_option('seo_ai_pro_last_license_validation');
    }
}