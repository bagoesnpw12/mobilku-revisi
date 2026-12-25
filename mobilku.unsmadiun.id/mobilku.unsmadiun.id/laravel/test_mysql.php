<?php
$passwords = ['', 'root', 'admin', '123456', '12345678', 'mysql', 'password', 'bagoes', 'bagoesnugraha', 'unsmadiun'];
$found = null;

foreach ($passwords as $pwd) {
    try {
        $pdo = new PDO("mysql:host=127.0.0.1;port=3306", "root", $pwd, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_TIMEOUT => 2
        ]);
        $found = $pwd;
        echo "SUCCESS: Connected to MySQL with password: " . ($pwd === '' ? '(empty)' : "'$pwd'") . "\n";
        break;
    } catch (Exception $e) {
        echo "Password " . ($pwd === '' ? '(empty)' : "'$pwd'") . " -> " . $e->getMessage() . "\n";
    }
}

if ($found !== null) {
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `unsmadiun_id_02` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `unsmadiun_id_02`");
    echo "Database `unsmadiun_id_02` is ready.\n";
    
    // Import SQL dump directly
    $sqlFile = 'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql/unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql';
    if (file_exists($sqlFile)) {
        echo "Importing dump into MySQL...\n";
        $sqlContent = file_get_contents($sqlFile);
        $pdo->exec($sqlContent);
        echo "Import into MySQL completed!\n";
        
        $res = $pdo->query("SELECT count(*) FROM users")->fetchColumn();
        echo "Users count in MySQL `unsmadiun_id_02`: $res\n";
    }
} else {
    echo "Could not connect with common passwords.\n";
}
