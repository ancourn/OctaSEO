<?php
namespace SEO_AI_Pro;

class Admin {
    private $plugin_name;
    private $version;

    public function __construct() {
        $this->plugin_name = 'seo-ai-pro';
        $this->version = SEO_AI_PRO_VERSION;
    }

    public function add_admin_menu() {
        // Main dashboard menu
        add_menu_page(
            __('SEO AI Pro Dashboard', 'seo-ai-pro'),
            __('SEO AI Pro', 'seo-ai-pro'),
            'manage_options',
            'seo-ai-pro-dashboard',
            [$this, 'render_dashboard_page'],
            'dashicons-chart-bar',
            30
        );

        // Dashboard submenu
        add_submenu_page(
            'seo-ai-pro-dashboard',
            __('Dashboard', 'seo-ai-pro'),
            __('Dashboard', 'seo-ai-pro'),
            'manage_options',
            'seo-ai-pro-dashboard',
            [$this, 'render_dashboard_page']
        );

        // Analysis submenu
        add_submenu_page(
            'seo-ai-pro-dashboard',
            __('Content Analysis', 'seo-ai-pro'),
            __('Content Analysis', 'seo-ai-pro'),
            'edit_posts',
            'seo-ai-pro-analysis',
            [$this, 'render_analysis_page']
        );

        // Keyword Research submenu
        add_submenu_page(
            'seo-ai-pro-dashboard',
            __('Keyword Research', 'seo-ai-pro'),
            __('Keyword Research', 'seo-ai-pro'),
            'edit_posts',
            'seo-ai-pro-keywords',
            [$this, 'render_keywords_page']
        );

        // Competitor Analysis submenu
        add_submenu_page(
            'seo-ai-pro-dashboard',
            __('Competitor Analysis', 'seo-ai-pro'),
            __('Competitor Analysis', 'seo-ai-pro'),
            'edit_posts',
            'seo-ai-pro-competitors',
            [$this, 'render_competitors_page']
        );

        // Settings submenu
        add_submenu_page(
            'seo-ai-pro-dashboard',
            __('Settings', 'seo-ai-pro'),
            __('Settings', 'seo-ai-pro'),
            'manage_options',
            'seo-ai-pro-settings',
            [$this, 'render_settings_page']
        );

        // Help submenu
        add_submenu_page(
            'seo-ai-pro-dashboard',
            __('Help & Support', 'seo-ai-pro'),
            __('Help & Support', 'seo-ai-pro'),
            'manage_options',
            'seo-ai-pro-help',
            [$this, 'render_help_page']
        );
    }

    public function register_settings() {
        // General settings
        register_setting('seo_ai_pro_general', 'seo_ai_pro_license_key');
        register_setting('seo_ai_pro_general', 'seo_ai_pro_auto_analyze');
        register_setting('seo_ai_pro_general', 'seo_ai_pro_show_metabox');
        register_setting('seo_ai_pro_general', 'seo_ai_pro_analysis_depth');

        // Feature settings
        register_setting('seo_ai_pro_features', 'seo_ai_pro_enable_sitemap');
        register_setting('seo_ai_pro_features', 'seo_ai_pro_enable_schema');
        register_setting('seo_ai_pro_features', 'seo_ai_pro_enable_open_graph');
        register_setting('seo_ai_pro_features', 'seo_ai_pro_enable_twitter_cards');
        register_setting('seo_ai_pro_features', 'seo_ai_pro_enable_frontend');

        // Notification settings
        register_setting('seo_ai_pro_notifications', 'seo_ai_pro_notifications_enabled');
        register_setting('seo_ai_pro_notifications', 'seo_ai_pro_email_notifications');
    }

    public function enqueue_styles($hook) {
        wp_enqueue_style(
            $this->plugin_name,
            SEO_AI_PRO_PLUGIN_URL . 'assets/css/admin.css',
            [],
            $this->version
        );
    }

    public function enqueue_scripts($hook) {
        wp_enqueue_script(
            $this->plugin_name,
            SEO_AI_PRO_PLUGIN_URL . 'assets/js/admin.js',
            ['jquery', 'wp-util'],
            $this->version,
            true
        );

        wp_localize_script($this->plugin_name, 'seoAIProAdmin', [
            'ajaxUrl' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('seo_ai_pro_admin_nonce'),
            'pluginUrl' => SEO_AI_PRO_PLUGIN_URL,
            'licenseStatus' => get_option('seo_ai_pro_license_status', 'inactive'),
            'strings' => [
                'analyzing' => __('Analyzing...', 'seo-ai-pro'),
                'analysisComplete' => __('Analysis complete!', 'seo-ai-pro'),
                'errorOccurred' => __('An error occurred. Please try again.', 'seo-ai-pro'),
                'licenseRequired' => __('Pro license required for this feature.', 'seo-ai-pro'),
                'saveSettings' => __('Settings saved successfully.', 'seo-ai-pro'),
                'licenseActivated' => __('License activated successfully!', 'seo-ai-pro'),
                'licenseError' => __('License activation failed. Please check your license key.', 'seo-ai-pro')
            ]
        ]);
    }

