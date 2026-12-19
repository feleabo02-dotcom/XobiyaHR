<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=mysql', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$pdo->exec('CREATE DATABASE IF NOT EXISTS xobiya_crm');
$pdo->exec('GRANT ALL PRIVILEGES ON xobiya_crm.* TO "root"@"localhost"');
echo 'Database created successfully';
?>