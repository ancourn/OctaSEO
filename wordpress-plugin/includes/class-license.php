<?php
namespace SEO_AI_Pro;

class License {
    private $plugin_name;
    private $version;

    public function __construct() {
        $this->plugin_name = 'seo-ai-pro';
        $this->version = SEO_AI_PRO_VERSION;
    }

    public function validate_license() {
        $license_key = get_option('seo_ai_pro_license_key', '');
        
        if (empty($license_key)) {
            return;
        }

        // Check if we need to validate (last validation was more than 24 hours ago)
        $last_validation = get_option('seo_ai_pro_last_license_validation', 0);
        if (time() - $last_validation < 24 * 60 * 60) {
            return;
        }

        $this->perform_license_validation($license_key);
    }

    public function perform_license_validation($license_key) {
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
            // Log error but don't disable license
            error_log('SEO AI Pro License validation error: ' . $response->get_error_message());
            return;
        }

        $body = wp_remote_retrieve_body($response);
        $data = json_decode($body, true);

        if ($data && isset($data['isValid']) && $data['isValid']) {
            // License is valid
            update_option('seo_ai_pro_license_status', $data['status']);
            update_option('seo_ai_pro_license_tier', $data['tier']);
            update_option('seo_ai_pro_license_features', $data['features']);
            update_option('seo_ai_pro_license_expires', $data['expiresAt']);
        } else {
            // License is invalid
            update_option('seo_ai_pro_license_status', 'inactive');
        }

        // Update last validation time
        update_option('seo_ai_pro_last_license_validation', time());
    }

    public function check_license_status() {
        $status = get_option('seo_ai_pro_license_status', 'inactive');
        $expires = get_option('seo_ai_pro_license_expires');

        // Check if license is expired
        if ($expires && strtotime($expires) < time()) {
            update_option('seo_ai_pro_license_status', 'expired');
        }

        // Show admin notice if license is not active
        if ($status !== 'active' && current_user_can('manage_options')) {
            add_action('admin_notices', [$this, 'show_license_notice']);
        }
    }

    public function show_license_notice() {
        $status = get_option('seo_ai_pro_license_status', 'inactive');
        $message = '';
        $type = 'warning';

        switch ($status) {
            case 'expired':
                $message = __('Your SEO AI Pro license has expired. Please renew your license to continue using premium features.', 'seo-ai-pro');
                $type = 'error';
                break;
            case 'inactive':
                $message = __('Please activate your SEO AI Pro license to unlock all premium features.', 'seo-ai-pro');
                break;
            case 'revoked':
                $message = __('Your SEO AI Pro license has been revoked. Please contact support for assistance.', 'seo-ai-pro');
                $type = 'error';
                break;
        }

        if ($message) {
            ?>
            <div class="notice notice-<?php echo $type; ?> is-dismissible">
                <p>
                    <strong><?php _e('SEO AI Pro:', 'seo-ai-pro'); ?></strong>
                    <?php echo esc_html($message); ?>
                    <a href="<?php echo admin_url('options-general.php?page=seo-ai-pro-settings'); ?>" class="button button-secondary" style="margin-left: 10px;">
                        <?php _e('Manage License', 'seo-ai-pro'); ?>
                    </a>
                </p>
            </div>
            <?php
        }
    }

    public function daily_license_check() {
        $license_key = get_option('seo_ai_pro_license_key', '');
        
        if (!empty($license_key)) {
            $this->perform_license_validation($license_key);
        }
    }

    public function ajax_validate_license() {
        check_ajax_referer('seo_ai_pro_admin_nonce', 'nonce');
        
        if (!current_user_can('manage_options')) {
            wp_send_json_error(['message' => __('Permission denied.', 'seo-ai-pro')]);
        }

        $license_key = sanitize_text_field($_POST['license_key']);
        
        if (empty($license_key)) {
            wp_send_json_error(['message' => __('License key is required.', 'seo-ai-pro')]);
        }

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
            wp_send_json_error([
                'message' => __('License validation failed. Please try again.', 'seo-ai-pro'),
                'error' => $response->get_error_message()
            ]);
        }

        $body = wp_remote_retrieve_body($response);
        $data = json_decode($body, true);

        if ($data && isset($data['isValid']) && $data['isValid']) {
            // Save license data
            update_option('seo_ai_pro_license_key', $license_key);
            update_option('seo_ai_pro_license_status', $data['status']);
            update_option('seo_ai_pro_license_tier', $data['tier']);
            update_option('seo_ai_pro_license_features', $data['features']);
            update_option('seo_ai_pro_license_expires', $data['expiresAt']);
            update_option('seo_ai_pro_last_license_validation', time());

            wp_send_json_success([
                'message' => __('License activated successfully!', 'seo-ai-pro'),
                'data' => $data
            ]);
        } else {
            wp_send_json_error([
                'message' => __('Invalid license key. Please check your license key and try again.', 'seo-ai-pro'),
                'data' => $data
            ]);
        }
    }

    public function ajax_check_license() {
        check_ajax_referer('seo_ai_pro_admin_nonce', 'nonce');
        
        if (!current_user_can('manage_options')) {
            wp_send_json_error(['message' => __('Permission denied.', 'seo-ai-pro')]);
        }

        $status = get_option('seo_ai_pro_license_status', 'inactive');
        $tier = get_option('seo_ai_pro_license_tier', 'free');
        $expires = get_option('seo_ai_pro_license_expires');
        $features = get_option('seo_ai_pro_license_features', []);

        wp_send_json_success([
            'status' => $status,
            'tier' => $tier,
            'expires' => $expires,
            'features' => $features
        ]);
    }

    public function ajax_deactivate_license() {
        check_ajax_referer('seo_ai_pro_admin_nonce', 'nonce');
        
        if (!current_user_can('manage_options')) {
            wp_send_json_error(['message' => __('Permission denied.', 'seo-ai-pro')]);
        }

        // Clear license data
        delete_option('seo_ai_pro_license_key');
        delete_option('seo_ai_pro_license_status');
        delete_option('seo_ai_pro_license_tier');
        delete_option('seo_ai_pro_license_features');
        delete_option('seo_ai_pro_license_expires');
        delete_option('seo_ai_pro_last_license_validation');

        wp_send_json_success(['message' => __('License deactivated successfully.', 'seo-ai-pro')]);
    }

    public function is_license_active() {
        return get_option('seo_ai_pro_license_status') === 'active';
    }

    public function is_license_valid() {
        $status = get_option('seo_ai_pro_license_status', 'inactive');
        $expires = get_option('seo_ai_pro_license_expires');

        if ($status !== 'active') {
            return false;
        }

        if ($expires && strtotime($expires) < time()) {
            return false;
        }

        return true;
    }

    public function get_license_tier() {
        return get_option('seo_ai_pro_license_tier', 'free');
    }

    public function has_feature($feature) {
        $features = get_option('seo_ai_pro_license_features', []);
        return in_array($feature, $features);
    }

    public function get_license_info() {
        return [
            'status' => get_option('seo_ai_pro_license_status', 'inactive'),
            'tier' => get_option('seo_ai_pro_license_tier', 'free'),
            'expires' => get_option('seo_ai_pro_license_expires'),
            'features' => get_option('seo_ai_pro_license_features', []),
            'key' => get_option('seo_ai_pro_license_key', '')
        ];
    }
}