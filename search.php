<?php
// File: backend/api/search.php

header('Content-Type: application/json');
require_once '../config/database.php';
require_once '../helpers/Response.php';

$action = $_GET['action'] ?? 'search';

switch($action) {
    case 'search':
        advancedSearch($conn);
        break;
    case 'filters':
        getAvailableFilters($conn);
        break;
    case 'autocomplete':
        autocomplete($conn);
        break;
    case 'recommendations':
        getRecommendations($conn);
        break;
}

function advancedSearch($conn) {
    $filters = [
        'search' => $_GET['q'] ?? '',
        'location' => $_GET['location'] ?? '',
        'min_price' => floatval($_GET['min_price'] ?? 0),
        'max_price' => floatval($_GET['max_price'] ?? 999999),
        'property_type' => $_GET['type'] ?? '',
        'amenities' => isset($_GET['amenities']) ? explode(',', $_GET['amenities']) : [],
        'rating_min' => floatval($_GET['rating'] ?? 0),
        'guests' => intval($_GET['guests'] ?? 1),
        'check_in' => $_GET['check_in'] ?? '',
        'check_out' => $_GET['check_out'] ?? '',
        'sort' => $_GET['sort'] ?? 'relevance',
        'page' => intval($_GET['page'] ?? 1)
    ];
    
    $query = buildSearchQuery($filters);
    $limit = 20;
    $offset = ($filters['page'] - 1) * $limit;
    
    // Get total count
    $countQuery = preg_replace('/LIMIT.*/', '', $query);
    $countResult = $conn->query("SELECT COUNT(DISTINCT p.id) as total FROM ($countQuery) as subquery");
    $totalCount = $countResult->fetch_assoc()['total'];
    
    // Add pagination
    $query .= " LIMIT $limit OFFSET $offset";
    
    $result = $conn->query($query);
    $properties = [];
    
    while ($row = $result->fetch_assoc()) {
        $properties[] = $row;
    }
    
    Response::success([
        'results' => $properties,
        'total' => $totalCount,
        'pages' => ceil($totalCount / $limit),
        'current_page' => $filters['page'],
        'filters_applied' => array_filter($filters, function($v) { 
            return $v !== '' && $v !== 0 && !empty($v); 
        })
    ]);
}

function buildSearchQuery($filters) {
    $where = ["p.is_available = 1"];
    
    // Full text search
    if (!empty($filters['search'])) {
        $search = $filters['search'];
        $where[] = "(p.title LIKE '%$search%' OR p.description LIKE '%$search%' OR p.location LIKE '%$search%')";
    }
    
    // Location filter
    if (!empty($filters['location'])) {
        $location = $filters['location'];
        $where[] = "p.location LIKE '%$location%'";
    }
    
    // Price range
    if ($filters['min_price'] > 0) {
        $where[] = "p.price_per_night >= {$filters['min_price']}";
    }
    if ($filters['max_price'] < 999999) {
        $where[] = "p.price_per_night <= {$filters['max_price']}";
    }
    
    // Property type
    if (!empty($filters['property_type'])) {
        $type = $filters['property_type'];
        $where[] = "p.property_type = '$type'";
    }
    
    // Rating filter
    if ($filters['rating_min'] > 0) {
        $where[] = "p.rating >= {$filters['rating_min']}";
    }
    
    // Guest capacity
    if ($filters['guests'] > 1) {
        $where[] = "p.max_guests >= {$filters['guests']}";
    }
    
    // Amenities filter
    if (!empty($filters['amenities'])) {
        $amenitiesCondition = "";
        foreach ($filters['amenities'] as $amenity) {
            $amenitiesCondition .= " AND JSON_CONTAINS(p.amenities, '\"$amenity\"')";
        }
        $where[] = "1=1 $amenitiesCondition";
    }
    
    // Availability filter
    if (!empty($filters['check_in']) && !empty($filters['check_out'])) {
        $checkIn = $filters['check_in'];
        $checkOut = $filters['check_out'];
        $where[] = "p.id NOT IN (
            SELECT property_id FROM bookings 
            WHERE status IN ('confirmed', 'pending')
            AND NOT (check_out <= '$checkIn' OR check_in >= '$checkOut')
        )";
    }
    
    $whereClause = implode(" AND ", $where);
    
    // Build main query
    $query = "SELECT p.*, u.full_name, COUNT(r.id) as review_count, AVG(r.rating) as avg_rating
              FROM properties p
              LEFT JOIN users u ON p.user_id = u.id
              LEFT JOIN reviews r ON p.id = r.property_id
              WHERE $whereClause
              GROUP BY p.id";
    
    // Sorting
    switch($filters['sort']) {
        case 'price_low':
            $query .= " ORDER BY p.price_per_night ASC";
            break;
        case 'price_high':
            $query .= " ORDER BY p.price_per_night DESC";
            break;
        case 'rating':
            $query .= " ORDER BY p.rating DESC";
            break;
        case 'newest':
            $query .= " ORDER BY p.created_at DESC";
            break;
        case 'relevance':
        default:
            $query .= " ORDER BY p.rating DESC, p.review_count DESC";
    }
    
    return $query;
}

