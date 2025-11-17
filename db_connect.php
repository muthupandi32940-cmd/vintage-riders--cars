<?php
// This script creates the 'vintageriders' database if it does not exist, then connects to it.

// Connect to MySQL server (no database yet)
$db = mysqli_connect('localhost', 'root', '');
if (!$db) {
    die('Connection failed: ' . mysqli_connect_error());
}

// Create database if not exists
$sql = "CREATE DATABASE IF NOT EXISTS vintageriders";
if (!mysqli_query($db, $sql)) {
    die('Error creating database: ' . mysqli_error($db));
}

// Connect to the 'vintageriders' database
mysqli_select_db($db, 'vintageriders');
if (mysqli_error($db)) {
    die('Database selection failed: ' . mysqli_error($db));
}
?>
