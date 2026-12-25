<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$sqlFile = 'C:\\Users\\Bagoesnugraha\\Downloads\\mobilkurevisi\\unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql\\unsmadiun_id_02_2026-08-22_09-37-50_mysql_data_AEqG3.sql';

if (!file_exists($sqlFile)) {
    die("SQL file not found at $sqlFile\n");
}

$content = file_get_contents($sqlFile);

echo "Running migrate:fresh...\n";
\Artisan::call('migrate:fresh', ['--force' => true]);
echo \Artisan::output();

// Parse CREATE TABLE and INSERT INTO
preg_match_all('/CREATE TABLE `([^`]+)` \(([\s\S]+?)\) ENGINE=/i', $content, $createMatches, PREG_SET_ORDER);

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

$targetTables = ['migrations', 'pengaturans', 'pinjam_mobils', 'roles', 'users'];

foreach ($targetTables as $table) {
    if (isset($tableColumns[$table]) && preg_match("/INSERT INTO `{$table}` VALUES\s*([\s\S]+?);\n/i", $content, $m)) {
        $cols = $tableColumns[$table];
        $values = $m[1];
        
        preg_match_all('/\((?:[^()]*|\([^()]*\))*\)/s', $values, $rowMatches);
        
        $count = 0;
        foreach ($rowMatches[0] as $rowTuple) {
            $sql = "INSERT OR REPLACE INTO `{$table}` ({$cols}) VALUES {$rowTuple}";
            try {
                DB::unprepared($sql);
                $count++;
            } catch (\Exception $e) {
                echo "Error inserting into {$table}: " . $e->getMessage() . "\nSQL: $sql\n";
            }
        }
        echo "Successfully imported {$count} rows into `{$table}`.\n";
    }
}

// Verification
echo "\n================ VERIFICATION ================\n";
echo "Total Users: " . DB::table('users')->count() . "\n";
echo "Total Roles: " . DB::table('roles')->count() . "\n";
echo "Total Pinjam Mobils: " . DB::table('pinjam_mobils')->count() . "\n";
echo "Total Pengaturans: " . DB::table('pengaturans')->count() . "\n";

echo "\n--- List of Imported Users from Database Dump ---\n";
$users = DB::table('users')->get();
foreach ($users as $u) {
    echo "ID: " . str_pad($u->id, 2, ' ', STR_PAD_LEFT) . " | Name: " . str_pad($u->name, 45) . " | Username: " . str_pad($u->username, 30) . " | Role: " . str_pad($u->role ?: ($u->tipe_user ?: '-'), 10) . " | Status: " . $u->status . "\n";
}
