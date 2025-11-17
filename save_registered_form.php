<?php
// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);
include 'db_connect.php';

// Check if table exists, create if not
$table_check = mysqli_query($db, "SHOW TABLES LIKE 'registered form'");
if (mysqli_num_rows($table_check) == 0) {
    $create_sql = "CREATE TABLE `registered form` (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      altphone VARCHAR(20) NOT NULL,
      address VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    mysqli_query($db, $create_sql);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = mysqli_real_escape_string($db, $_POST['name']);
    $email = mysqli_real_escape_string($db, $_POST['email']);
    $phone = mysqli_real_escape_string($db, $_POST['phone']);
    $altphone = mysqli_real_escape_string($db, $_POST['altphone']);
    $address = mysqli_real_escape_string($db, $_POST['address']);
    $sql = "INSERT INTO `registered form` (`name`, `email`, `phone`, `altphone`, `address`) VALUES ('$name', '$email', '$phone', '$altphone', '$address')";
    if (mysqli_query($db, $sql)) {
        header('Location: registered.html?save=success');
        exit();
    } else {
        echo "Error: " . mysqli_error($db);
        header('Location: registered.html?save=error');
        exit();
    }
}
?>
