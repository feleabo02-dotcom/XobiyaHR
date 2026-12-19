<?php

/**
 * Laravel - Laravel Framework
 *
 * @package App\Http
 * @see https://laravel.com
 *
 */

define('LARAVEL_START');
require_once __DIR__.'/../vendor/autoload.php';

$app = require_once __DIR__.'/../vendor/laravel/framework/src/Illuminate/Foundation/start.php';

$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
);

$response->send();

$kernel->terminate($request, $response);