<?php
namespace SEO_AI_Pro;

class Frontend {
    private $plugin_name;
    private $version;

    public function __construct() {
        $this->plugin_name = 'seo-ai-pro';
        $this->version = SEO_AI_PRO_VERSION;
    }

    public function enqueue_styles() {
        if (get_option('seo_ai_pro_enable_frontend', false)) {
            wp_enqueue_style(
                $this->plugin_name,
                SEO_AI_PRO_PLUGIN_URL . 'assets/css/frontend.css',
                [],
                $this->version
            );
        }
    }

    public function enqueue_scripts() {
        if (get_option('seo_ai_pro_enable_frontend', false)) {
            wp_enqueue_script(
                $this->plugin_name,
                SEO_AI_PRO_PLUGIN_URL . 'assets/js/frontend.js',
                ['jquery'],
                $this->version,
                true
            );

            wp_localize_script($this->plugin_name, 'seoAIProFrontend', [
                'ajaxUrl' => admin_url('admin-ajax.php'),
                'nonce' => wp_create_nonce('seo_ai_pro_frontend_nonce'),
                'pluginUrl' => SEO_AI_PRO_PLUGIN_URL
            ]);
        }
    }

    public function output_seo_meta() {
        if (!is_singular() || is_attachment()) {
            return;
        }

        global $post;
        
        // Get SEO meta data
        $seo_title = get_post_meta($post->ID, '_seo_ai_pro_seo_title', true);
        $meta_description = get_post_meta($post->ID, '_seo_ai_pro_meta_description', true);
        $noindex = get_post_meta($post->ID, '_seo_ai_pro_noindex', true);
        
        // Output title tag
        if ($seo_title) {
            echo '<title>' . esc_html($seo_title) . '</title>' . "\n";
        }
        
        // Output meta description
        if ($meta_description) {
            echo '<meta name="description" content="' . esc_attr($meta_description) . '">' . "\n";
        }
        
        // Output robots meta
        if ($noindex) {
            echo '<meta name="robots" content="noindex, nofollow">' . "\n";
        }
        
        // Output other meta tags
        echo '<meta name="generator" content="SEO AI Pro ' . esc_attr($this->version) . '">' . "\n";
        
        // Output charset
        echo '<meta charset="' . get_bloginfo('charset') . '">' . "\n";
        
        // Output viewport
        echo '<meta name="viewport" content="width=device-width, initial-scale=1">' . "\n";
    }

    public function output_open_graph() {
        if (!get_option('seo_ai_pro_enable_open_graph', true) || !is_singular() || is_attachment()) {
            return;
        }

        global $post;
        
        // Get Open Graph data
        $title = get_post_meta($post->ID, '_seo_ai_pro_seo_title', true) ?: get_the_title();
        $description = get_post_meta($post->ID, '_seo_ai_pro_meta_description', true) ?: get_the_excerpt();
        $image = get_the_post_thumbnail_url($post->ID, 'large');
        $url = get_permalink($post->ID);
        $type = 'article';
        $site_name = get_bloginfo('name');
        
        // Output Open Graph tags
        echo '<!-- Open Graph Tags -->' . "\n";
        echo '<meta property="og:title" content="' . esc_attr($title) . '">' . "\n";
        echo '<meta property="og:description" content="' . esc_attr($description) . '">' . "\n";
        echo '<meta property="og:url" content="' . esc_url($url) . '">' . "\n";
        echo '<meta property="og:type" content="' . esc_attr($type) . '">' . "\n";
        echo '<meta property="og:site_name" content="' . esc_attr($site_name) . '">' . "\n";
        
        if ($image) {
            echo '<meta property="og:image" content="' . esc_url($image) . '">' . "\n";
            echo '<meta property="og:image:width" content="1200">' . "\n";
            echo '<meta property="og:image:height" content="630">' . "\n";
        }
        
        // Article specific tags
        if ($type === 'article') {
            $author = get_the_author_meta('display_name', $post->post_author);
            $published_time = get_the_time('c');
            $modified_time = get_the_modified_time('c');
            
            echo '<meta property="article:author" content="' . esc_attr($author) . '">' . "\n";
            echo '<meta property="article:published_time" content="' . esc_attr($published_time) . '">' . "\n";
            echo '<meta property="article:modified_time" content="' . esc_attr($modified_time) . '">' . "\n";
            
            // Article tags
            $tags = get_the_tags();
            if ($tags) {
                foreach ($tags as $tag) {
                    echo '<meta property="article:tag" content="' . esc_attr($tag->name) . '">' . "\n";
                }
            }
        }
        
        echo '<!-- End Open Graph Tags -->' . "\n";
    }

