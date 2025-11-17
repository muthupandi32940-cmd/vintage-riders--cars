<?php
include 'db_connect.php';
// Get JSON input
$data = json_decode(file_get_contents('php://input'), true);
if ($data && isset($data['name'], $data['email'], $data['message'])) {
    $name = mysqli_real_escape_string($db, $data['name']);
    $email = mysqli_real_escape_string($db, $data['email']);
    $message = mysqli_real_escape_string($db, $data['message']);
    $sql = "INSERT INTO contactmessage (`name`, `email`, `message`) VALUES ('$name', '$email', '$message')";
    if (mysqli_query($db, $sql)) {
        http_response_code(200);
        echo json_encode(['status' => 'success']);
    } else {
        http_response_code(500);
        echo json_encode(['status' => 'error', 'error' => mysqli_error($db)]);
    }
} else {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'error' => 'Invalid input']);
}
?>
