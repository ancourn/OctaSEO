<?php
namespace SEO_AI_Pro;

class API {
    private $plugin_name;
    private $version;

    public function __construct() {
        $this->plugin_name = 'seo-ai-pro';
        $this->version = SEO_AI_PRO_VERSION;
    }

    public function register_routes() {
        // Analysis endpoint
        register_rest_route('seo-ai-pro/v1', '/analyze', [
            'methods' => 'POST',
            'callback' => [$this, 'handle_analysis_request'],
            'permission_callback' => [$this, 'check_permissions'],
            'args' => [
                'post_id' => [
                    'required' => true,
                    'validate_callback' => function($param) {
                        return is_numeric($param) && $param > 0;
                    }
                ],
                'content' => [
                    'required' => false,
                    'sanitize_callback' => 'sanitize_textarea_field'
                ],
                'keyword' => [
                    'required' => false,
                    'sanitize_callback' => 'sanitize_text_field'
                ]
            ]
        ]);

        // Keyword research endpoint
        register_rest_route('seo-ai-pro/v1', '/keyword-research', [
            'methods' => 'POST',
            'callback' => [$this, 'handle_keyword_research'],
            'permission_callback' => [$this, 'check_permissions'],
            'args' => [
                'keyword' => [
                    'required' => true,
                    'sanitize_callback' => 'sanitize_text_field'
                ],
                'location' => [
                    'required' => false,
                    'default' => 'us',
                    'sanitize_callback' => 'sanitize_text_field'
                ]
            ]
        ]);

        // Competitor analysis endpoint
        register_rest_route('seo-ai-pro/v1', '/competitor-analysis', [
            'methods' => 'POST',
            'callback' => [$this, 'handle_competitor_analysis'],
            'permission_callback' => [$this, 'check_permissions'],
            'args' => [
                'url' => [
                    'required' => true,
                    'sanitize_callback' => 'esc_url_raw'
                ],
                'keyword' => [
                    'required' => false,
                    'sanitize_callback' => 'sanitize_text_field'
                ]
            ]
        ]);

        // Settings endpoint
        register_rest_route('seo-ai-pro/v1', '/settings', [
            'methods' => ['GET', 'POST'],
            'callback' => [$this, 'handle_settings'],
            'permission_callback' => [$this, 'check_admin_permissions']
        ]);

        // License validation endpoint
        register_rest_route('seo-ai-pro/v1', '/license/validate', [
            'methods' => 'POST',
            'callback' => [$this, 'handle_license_validation'],
            'permission_callback' => [$this, 'check_admin_permissions'],
            'args' => [
                'license_key' => [
                    'required' => true,
                    'sanitize_callback' => 'sanitize_text_field'
                ]
            ]
        ]);
    }

    public function check_permissions() {
        return current_user_can('edit_posts');
    }

    public function check_admin_permissions() {
        return current_user_can('manage_options');
    }

    public function handle_analysis_request($request) {
        $post_id = $request->get_param('post_id');
        $content = $request->get_param('content');
        $keyword = $request->get_param('keyword');

        // Get post data if content not provided
        if (!$content) {
            $post = get_post($post_id);
            if (!$post) {
                return new \WP_Error('invalid_post', 'Post not found', ['status' => 404]);
            }
            $content = $post->post_content;
        }

        // Prepare analysis data
        $analysis_data = [
            'content' => $content,
            'title' => get_the_title($post_id),
            'url' => get_permalink($post_id),
            'keyword' => $keyword,
            'context' => [
                'user_type' => 'wordpress-plugin',
                'source' => 'wordpress',
                'post_id' => $post_id,
                'license_key' => get_option('seo_ai_pro_license_key', '')
            ]
        ];

        // Send to main API
        $response = $this->send_to_main_api('seo-analysis', $analysis_data);

        if (is_wp_error($response)) {
            return $response;
        }

        // Save analysis results
        update_post_meta($post_id, '_seo_ai_pro_last_analysis', $response);
        update_post_meta($post_id, '_seo_ai_pro_last_score', $response['seoScore'] ?? 0);
        update_post_meta($post_id, '_seo_ai_pro_last_analysis_date', current_time('mysql'));

        return new \WP_REST_Response($response, 200);
    }

