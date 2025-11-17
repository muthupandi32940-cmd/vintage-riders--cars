<?php
// Include database connection
include 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = mysqli_real_escape_string($db, $_POST['userName']);
    $phone = mysqli_real_escape_string($db, $_POST['userPhone']);
    $address = mysqli_real_escape_string($db, $_POST['userAddress']);
    $email = mysqli_real_escape_string($db, $_POST['userEmail']);

    // Insert user data into the 'user' table (matching your table and column names)
    $sql = "INSERT INTO user (`name`, `phone number`, `address`, `email`) VALUES ('$name', '$phone', '$address', '$email')";
    if (mysqli_query($db, $sql)) {
        header('Location: login.html?save=success');
        exit();
    } else {
        header('Location: login.html?save=error');
        exit();
    }
}
?>
