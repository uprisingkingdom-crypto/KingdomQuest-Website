<?php
// File: backend/api/admin/dashboard.php
header('Content-Type: application/json');
require_once '../../config/database.php';
require_once '../../middleware/auth.php';
require_once '../../helpers/Response.php';

$auth = checkAuth();

// Verify admin role
$stmt = $conn->prepare("SELECT role FROM users WHERE id = ?");
$stmt->bind_param("i", $auth['user_id']);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();

if ($user['role'] !== 'admin') {
    return Response::error('Admin access required', 403);
}

$action = $_GET['action'] ?? null;

switch($action) {
    case 'stats':
        getDashboardStats($conn);
        break;
    case 'users':
        listUsers($conn);
        break;
    case 'properties':
        listAllProperties($conn);
        break;
    case 'bookings':
        listAllBookings($conn);
        break;
    case 'payments':
        listAllPayments($conn);
        break;
    case 'reports':
        generateReports($conn);
        break;
    case 'user_detail':
        getUserDetail($conn, $_GET['id']);
        break;
    case 'ban_user':
        banUser($conn, $_POST['user_id']);
        break;
    case 'approve_property':
        approveProperty($conn, $_POST['property_id']);
        break;
}

function getDashboardStats($conn) {
    $stats = [];
    
    // Total Users
    $stats['total_users'] = $conn->query("SELECT COUNT(*) as count FROM users")->fetch_assoc()['count'];
    
    // Active Properties
    $stats['active_properties'] = $conn->query("SELECT COUNT(*) as count FROM properties WHERE status = 'active'")->fetch_assoc()['count'];
    
    // Total Revenue
    $revenue = $conn->query("SELECT SUM(amount) as total FROM payments WHERE payment_status = 'completed'")->fetch_assoc();
    $stats['total_revenue'] = $revenue['total'] ?? 0;
    
    // Pending Bookings
    $stats['pending_bookings'] = $conn->query("SELECT COUNT(*) as count FROM bookings WHERE status = 'pending'")->fetch_assoc()['count'];
    
    // Monthly Revenue (Chart Data)
    $monthlyRevenue = [];
    $result = $conn->query(
        "SELECT MONTH(created_at) as month, SUM(amount) as total 
         FROM payments 
         WHERE YEAR(created_at) = YEAR(NOW()) AND payment_status = 'completed'
         GROUP BY MONTH(created_at)
         ORDER BY month"
    );
    
    while ($row = $result->fetch_assoc()) {
        $monthlyRevenue[] = [
            'month' => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][$row['month'] - 1],
            'revenue' => $row['total']
        ];
    }
    $stats['monthly_revenue'] = $monthlyRevenue;
    
    // Top Properties
    $topProps = [];
    $result = $conn->query(
        "SELECT p.*, COUNT(b.id) as booking_count 
         FROM properties p 
         LEFT JOIN bookings b ON p.id = b.property_id 
         GROUP BY p.id 
         ORDER BY booking_count DESC 
         LIMIT 5"
    );
    
    while ($row = $result->fetch_assoc()) {
        $topProps[] = $row;
    }
    $stats['top_properties'] = $topProps;
    
    Response::success($stats);
}

function listUsers($conn) {
    $page = $_GET['page'] ?? 1;
    $limit = 20;
    $offset = ($page - 1) * $limit;
    
    $result = $conn->query(
        "SELECT id, email, full_name, role, is_verified, is_active, created_at, last_login 
         FROM users 
         ORDER BY created_at DESC 
         LIMIT $limit OFFSET $offset"
    );
    
    $users = [];
    while ($row = $result->fetch_assoc()) {
        $users[] = $row;
    }
    
    $totalCount = $conn->query("SELECT COUNT(*) as count FROM users")->fetch_assoc()['count'];
    
    Response::success([
        'users' => $users,
        'total' => $totalCount,
        'pages' => ceil($totalCount / $limit)
    ]);
}

