<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Application Name
    |--------------------------------------------------------------------------
    |
    | This name is used by various parts of Laravel to be shown as the application
    | name when the application needs to be shown to the user, such as on error
    | pages and in the layout on the upper-left corner of your application.
    |
    */

    'name' => env('APP_NAME', 'Xobiya ERP'),

    /*
    |--------------------------------------------------------------------------
    | Environment
    |--------------------------------------------------------------------------
    |
    | This value determines the "environment" in which your application runs.
    | Framework environments include local, development, staging, and production.
    | Feel free to add more as you wish. The current_environment() function
    | will give you the exact current environment name.
    |
    */

    'environment' => env('APP_ENV', 'local'),

    /*
    |--------------------------------------------------------------------------
    | Debug Mode
    |--------------------------------------------------------------------------
    |
    | When your application is in debug mode, detailed error messages with
    | stack traces will be shown on every error that occurs within the application.
    | If disabled, you will instead see a simple error page with the error
    | type and a "Try again" button. However, you can also configure a
    | custom error handler that makes use of host-specific error logging.
    |
    */

    'debug' => (bool) env('APP_DEBUG', false),

    /*
    |--------------------------------------------------------------------------
    | URL
    |--------------------------------------------------------------------------
    |
    | This URL is used by the console to determine when command output is being
    | sent to the browser. You can also use this to quickly get access to
    | your application from the browser using the "php artisan serve" command.
    |
    */

    'url' => env('APP_URL', 'http://localhost'),

    /*
    |--------------------------------------------------------------------------
    | Asset Path
    |--------------------------------------------------------------------------
    |
    | Path to the application's asset directory. Used by the controllers.
    |
    */

    'asset' => 'assets',

    /*
    |--------------------------------------------------------------------------
    | Maintenance Mode
    |--------------------------------------------------------------------------
    |
    | When your application is in maintenance mode, all requests will be routed
    | to this file so that they can be shown a custom maintenance page instead
    | of the normal application output. It is helpful when you are updating
    | your application over time to prevent any confused visitors from
    | seeing the application in the middle of an update.
    |
    */

    'maintenance' => [
        'driver' => 'file',
        'store' => 'framework',
    ],

    /*
    |--------------------------------------------------------------------------
    | Log
    |--------------------------------------------------------------------------
    |
    | This configuration determines the logging channels that your application
    | uses and their respective configurations.
    |
    */

    'log' => [
        'default' => 'single',
        'channels' => [
            'single' => [
                'driver' => 'single',
                'path' => storage_path('logs/laravel.log'),
                'level' => 'debug',
            ],
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | CORS
    |--------------------------------------------------------------------------
    |
    | Here you may configure CORS options for your application. If you are
    | using Laravel behind a proxy or load balancer, you may need to set
    | the trusted proxy ID or add a set of trusted proxy IDs.
    |
    */

    'cors' => [
        'paths' => ['api/*'],
        'allowed_methods' => ['*'],
        'allowed_origins' => ['*'],
        'allowed_headers' => ['*'],
        'exposed_headers' => ['*'],
        'max_age' => 0,
        'supports_credentials' => false,
    ],

];