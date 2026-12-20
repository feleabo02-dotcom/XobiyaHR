<?php
require __DIR__.'/vendor/autoload.php';

$pdo = new PDO('mysql:host=127.0.0.1;dbname=xobiya_crm', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$count = $pdo->query("SELECT count(*) FROM information_schema.tables WHERE table_schema='xobiya_crm'")->fetchColumn();
echo 'Tables count: ' . $count . PHP_EOL;
?>