    public function output_twitter_cards() {
        if (!get_option('seo_ai_pro_enable_twitter_cards', true) || !is_singular() || is_attachment()) {
            return;
        }

        global $post;
        
        // Get Twitter Card data
        $title = get_post_meta($post->ID, '_seo_ai_pro_seo_title', true) ?: get_the_title();
        $description = get_post_meta($post->ID, '_seo_ai_pro_meta_description', true) ?: get_the_excerpt();
        $image = get_the_post_thumbnail_url($post->ID, 'large');
        $site = '@' . get_option('seo_ai_pro_twitter_handle', '');
        
        // Output Twitter Card tags
        echo '<!-- Twitter Card Tags -->' . "\n";
        echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
        echo '<meta name="twitter:title" content="' . esc_attr($title) . '">' . "\n";
        echo '<meta name="twitter:description" content="' . esc_attr($description) . '">' . "\n";
        
        if ($image) {
            echo '<meta name="twitter:image" content="' . esc_url($image) . '">' . "\n";
        }
        
        if ($site && $site !== '@') {
            echo '<meta name="twitter:site" content="' . esc_attr($site) . '">' . "\n";
        }
        
        // Author Twitter handle
        $author_twitter = get_the_author_meta('twitter', $post->post_author);
        if ($author_twitter) {
            echo '<meta name="twitter:creator" content="' . esc_attr($author_twitter) . '">' . "\n";
        }
        
        echo '<!-- End Twitter Card Tags -->' . "\n";
    }

    public function output_schema_markup() {
        if (!get_option('seo_ai_pro_enable_schema', true) || !is_singular() || is_attachment()) {
            return;
        }

        global $post;
        
        // Get schema data
        $schema = $this->generate_article_schema($post);
        
        if ($schema) {
            echo '<!-- Schema Markup -->' . "\n";
            echo '<script type="application/ld+json">' . "\n";
            echo json_encode($schema, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n";
            echo '</script>' . "\n";
            echo '<!-- End Schema Markup -->' . "\n";
        }
    }

    private function generate_article_schema($post) {
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'Article',
            'headline' => get_the_title($post->ID),
            'description' => get_the_excerpt($post->ID),
            'author' => [
                '@type' => 'Person',
                'name' => get_the_author_meta('display_name', $post->post_author)
            ],
            'publisher' => [
                '@type' => 'Organization',
                'name' => get_bloginfo('name'),
                'logo' => [
                    '@type' => 'ImageObject',
                    'url' => get_site_icon_url()
                ]
            ],
            'datePublished' => get_the_time('c', $post->ID),
            'dateModified' => get_the_modified_time('c', $post->ID),
            'mainEntityOfPage' => [
                '@type' => 'WebPage',
                '@id' => get_permalink($post->ID)
            ]
        ];
        
        // Add image if available
        $image = get_the_post_thumbnail_url($post->ID, 'full');
        if ($image) {
            $schema['image'] = [
                '@type' => 'ImageObject',
                'url' => $image,
                'width' => 1200,
                'height' => 630
            ];
        }
        
        // Add keywords if available
        $focus_keyword = get_post_meta($post->ID, '_seo_ai_pro_focus_keyword', true);
        if ($focus_keyword) {
            $schema['keywords'] = $focus_keyword;
        }
        
        return $schema;
    }

