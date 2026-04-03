<?php
function checkAuth() {
    $headers = getallheaders();
    $token = $headers['Authorization'] ?? null;
    
    if (!$token) {
        http_response_code(401);
        die(json_encode(['success' => false, 'message' => 'No token provided']));
    }
    
    // Remove "Bearer " prefix
    $token = str_replace('Bearer ', '', $token);
    
    // Decode JWT (simple implementation)
    $parts = explode('.', $token);
    if (count($parts) !== 3) {
        http_response_code(401);
        die(json_encode(['success' => false, 'message' => 'Invalid token']));
    }
    
    $payload = json_decode(base64_decode($parts[1]), true);
    
    if (!$payload || ($payload['exp'] ?? 0) < time()) {
        http_response_code(401);
        die(json_encode(['success' => false, 'message' => 'Token expired']));
    }
    
    return $payload;
}

function generateJWT($user_id, $email) {
    $header = base64_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $payload = base64_encode(json_encode([
        'user_id' => $user_id,
        'email' => $email,
        'iat' => time(),
        'exp' => time() + JWT_EXPIRY
    ]));
    $signature = base64_encode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    
    return "$header.$payload.$signature";
}
?>