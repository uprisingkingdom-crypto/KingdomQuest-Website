<?php
// API Constants
define('API_URL', 'http://localhost/KingdomQuest-Website/backend');
define('FRONTEND_URL', 'http://localhost/KingdomQuest-Website');

// Payment Keys (Replace with real ones)
define('STRIPE_PUBLIC_KEY', 'pk_test_...');
define('STRIPE_SECRET_KEY', 'sk_test_...');
define('MPESA_CONSUMER_KEY', 'your_mpesa_key');
define('MPESA_CONSUMER_SECRET', 'your_mpesa_secret');

// Email Configuration
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USER', 'your_email@gmail.com');
define('SMTP_PASS', 'your_app_password');

// JWT Secret
define('JWT_SECRET', 'your_super_secret_key_change_this');
define('JWT_EXPIRY', 86400 * 30); // 30 days

// Pagination
define('ITEMS_PER_PAGE', 20);

// Upload Settings
define('MAX_FILE_SIZE', 5 * 1024 * 1024); // 5MB
define('ALLOWED_EXTENSIONS', ['jpg', 'jpeg', 'png', 'gif', 'pdf']);
define('UPLOAD_PATH', __DIR__ . '/../uploads/');

// Currency
define('CURRENCY', 'LSL');
?>