<?php
// backend/api/purchase.php
require_once '../config.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->user_id) && !empty($data->content_id)) {
    try {
        $query = "INSERT INTO purchases (user_id, content_id) VALUES (:user_id, :content_id)";
        $stmt = $conn->prepare($query);

        $stmt->bindParam(':user_id', $data->user_id);
        $stmt->bindParam(':content_id', $data->content_id);

        if($stmt->execute()) {
            http_response_code(201);
            echo json_encode(["message" => "Purchase recorded successfully."]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to complete purchase."]);
        }
    } catch (Exception $e) {
        http_response_code(400);
        echo json_encode(["message" => "Purchase already exists or invalid data.", "error" => $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["message" => "Incomplete data."]);
}
?>