    public function handle_keyword_research($request) {
        $keyword = $request->get_param('keyword');
        $location = $request->get_param('location');

        // Check license
        if (get_option('seo_ai_pro_license_status') !== 'active') {
            return new \WP_Error('license_required', 'Pro license required', ['status' => 403]);
        }

        // Prepare research data
        $research_data = [
            'seedKeyword' => $keyword,
            'location' => $location,
            'language' => 'en',
            'context' => [
                'user_type' => 'wordpress-plugin',
                'source' => 'wordpress',
                'license_key' => get_option('seo_ai_pro_license_key', '')
            ]
        ];

        // Send to main API
        $response = $this->send_to_main_api('keyword-research', $research_data);

        if (is_wp_error($response)) {
            return $response;
        }

        return new \WP_REST_Response($response, 200);
    }

    public function handle_competitor_analysis($request) {
        $url = $request->get_param('url');
        $keyword = $request->get_param('keyword');

        // Check license
        if (get_option('seo_ai_pro_license_status') !== 'active') {
            return new \WP_Error('license_required', 'Pro license required', ['status' => 403]);
        }

        // Prepare analysis data
        $analysis_data = [
            'url' => $url,
            'keyword' => $keyword,
            'context' => [
                'user_type' => 'wordpress-plugin',
                'source' => 'wordpress',
                'license_key' => get_option('seo_ai_pro_license_key', '')
            ]
        ];

        // Send to main API
        $response = $this->send_to_main_api('competitor-analysis', $analysis_data);

        if (is_wp_error($response)) {
            return $response;
        }

        return new \WP_REST_Response($response, 200);
    }

    public function handle_settings($request) {
        if ($request->get_method() === 'GET') {
            // Return current settings
            $settings = [
                'auto_analyze' => get_option('seo_ai_pro_auto_analyze', true),
                'show_metabox' => get_option('seo_ai_pro_show_metabox', true),
                'enable_sitemap' => get_option('seo_ai_pro_enable_sitemap', true),
                'enable_schema' => get_option('seo_ai_pro_enable_schema', true),
                'enable_open_graph' => get_option('seo_ai_pro_enable_open_graph', true),
                'enable_twitter_cards' => get_option('seo_ai_pro_enable_twitter_cards', true),
                'analysis_depth' => get_option('seo_ai_pro_analysis_depth', 'standard'),
                'notifications_enabled' => get_option('seo_ai_pro_notifications_enabled', true),
                'license_status' => get_option('seo_ai_pro_license_status', 'inactive'),
                'license_tier' => get_option('seo_ai_pro_license_tier', 'free')
            ];

            return new \WP_REST_Response($settings, 200);
        } else {
            // Update settings
            $params = $request->get_params();
            
            foreach ($params as $key => $value) {
                if (strpos($key, 'seo_ai_pro_') === 0) {
                    update_option($key, $value);
                }
            }

            return new \WP_REST_Response(['message' => 'Settings updated successfully'], 200);
        }
    }

    public function handle_license_validation($request) {
        $license_key = $request->get_param('license_key');

        // Validate license with main API
        $response = $this->send_to_main_api('auth/validate-license', [
            'licenseKey' => $license_key,
            'platform' => 'wordpress-plugin'
        ]);

        if (is_wp_error($response)) {
            return $response;
        }

        if ($response['isValid']) {
            // Save license data
            update_option('seo_ai_pro_license_key', $license_key);
            update_option('seo_ai_pro_license_status', $response['status']);
            update_option('seo_ai_pro_license_tier', $response['tier']);
            update_option('seo_ai_pro_license_features', $response['features']);
            update_option('seo_ai_pro_license_expires', $response['expiresAt']);

            return new \WP_REST_Response([
                'success' => true,
                'message' => 'License validated successfully',
                'data' => $response
            ], 200);
        } else {
            return new \WP_Error('invalid_license', 'Invalid license key', ['status' => 400]);
        }
    }

