<?php
// backend/api/register.php
require_once '../config.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->name) && !empty($data->email) && !empty($data->password)) {
    try {
        $query = "INSERT INTO users (name, email, password) VALUES (:name, :email, :password)";
        $stmt = $conn->prepare($query);

        $hashed_password = password_hash($data->password, PASSWORD_BCRYPT);

        $stmt->bindParam(':name', $data->name);
        $stmt->bindParam(':email', $data->email);
        $stmt->bindParam(':password', $hashed_password);

        if($stmt->execute()) {
            http_response_code(201);
            echo json_encode(["message" => "User registered successfully.", "user_id" => $conn->lastInsertId()]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to register user."]);
        }
    } catch (Exception $e) {
        http_response_code(400);
        echo json_encode(["message" => "Email already exists or invalid data.", "error" => $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["message" => "Incomplete data."]);
}
?>
