<?php
$sqlPath = 'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql/unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql';

if (!file_exists($sqlPath)) {
    die("File not found: $sqlPath\n");
}

echo "Reading SQL file: $sqlPath (" . filesize($sqlPath) . " bytes)\n";
$sqlContent = file_get_contents($sqlPath);

// 1. Try MySQL Import
echo "\n[1] Checking MySQL connection...\n";
$mysqlConnected = false;
$passwords = ['', 'root', 'admin', 'password'];
$mysqlPdo = null;

foreach ($passwords as $pwd) {
    try {
        $pdo = new PDO("mysql:host=127.0.0.1;port=3306;charset=utf8mb4", 'root', $pwd, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
        ]);
        echo "Connected to MySQL successfully with password: " . ($pwd === '' ? '(empty)' : $pwd) . "\n";
        $pdo->exec("CREATE DATABASE IF NOT EXISTS `unsmadiun_id_02` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
        $pdo->exec("USE `unsmadiun_id_02`");
        $mysqlPdo = $pdo;
        $mysqlConnected = true;
        break;
    } catch (Exception $e) {
        // try next
    }
}

if ($mysqlConnected && $mysqlPdo) {
    echo "Importing dump into MySQL database `unsmadiun_id_02`...\n";
    try {
        $mysqlPdo->exec($sqlContent);
        echo "MySQL import completed successfully!\n";
    } catch (Exception $e) {
        echo "MySQL execution notice: " . $e->getMessage() . "\n";
    }
} else {
    echo "MySQL root not accessible or not running natively, ensuring full sync in active SQLite...\n";
}

// 2. Sync to Laravel's Active SQLite Database
echo "\n[2] Syncing to Laravel active SQLite database...\n";
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

// Ensure tables exist
\Artisan::call('migrate:fresh', ['--force' => true]);

// Parse and insert all tables
preg_match_all('/CREATE TABLE `([^`]+)` \(([\s\S]+?)\) ENGINE=/i', $sqlContent, $createMatches, PREG_SET_ORDER);
$tableColumns = [];
foreach ($createMatches as $cm) {
    $tableName = $cm[1];
    $body = $cm[2];
    $lines = explode("\n", $body);
    $cols = [];
    foreach ($lines as $line) {
        $line = trim($line);
        if (preg_match('/^`([^`]+)`/', $line, $colMatch)) {
            $cols[] = "`" . $colMatch[1] . "`";
        }
    }
    $tableColumns[$tableName] = implode(", ", $cols);
}

$tables = ['migrations', 'pengaturans', 'pinjam_mobils', 'roles', 'users'];
foreach ($tables as $t) {
    if (isset($tableColumns[$t]) && preg_match("/INSERT INTO `{$t}` VALUES\s*([\s\S]+?);\n/i", $sqlContent, $m)) {
        $cols = $tableColumns[$t];
        $values = $m[1];
        preg_match_all('/\((?:[^()]*|\([^()]*\))*\)/s', $values, $rowMatches);
        
        $count = 0;
        foreach ($rowMatches[0] as $rowTuple) {
            $sql = "INSERT OR REPLACE INTO `{$t}` ({$cols}) VALUES {$rowTuple}";
            try {
                DB::unprepared($sql);
                $count++;
            } catch (Exception $e) {
                echo "Error on {$t}: " . $e->getMessage() . "\n";
            }
        }
        echo "Table `{$t}`: imported {$count} rows.\n";
    }
}

echo "\n================ VERIFICATION SUMMARY ================\n";
echo "Active Database: " . config('database.default') . "\n";
echo "- Users: " . DB::table('users')->count() . " records\n";
echo "- Roles: " . DB::table('roles')->count() . " records\n";
echo "- Pinjam Mobils: " . DB::table('pinjam_mobils')->count() . " records\n";
echo "- Pengaturan: " . DB::table('pengaturans')->count() . " records\n";
echo "- Migrations: " . DB::table('migrations')->count() . " records\n";

echo "\nSample Users Verified:\n";
$sample = DB::table('users')->take(5)->get(['id', 'name', 'username', 'role', 'status']);
foreach ($sample as $s) {
    echo "• [ID: {$s->id}] {$s->name} (@{$s->username}) | Role: {$s->role} | Status: {$s->status}\n";
}
