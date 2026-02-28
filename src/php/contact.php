<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "config.php";

// Get JSON data from React
$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data['name']);
$email = trim($data['email']);
$message = trim($data['message']);

// Insert into database
$stmt = $conn->prepare("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $name, $email, $message);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "Message sent successfully!"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Failed to send message!"
    ]);
}

$stmt->close();
$conn->close();
?>