    public function add_seo_meta_boxes() {
        $post_types = get_post_types(['public' => true], 'names');
        
        foreach ($post_types as $post_type) {
            add_meta_box(
                'seo-ai-pro-seo-settings',
                __('SEO Settings', 'seo-ai-pro'),
                [$this, 'render_seo_meta_box'],
                $post_type,
                'normal',
                'high'
            );
        }
    }

    public function render_seo_meta_box($post) {
        wp_nonce_field('seo_ai_pro_save_meta', 'seo_ai_pro_meta_nonce');
        
        $focus_keyword = get_post_meta($post->ID, '_seo_ai_pro_focus_keyword', true);
        $meta_description = get_post_meta($post->ID, '_seo_ai_pro_meta_description', true);
        $seo_title = get_post_meta($post->ID, '_seo_ai_pro_seo_title', true);
        $canonical_url = get_post_meta($post->ID, '_seo_ai_pro_canonical_url', true);
        $noindex = get_post_meta($post->ID, '_seo_ai_pro_noindex', true);
        
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/seo-meta-box.php';
    }

    public function save_seo_meta($post_id) {
        if (!isset($_POST['seo_ai_pro_meta_nonce']) || !wp_verify_nonce($_POST['seo_ai_pro_meta_nonce'], 'seo_ai_pro_save_meta')) {
            return;
        }

        if (!current_user_can('edit_post', $post_id)) {
            return;
        }

        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
            return;
        }

        // Save SEO meta data
        if (isset($_POST['seo_ai_pro_focus_keyword'])) {
            update_post_meta($post_id, '_seo_ai_pro_focus_keyword', sanitize_text_field($_POST['seo_ai_pro_focus_keyword']));
        }

        if (isset($_POST['seo_ai_pro_meta_description'])) {
            update_post_meta($post_id, '_seo_ai_pro_meta_description', sanitize_textarea_field($_POST['seo_ai_pro_meta_description']));
        }

        if (isset($_POST['seo_ai_pro_seo_title'])) {
            update_post_meta($post_id, '_seo_ai_pro_seo_title', sanitize_text_field($_POST['seo_ai_pro_seo_title']));
        }

        if (isset($_POST['seo_ai_pro_canonical_url'])) {
            update_post_meta($post_id, '_seo_ai_pro_canonical_url', esc_url_raw($_POST['seo_ai_pro_canonical_url']));
        }

        if (isset($_POST['seo_ai_pro_noindex'])) {
            update_post_meta($post_id, '_seo_ai_pro_noindex', true);
        } else {
            delete_post_meta($post_id, '_seo_ai_pro_noindex');
        }
    }

    public function add_seo_columns($columns) {
        $date_column = $columns['date'];
        unset($columns['date']);
        
        $columns['seo_score'] = __('SEO Score', 'seo-ai-pro');
        $columns['seo_keyword'] = __('Focus Keyword', 'seo-ai-pro');
        $columns['date'] = $date_column;
        
        return $columns;
    }

    public function render_seo_columns($column, $post_id) {
        switch ($column) {
            case 'seo_score':
                $score = get_post_meta($post_id, '_seo_ai_pro_last_score', true);
                if ($score) {
                    $color = $score >= 80 ? '#46b450' : ($score >= 60 ? '#ffb900' : '#dc3232');
                    echo '<div style="color: ' . esc_attr($color) . '; font-weight: bold;">' . esc_html($score) . '/100</div>';
                } else {
                    echo '<span style="color: #999;">' . __('Not analyzed', 'seo-ai-pro') . '</span>';
                }
                break;
                
            case 'seo_keyword':
                $keyword = get_post_meta($post_id, '_seo_ai_pro_focus_keyword', true);
                echo $keyword ? esc_html($keyword) : '<span style="color: #999;">' . __('None', 'seo-ai-pro') . '</span>';
                break;
        }
    }

    public function add_dashboard_widget() {
        wp_add_dashboard_widget(
            'seo_ai_pro_dashboard_widget',
            __('SEO AI Pro Overview', 'seo-ai-pro'),
            [$this, 'render_dashboard_widget']
        );
    }

    public function render_dashboard_widget() {
        $recent_analysis = get_posts([
            'post_type' => 'any',
            'posts_per_page' => 5,
            'meta_key' => '_seo_ai_pro_last_analysis_date',
            'orderby' => 'meta_value',
            'order' => 'DESC'
        ]);
        
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/dashboard-widget.php';
    }

    public function render_dashboard_page() {
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/dashboard.php';
    }

    public function render_analysis_page() {
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/analysis.php';
    }

    public function render_keywords_page() {
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/keywords.php';
    }

    public function render_competitors_page() {
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/competitors.php';
    }

    public function render_settings_page() {
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/settings.php';
    }

    public function render_help_page() {
        include SEO_AI_PRO_PLUGIN_DIR . 'admin/templates/help.php';
    }
}