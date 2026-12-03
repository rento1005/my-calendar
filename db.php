
<?php

$host = "localhost";
$dbname = "calendar_app";
$user = "root";
$password = "1234";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $user,
        $password
    );

    $pdo->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );

} catch (PDOException $e) {
    exit("データベース接続失敗：" . $e->getMessage());
}

?>