    // AJAX handlers
    public function handle_analysis_request() {
        check_ajax_referer('seo_ai_pro_admin_nonce', 'nonce');
        
        if (!current_user_can('edit_posts')) {
            wp_die(__('Permission denied.', 'seo-ai-pro'));
        }

        $post_id = intval($_POST['post_id']);
        
        if (!$post_id) {
            wp_die(__('Invalid post ID.', 'seo-ai-pro'));
        }

        // Similar logic to REST API handler
        $post = get_post($post_id);
        $content = $post->post_content;
        $title = $post->post_title;
        $focus_keyword = get_post_meta($post_id, '_seo_ai_pro_focus_keyword', true);

        $analysis_data = [
            'content' => $content,
            'title' => $title,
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

        $response = $this->send_to_main_api('seo-analysis', $analysis_data);

        if (is_wp_error($response)) {
            wp_send_json_error([
                'message' => __('API request failed.', 'seo-ai-pro'),
                'error' => $response->get_error_message()
            ]);
        }

        // Save results
        update_post_meta($post_id, '_seo_ai_pro_last_analysis', $response);
        update_post_meta($post_id, '_seo_ai_pro_last_score', $response['seoScore'] ?? 0);
        update_post_meta($post_id, '_seo_ai_pro_last_analysis_date', current_time('mysql'));

        wp_send_json_success($response);
    }

    public function handle_keyword_research() {
        check_ajax_referer('seo_ai_pro_admin_nonce', 'nonce');
        
        if (!current_user_can('edit_posts')) {
            wp_die(__('Permission denied.', 'seo-ai-pro'));
        }

        if (get_option('seo_ai_pro_license_status') !== 'active') {
            wp_send_json_error([
                'message' => __('Pro license required for this feature.', 'seo-ai-pro')
            ]);
        }

        $keyword = sanitize_text_field($_POST['keyword']);
        
        if (!$keyword) {
            wp_die(__('Keyword is required.', 'seo-ai-pro'));
        }

        $research_data = [
            'seedKeyword' => $keyword,
            'location' => 'us',
            'language' => 'en',
            'context' => [
                'user_type' => 'wordpress-plugin',
                'source' => 'wordpress',
                'license_key' => get_option('seo_ai_pro_license_key', '')
            ]
        ];

        $response = $this->send_to_main_api('keyword-research', $research_data);

        if (is_wp_error($response)) {
            wp_send_json_error([
                'message' => __('Keyword research failed.', 'seo-ai-pro'),
                'error' => $response->get_error_message()
            ]);
        }

        wp_send_json_success($response);
    }

    public function handle_competitor_analysis() {
        check_ajax_referer('seo_ai_pro_admin_nonce', 'nonce');
        
        if (!current_user_can('edit_posts')) {
            wp_die(__('Permission denied.', 'seo-ai-pro'));
        }

        if (get_option('seo_ai_pro_license_status') !== 'active') {
            wp_send_json_error([
                'message' => __('Pro license required for this feature.', 'seo-ai-pro')
            ]);
        }

        $url = esc_url_raw($_POST['url']);
        
        if (!$url) {
            wp_die(__('URL is required.', 'seo-ai-pro'));
        }

        $analysis_data = [
            'url' => $url,
            'context' => [
                'user_type' => 'wordpress-plugin',
                'source' => 'wordpress',
                'license_key' => get_option('seo_ai_pro_license_key', '')
            ]
        ];

        $response = $this->send_to_main_api('competitor-analysis', $analysis_data);

        if (is_wp_error($response)) {
            wp_send_json_error([
                'message' => __('Competitor analysis failed.', 'seo-ai-pro'),
                'error' => $response->get_error_message()
            ]);
        }

        wp_send_json_success($response);
    }

    public function handle_save_settings() {
        check_ajax_referer('seo_ai_pro_admin_nonce', 'nonce');
        
        if (!current_user_can('manage_options')) {
            wp_die(__('Permission denied.', 'seo-ai-pro'));
        }

        $settings = $_POST['settings'] ?? [];
        
        foreach ($settings as $key => $value) {
            if (strpos($key, 'seo_ai_pro_') === 0) {
                update_option($key, sanitize_text_field($value));
            }
        }

        wp_send_json_success(['message' => __('Settings saved successfully.', 'seo-ai-pro')]);
    }

    private function send_to_main_api($endpoint, $data) {
        $api_url = SEO_AI_PRO_API_BASE_URL . '/' . $endpoint;
        
        $response = wp_remote_post($api_url, [
            'headers' => [
                'Content-Type' => 'application/json',
                'x-user-type' => 'wordpress-plugin',
                'x-license-key' => get_option('seo_ai_pro_license_key', '')
            ],
            'body' => json_encode($data),
            'timeout' => 30
        ]);

        if (is_wp_error($response)) {
            return $response;
        }

        $body = wp_remote_retrieve_body($response);
        $data = json_decode($body, true);

        if (!$data) {
            return new \WP_Error('invalid_response', 'Invalid API response');
        }

        return $data;
    }
}