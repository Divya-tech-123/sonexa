<?php
// backend/api/upload_content.php
require_once '../config.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->title) && !empty($data->type) && isset($data->creator_id)) {
    $query = "INSERT INTO content (title, type, creator_id, price, description, audio_url, content_text, is_premium, image_url) 
              VALUES (:title, :type, :creator_id, :price, :description, :audio_url, :content_text, :is_premium, :image_url)";
    
    $stmt = $conn->prepare($query);

    $is_premium = ($data->price > 0) ? 1 : 0;
    
    // Default image if none provided
    $default_image = "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1000&auto=format&fit=crop";
    $image_url = !empty($data->imageUrl) ? $data->imageUrl : $default_image;

    $stmt->bindParam(':title', $data->title);
    $stmt->bindParam(':type', $data->type);
    $stmt->bindParam(':creator_id', $data->creator_id);
    $stmt->bindParam(':price', $data->price);
    $stmt->bindParam(':description', $data->description);
    $stmt->bindParam(':audio_url', $data->audio_url);
    $stmt->bindParam(':content_text', $data->content_text);
    $stmt->bindParam(':is_premium', $is_premium);
    $stmt->bindParam(':image_url', $image_url);

    if($stmt->execute()) {
        http_response_code(201);
        echo json_encode(["message" => "Content uploaded successfully."]);
    } else {
        http_response_code(503);
        echo json_encode(["message" => "Unable to upload content."]);
    }
} else {
    http_response_code(400);
    echo json_encode(["message" => "Incomplete data."]);
}
?>
