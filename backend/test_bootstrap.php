<?php
require __DIR__.'/vendor/autoload.php';

// Try the default Laravel make:app approach
$app = new Illuminate\Foundation\Application(__DIR__ . '/../');
echo 'App created' . PHP_EOL;

// Try to make the kernel
try {
    $kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
    echo 'Kernel made' . PHP_EOL;
} catch (Exception $e) {
    echo 'Error: ' . $e->getMessage() . PHP_EOL;
}
?>