<?php
header('Content-Type: application/json');
require_once '../config/database.php';
require_once '../middleware/auth.php';
require_once '../helpers/Response.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;

if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    switch($data['action'] ?? null) {
        case 'signup':
            signup($conn, $data);
            break;
        case 'login':
            login($conn, $data);
            break;
        case 'logout':
            logout($data);
            break;
        default:
            Response::error('Invalid action', 400);
    }
}

function signup($conn, $data) {
    // Validate input
    if (empty($data['email']) || empty($data['password']) || empty($data['fullName'])) {
        return Response::error('Missing required fields', 400);
    }
    
    // Check if email exists
    $check = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $check->bind_param("s", $data['email']);
    $check->execute();
    
    if ($check->get_result()->num_rows > 0) {
        return Response::error('Email already registered', 409);
    }
    
    // Hash password
    $hashed = password_hash($data['password'], PASSWORD_BCRYPT);
    
    // Insert user
    $stmt = $conn->prepare(
        "INSERT INTO users (email, username, password_hash, full_name, phone, country, dob, gender, language) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    
    $username = explode('@', $data['email'])[0];
    $stmt->bind_param(
        "sssssssss",
        $data['email'],
        $username,
        $hashed,
        $data['fullName'],
        $data['phone'] ?? null,
        $data['country'],
        $data['dob'],
        $data['gender'],
        $data['language']
    );
    
    if ($stmt->execute()) {
        $user_id = $stmt->insert_id;
        $token = generateJWT($user_id, $data['email']);
        Response::success(['token' => $token, 'user_id' => $user_id], 'Account created successfully');
    } else {
        Response::error('Registration failed', 500);
    }
    
    $stmt->close();
}

function login($conn, $data) {
    if (empty($data['identifier']) || empty($data['password'])) {
        return Response::error('Email/username and password required', 400);
    }
    
    // Find user
    $stmt = $conn->prepare(
        "SELECT id, email, password_hash FROM users WHERE email = ? OR username = ? LIMIT 1"
    );
    $stmt->bind_param("ss", $data['identifier'], $data['identifier']);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        return Response::error('Invalid credentials', 401);
    }
    
    $user = $result->fetch_assoc();
    
    // Verify password
    if (!password_verify($data['password'], $user['password_hash'])) {
        return Response::error('Invalid credentials', 401);
    }
    
    // Update last login
    $updateStmt = $conn->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
    $updateStmt->bind_param("i", $user['id']);
    $updateStmt->execute();
    
    // Generate token
    $token = generateJWT($user['id'], $user['email']);
    
    Response::success(
        ['token' => $token, 'user_id' => $user['id'], 'email' => $user['email']],
        'Login successful'
    );
    
    $stmt->close();
}

function logout($data) {
    // Token is invalidated on client side (remove from localStorage)
    Response::success([], 'Logged out successfully');
}
?>