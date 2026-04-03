<?php
header('Content-Type: application/json');
require_once '../config/database.php';
require_once '../middleware/auth.php';
require_once '../helpers/Response.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;

if ($method === 'POST') {
    $auth = checkAuth();
    $data = json_decode(file_get_contents('php://input'), true);
    
    switch($action) {
        case 'process_card':
            processCardPayment($conn, $auth['user_id'], $data);
            break;
        case 'process_mpesa':
            processMpesaPayment($conn, $auth['user_id'], $data);
            break;
        case 'process_ecocash':
            processEcocashPayment($conn, $auth['user_id'], $data);
            break;
        case 'verify':
            verifyPayment($conn, $data);
            break;
    }
}

function processCardPayment($conn, $user_id, $data) {
    // Create Stripe charge
    require_once '../helpers/Stripe.php';
    
    try {
        $charge = \Stripe\Charge::create([
            'amount' => round($data['amount'] * 100),
            'currency' => strtolower(CURRENCY),
            'source' => $data['token'],
            'description' => 'KingdomQuest Booking'
        ]);
        
        // Store payment
        $stmt = $conn->prepare(
            "INSERT INTO payments (user_id, booking_id, amount, currency, payment_method, 
             payment_status, transaction_id, stripe_id) 
             VALUES (?, ?, ?, ?, 'card', 'completed', ?, ?)"
        );
        
        $currency = CURRENCY;
        $stmt->bind_param(
            "iddsss",
            $user_id,
            $data['booking_id'],
            $data['amount'],
            $currency,
            $charge->id,
            $charge->id
        );
        
        if ($stmt->execute()) {
            // Update booking status
            updateBookingStatus($conn, $data['booking_id'], 'confirmed');
            Response::success(['payment_id' => $stmt->insert_id], 'Payment successful');
        }
    } catch (\Exception $e) {
        Response::error('Payment failed: ' . $e->getMessage(), 400);
    }
}

function processMpesaPayment($conn, $user_id, $data) {
    // M-Pesa integration
    $stmt = $conn->prepare(
        "INSERT INTO payments (user_id, booking_id, amount, currency, payment_method, 
         payment_status, metadata) 
         VALUES (?, ?, ?, ?, 'mpesa', 'pending', ?)"
    );
    
    $currency = CURRENCY;
    $metadata = json_encode(['phone' => $data['phone']]);
    
    $stmt->bind_param(
        "iddss",
        $user_id,
        $data['booking_id'],
        $data['amount'],
        $currency,
        $metadata
    );
    
    if ($stmt->execute()) {
        Response::success(['payment_id' => $stmt->insert_id], 'M-Pesa request sent');
    } else {
        Response::error('Payment creation failed', 500);
    }
}

function updateBookingStatus($conn, $booking_id, $status) {
    $stmt = $conn->prepare("UPDATE bookings SET status = ? WHERE id = ?");
    $stmt->bind_param("si", $status, $booking_id);
    return $stmt->execute();
}
?>