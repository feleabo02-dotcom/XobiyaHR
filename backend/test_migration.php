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

$schema = $capsule->schema();
$schema->disableForeignKeyConstraints();

// Test one migration
$content = file_get_contents('database/migrations/2026_12_19_000001_create_crm_stages_table.php');
preg_match('/class\s+(\w+)\s+extends\s+Migration/', $content, $matches);
echo 'Class found: ' . ($matches[1] ?? 'none') . "\n";

$migration = new $matches[1]();
echo 'Migration instantiated' . "\n";
$migration->up();
echo 'up() called successfully' . "\n";

$schema->enableForeignKeyConstraints();

// Verify
$pdo = new PDO('mysql:host=127.0.0.1;dbname=xobiya_crm', 'root', '');
$stmt = $pdo->query('SHOW TABLES');
echo "Tables:\n";
while ($row = $stmt->fetch(PDO::FETCH_NUM)) {
    echo '  - ' . $row[0] . "\n";
}
?>