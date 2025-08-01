<?php
namespace SEO_AI_Pro;

class Loader {
    protected $actions;
    protected $filters;

    public function __construct() {
        $this->actions = [];
        $this->filters = [];
    }

    public function add_action($hook, $component, $callback, $priority = 10, $accepted_args = 1) {
        $this->add($hook, $component, $callback, $priority, $accepted_args, 'action');
    }

    public function add_filter($hook, $component, $callback, $priority = 10, $accepted_args = 1) {
        $this->add($hook, $component, $callback, $priority, $accepted_args, 'filter');
    }

    private function add($hook, $component, $callback, $priority, $accepted_args, $type) {
        $item = [
            'hook' => $hook,
            'component' => $component,
            'callback' => $callback,
            'priority' => $priority,
            'accepted_args' => $accepted_args,
            'type' => $type
        ];

        if ($type === 'action') {
            $this->actions[] = $item;
        } else {
            $this->filters[] = $item;
        }
    }

    public function run() {
        // Register actions
        foreach ($this->actions as $action) {
            add_filter(
                $action['hook'],
                [$action['component'], $action['callback']],
                $action['priority'],
                $action['accepted_args']
            );
        }

        // Register filters
        foreach ($this->filters as $filter) {
            add_filter(
                $filter['hook'],
                [$filter['component'], $filter['callback']],
                $filter['priority'],
                $filter['accepted_args']
            );
        }
    }
}