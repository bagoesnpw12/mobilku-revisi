<?php
$host = '127.0.0.1';
$port = 3307;
$user = 'root';
$pass = '';
$dbName = 'unsmadiun_id_02';

$sqlFile = 'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql/unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql';

try {
    $pdo = new PDO("mysql:host={$host};port={$port};charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);
    echo "Connected to MariaDB on port {$port} successfully!\n";

    echo "Creating database `{$dbName}`...\n";
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbName}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `{$dbName}`");

    echo "Importing SQL dump from {$sqlFile}...\n";
    $sqlContent = file_get_contents($sqlFile);
    $pdo->exec($sqlContent);
    echo "SQL dump imported successfully into MySQL `{$dbName}`!\n";

    echo "\n--- Verification on MySQL/MariaDB (Port 3307) ---\n";
    $tables = ['users', 'roles', 'pinjam_mobils', 'pengaturans', 'migrations'];
    foreach ($tables as $t) {
        $count = $pdo->query("SELECT count(*) FROM `{$t}`")->fetchColumn();
        echo "- Table `{$t}`: {$count} rows\n";
    }

    echo "\nSample Users:\n";
    $stmt = $pdo->query("SELECT id, name, username, role, status FROM `users` LIMIT 5");
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "• ID: {$row['id']} | {$row['name']} (@{$row['username']}) | Role: {$row['role']} | Status: {$row['status']}\n";
    }

} catch (Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