    public function add_sitemap_rewrite_rule() {
        if (!get_option('seo_ai_pro_enable_sitemap', true)) {
            return;
        }

        add_rewrite_rule(
            '^sitemap\.xml$',
            'index.php?seo_ai_pro_sitemap=1',
            'top'
        );

        add_rewrite_rule(
            '^sitemap-([a-z]+)-([0-9]+)\.xml$',
            'index.php?seo_ai_pro_sitemap=$matches[1]&seo_ai_pro_page=$matches[2]',
            'top'
        );

        add_filter('query_vars', function($vars) {
            $vars[] = 'seo_ai_pro_sitemap';
            $vars[] = 'seo_ai_pro_page';
            return $vars;
        });
    }

    public function handle_sitemap_request() {
        if (!get_option('seo_ai_pro_enable_sitemap', true)) {
            return;
        }

        $sitemap_type = get_query_var('seo_ai_pro_sitemap');
        $page = get_query_var('seo_ai_pro_page', 1);

        if ($sitemap_type) {
            $this->generate_sitemap($sitemap_type, $page);
            exit;
        }
    }

    private function generate_sitemap($type, $page = 1) {
        header('Content-Type: application/xml; charset=' . get_bloginfo('charset'));
        
        if ($type === '1') {
            // Main sitemap index
            $this->generate_sitemap_index();
        } else {
            // Specific sitemap
            $this->generate_sitemap_type($type, $page);
        }
    }

    private function generate_sitemap_index() {
        $post_types = get_post_types(['public' => true], 'objects');
        
        echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        echo '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        
        foreach ($post_types as $post_type) {
            $count = wp_count_posts($post_type->name);
            $total = $count->publish;
            
            if ($total > 0) {
                $pages = ceil($total / 1000); // 1000 URLs per sitemap
                
                for ($i = 1; $i <= $pages; $i++) {
                    echo '<sitemap>' . "\n";
                    echo '<loc>' . home_url("/sitemap-{$post_type->name}-{$i}.xml") . '</loc>' . "\n";
                    echo '<lastmod>' . date('c') . '</lastmod>' . "\n";
                    echo '</sitemap>' . "\n";
                }
            }
        }
        
        echo '</sitemapindex>' . "\n";
    }

    private function generate_sitemap_type($type, $page = 1) {
        $offset = ($page - 1) * 1000;
        $posts = get_posts([
            'post_type' => $type,
            'post_status' => 'publish',
            'posts_per_page' => 1000,
            'offset' => $offset,
            'orderby' => 'modified',
            'order' => 'DESC'
        ]);
        
        echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        
        foreach ($posts as $post) {
            echo '<url>' . "\n";
            echo '<loc>' . get_permalink($post->ID) . '</loc>' . "\n";
            echo '<lastmod>' . get_the_modified_time('c', $post->ID) . '</lastmod>' . "\n";
            echo '<changefreq>weekly</changefreq>' . "\n";
            echo '<priority>0.8</priority>' . "\n";
            echo '</url>' . "\n";
        }
        
        echo '</urlset>' . "\n";
    }

    public function custom_robots_txt($output, $public) {
        if (!$public || !get_option('seo_ai_pro_enable_sitemap', true)) {
            return $output;
        }

        $sitemap_url = home_url('/sitemap.xml');
        $output .= "\n\n" . 'Sitemap: ' . $sitemap_url . "\n";
        
        return $output;
    }

    public function output_canonical_url() {
        if (!is_singular() || is_attachment()) {
            return;
        }

        global $post;
        
        $canonical_url = get_post_meta($post->ID, '_seo_ai_pro_canonical_url', true);
        
        if ($canonical_url) {
            echo '<link rel="canonical" href="' . esc_url($canonical_url) . '">' . "\n";
        } else {
            echo '<link rel="canonical" href="' . esc_url(get_permalink($post->ID)) . '">' . "\n";
        }
    }
}