function listAllProperties($conn) {
    $page = $_GET['page'] ?? 1;
    $status = $_GET['status'] ?? 'all';
    $limit = 15;
    $offset = ($page - 1) * $limit;
    
    $where = "1=1";
    if ($status !== 'all') {
        $where = "status = '$status'";
    }
    
    $result = $conn->query(
        "SELECT p.*, u.full_name, COUNT(b.id) as total_bookings 
         FROM properties p 
         LEFT JOIN users u ON p.user_id = u.id 
         LEFT JOIN bookings b ON p.id = b.property_id 
         WHERE $where
         GROUP BY p.id
         ORDER BY p.created_at DESC 
         LIMIT $limit OFFSET $offset"
    );
    
    $properties = [];
    while ($row = $result->fetch_assoc()) {
        $properties[] = $row;
    }
    
    Response::success($properties);
}

function listAllBookings($conn) {
    $status = $_GET['status'] ?? 'all';
    $where = $status !== 'all' ? "WHERE b.status = '$status'" : "";
    
    $result = $conn->query(
        "SELECT b.*, p.title, u.full_name, u.email 
         FROM bookings b 
         LEFT JOIN properties p ON b.property_id = p.id 
         LEFT JOIN users u ON b.user_id = u.id 
         $where
         ORDER BY b.created_at DESC 
         LIMIT 50"
    );
    
    $bookings = [];
    while ($row = $result->fetch_assoc()) {
        $bookings[] = $row;
    }
    
    Response::success($bookings);
}

function listAllPayments($conn) {
    $result = $conn->query(
        "SELECT p.*, u.email, b.id as booking_id 
         FROM payments p 
         LEFT JOIN users u ON p.user_id = u.id 
         LEFT JOIN bookings b ON p.booking_id = b.id 
         ORDER BY p.created_at DESC 
         LIMIT 100"
    );
    
    $payments = [];
    while ($row = $result->fetch_assoc()) {
        $payments[] = $row;
    }
    
    Response::success($payments);
}

function generateReports($conn) {
    $type = $_GET['report_type'] ?? 'revenue';
    
    switch($type) {
        case 'revenue':
            $query = "SELECT DATE(created_at) as date, SUM(amount) as total 
                      FROM payments 
                      WHERE payment_status = 'completed'
                      GROUP BY DATE(created_at)";
            break;
        case 'bookings':
            $query = "SELECT DATE(created_at) as date, COUNT(*) as total 
                      FROM bookings 
                      GROUP BY DATE(created_at)";
            break;
        case 'users':
            $query = "SELECT DATE(created_at) as date, COUNT(*) as total 
                      FROM users 
                      GROUP BY DATE(created_at)";
            break;
    }
    
    $result = $conn->query($query);
    $data = [];
    
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    
    Response::success($data);
}

function getUserDetail($conn, $user_id) {
    $stmt = $conn->prepare(
        "SELECT u.*, 
         COUNT(DISTINCT b.id) as total_bookings,
         SUM(b.total_price) as total_spent
         FROM users u 
         LEFT JOIN bookings b ON u.id = b.user_id 
         WHERE u.id = ?
         GROUP BY u.id"
    );
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    
    $user = $stmt->get_result()->fetch_assoc();
    
    if (!$user) {
        return Response::error('User not found', 404);
    }
    
    Response::success($user);
}

function banUser($conn, $user_id) {
    $stmt = $conn->prepare("UPDATE users SET is_active = FALSE WHERE id = ?");
    $stmt->bind_param("i", $user_id);
    
    if ($stmt->execute()) {
        Response::success([], 'User banned successfully');
    } else {
        Response::error('Failed to ban user', 500);
    }
}

function approveProperty($conn, $property_id) {
    $stmt = $conn->prepare("UPDATE properties SET status = 'active' WHERE id = ?");
    $stmt->bind_param("i", $property_id);
    
    if ($stmt->execute()) {
        Response::success([], 'Property approved');
    } else {
        Response::error('Approval failed', 500);
    }
}
?>