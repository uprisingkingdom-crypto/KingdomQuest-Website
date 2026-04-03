<?php
header('Content-Type: application/json');
require_once '../config/database.php';
require_once '../middleware/auth.php';
require_once '../helpers/Response.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;

if ($method === 'POST') {
    $auth = checkAuth();
    
    switch($action) {
        case 'create':
            createProperty($conn, $auth['user_id'], $_POST, $_FILES);
            break;
        case 'update':
            updateProperty($conn, $auth['user_id'], $_POST);
            break;
        case 'delete':
            deleteProperty($conn, $auth['user_id'], $_POST);
            break;
    }
} elseif ($method === 'GET') {
    switch($action) {
        case 'list':
            listProperties($conn);
            break;
        case 'detail':
            getPropertyDetail($conn, $_GET['id']);
            break;
        case 'by_owner':
            $auth = checkAuth();
            getOwnerProperties($conn, $auth['user_id']);
            break;
    }
}

function createProperty($conn, $user_id, $data, $files) {
    $stmt = $conn->prepare(
        "INSERT INTO properties (user_id, title, description, location, latitude, longitude, 
         price_per_night, property_type, rooms, beds, bathrooms, max_guests, amenities) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    
    $amenities = json_encode($data['amenities'] ?? []);
    
    $stmt->bind_param(
        "issdddsiiiiis",
        $user_id,
        $data['title'],
        $data['description'],
        $data['location'],
        $data['latitude'],
        $data['longitude'],
        $data['price_per_night'],
        $data['property_type'],
        $data['rooms'],
        $data['beds'],
        $data['bathrooms'],
        $data['max_guests'],
        $amenities
    );
    
    if ($stmt->execute()) {
        Response::success(['property_id' => $stmt->insert_id], 'Property created');
    } else {
        Response::error('Creation failed', 500);
    }
}

function listProperties($conn, $filters = []) {
    $query = "SELECT * FROM properties WHERE is_available = 1";
    
    if (!empty($filters['search'])) {
        $query .= " AND (title LIKE '%{$filters['search']}%' OR location LIKE '%{$filters['search']}%')";
    }
    
    if (!empty($filters['min_price'])) {
        $query .= " AND price_per_night >= {$filters['min_price']}";
    }
    
    if (!empty($filters['max_price'])) {
        $query .= " AND price_per_night <= {$filters['max_price']}";
    }
    
    $query .= " ORDER BY created_at DESC LIMIT " . (ITEMS_PER_PAGE);
    
    $result = $conn->query($query);
    $properties = [];
    
    while ($row = $result->fetch_assoc()) {
        $properties[] = $row;
    }
    
    Response::success($properties, 'Properties retrieved');
}

function getPropertyDetail($conn, $id) {
    $stmt = $conn->prepare("SELECT * FROM properties WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        return Response::error('Property not found', 404);
    }
    
    Response::success($result->fetch_assoc());
}

function getOwnerProperties($conn, $user_id) {
    $stmt = $conn->prepare("SELECT * FROM properties WHERE user_id = ? ORDER BY created_at DESC");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $properties = [];
    while ($row = $result->fetch_assoc()) {
        $properties[] = $row;
    }
    
    Response::success($properties);
}
?>