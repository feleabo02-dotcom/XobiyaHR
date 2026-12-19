<?php
require __DIR__.'/vendor/autoload.php';

$capsule = new Illuminate\Database\Capsule\Manager;
$capsule->addConnection([
    'driver' => 'mysql',
    'host' => '127.0.0.1',
    'port' => 3306,
    'database' => 'xobiya_crm',
    'username' => 'root',
    'password' => '',
    'charset' => 'utf8mb4',
    'collation' => 'utf8mb4_unicode_ci',
]);
$capsule->setAsGlobal();
$capsule->bootEloquent();

// Disable foreign key checks during migration
$schema = $capsule->schema();
$schema->disableForeignKeyConstraints();

$migrationsPath = __DIR__ . '/database/migrations/';
$files = glob($migrationsPath . '*.php');
sort($files);

foreach ($files as $file) {
    $content = file_get_contents($file);
    // Extract the class name that extends Migration
    preg_match('/class\s+(\w+)\s+extends\s+Migration/', $content, $matches);
    if ($matches) {
        $className = $matches[1];
        echo "Running migration: $className\n";
        try {
            $migration = new $className();
            $migration->up();
            echo "  OK\n";
        } catch (Exception $e) {
            echo "  ERROR: " . $e->getMessage() . "\n";
        }
    }
}

// Re-enable foreign key constraints
$schema->enableForeignKeyConstraints();

echo "All migrations processed.\n";