function getAvailableFilters($conn) {
    $filters = [];
    
    // Price range
    $priceResult = $conn->query("SELECT MIN(price_per_night) as min, MAX(price_per_night) as max FROM properties");
    $priceData = $priceResult->fetch_assoc();
    $filters['price_range'] = [
        'min' => intval($priceData['min']),
        'max' => intval($priceData['max'])
    ];
    
    // Property types
    $typeResult = $conn->query("SELECT DISTINCT property_type FROM properties ORDER BY property_type");
    $filters['property_types'] = [];
    while ($row = $typeResult->fetch_assoc()) {
        $filters['property_types'][] = $row['property_type'];
    }
    
    // Popular amenities
    $amenitiesResult = $conn->query("SELECT DISTINCT JSON_EXTRACT(amenities, '$[*]') as amenity FROM properties WHERE amenities IS NOT NULL");
    $filters['popular_amenities'] = [];
    while ($row = $amenitiesResult->fetch_assoc()) {
        $amenities = json_decode($row['amenity']);
        if ($amenities) {
            $filters['popular_amenities'] = array_merge($filters['popular_amenities'], $amenities);
        }
    }
    $filters['popular_amenities'] = array_unique($filters['popular_amenities']);
    
    // Locations
    $locResult = $conn->query("SELECT DISTINCT location FROM properties ORDER BY location LIMIT 50");
    $filters['locations'] = [];
    while ($row = $locResult->fetch_assoc()) {
        $filters['locations'][] = $row['location'];
    }
    
    Response::success($filters);
}

function autocomplete($conn) {
    $term = $_GET['term'] ?? '';
    
    if (strlen($term) < 2) {
        return Response::success([]);
    }
    
    $stmt = $conn->prepare(
        "SELECT DISTINCT location FROM properties 
         WHERE location LIKE ? 
         ORDER BY location 
         LIMIT 10"
    );
    
    $searchTerm = $term . '%';
    $stmt->bind_param("s", $searchTerm);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $suggestions = [];
    while ($row = $result->fetch_assoc()) {
        $suggestions[] = $row['location'];
    }
    
    Response::success($suggestions);
}

function getRecommendations($conn) {
    $user_id = $_GET['user_id'] ?? null;
    $limit = 8;
    
    if (!$user_id) {
        // Return trending properties
        $query = "SELECT * FROM properties 
                  WHERE is_available = 1
                  ORDER BY rating DESC, review_count DESC
                  LIMIT $limit";
    } else {
        // Return personalized recommendations
        // Based on user's booking history
        $query = "SELECT DISTINCT p.* FROM properties p
                  WHERE p.is_available = 1
                  AND p.id NOT IN (
                    SELECT property_id FROM bookings WHERE user_id = $user_id
                  )
                  AND p.property_type IN (
                    SELECT DISTINCT pr.property_type 
                    FROM properties pr
                    INNER JOIN bookings b ON pr.id = b.property_id
                    WHERE b.user_id = $user_id
                  )
                  ORDER BY p.rating DESC
                  LIMIT $limit";
    }
    
    $result = $conn->query($query);
    $recommendations = [];
    
    while ($row = $result->fetch_assoc()) {
        $recommendations[] = $row;
    }
    
    Response::success($recommendations);
}
?>