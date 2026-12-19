<?php
require 'vendor/autoload.php';
$a = new Illuminate\Foundation\Application(__DIR__);
$methods = get_class_methods($a);
foreach ($methods as $m) {
    if (strpos($m, 'route') !== false || strpos($m, 'router') !== false || strpos($m, 'load') !== false) {
        echo $m . PHP_EOL;
    }
}
?>