<?php
// backend/api/get_content.php
require_once '../config.php';

$query = "SELECT c.*, u.name as creator_name 
          FROM content c 
          LEFT JOIN users u ON c.creator_id = u.id 
          ORDER BY c.created_at DESC";

$stmt = $conn->prepare($query);
$stmt->execute();

$contents = [];
while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    // Map database snake_case to frontend camelCase
    $item = $row;
    $item['imageUrl'] = $row['image_url'] ?? null;
    $item['isPremium'] = (bool)$row['is_premium'];
    $contents[] = $item;
}

http_response_code(200);
echo json_encode($contents);
?>
