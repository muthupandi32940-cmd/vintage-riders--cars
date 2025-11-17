<?php
include 'db_connect.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = isset($_POST['name']) ? $_POST['name'] : 'NULL';
    $email = isset($_POST['email']) ? $_POST['email'] : 'NULL';
    $phone = isset($_POST['phone']) ? $_POST['phone'] : 'NULL';
    $altphone = isset($_POST['altphone']) ? $_POST['altphone'] : 'NULL';
    $address = isset($_POST['address']) ? $_POST['address'] : 'NULL';
    echo "<pre>POST Data:\n";
    print_r($_POST);
    echo "\nSQL Query:\n";
    $sql = "INSERT INTO `registered form` (`name`, `email`, `phone`, `altphone`, `address`) VALUES ('$name', '$email', '$phone', '$altphone', '$address')";
    echo $sql;
    echo "\nDB Error:\n";
    if (!mysqli_query($db, $sql)) {
        echo mysqli_error($db);
    } else {
        echo "Success!";
    }
}
?>
