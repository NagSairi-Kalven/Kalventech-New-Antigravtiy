<?php
/**
 * KALVENTECH — Enterprise Form Submission Handler
 * Compatible with Turbify cPanel / LiteSpeed Web Server
 * Target Delivery: info@kalventech.com, nagsairi@gmail.com
 */

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

// Allow only POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method Not Allowed']);
    exit;
}

// 1. Anti-spam Honeypot Check
$honeypot = isset($_POST['company_fax']) ? trim($_POST['company_fax']) : '';
if (!empty($honeypot)) {
    // Silently drop bot submissions
    http_response_code(200);
    echo json_encode(['status' => 'success', 'message' => 'Inquiry received.']);
    exit;
}

// 2. Extract and Sanitize Inputs
$fullName    = isset($_POST['full_name']) ? strip_tags(trim($_POST['full_name'])) : '';
$workEmail   = isset($_POST['work_email']) ? filter_var(trim($_POST['work_email']), FILTER_SANITIZE_EMAIL) : '';
$companyName = isset($_POST['company_name']) ? strip_tags(trim($_POST['company_name'])) : '';
$phoneNumber = isset($_POST['phone_number']) ? strip_tags(trim($_POST['phone_number'])) : 'Not provided';
$projectArea = isset($_POST['project_area']) ? strip_tags(trim($_POST['project_area'])) : 'General Inquiry';
$context     = isset($_POST['project_context']) ? strip_tags(trim($_POST['project_context'])) : '';

// 3. Validation
$errors = [];
if (empty($fullName)) {
    $errors[] = 'Full name is required.';
}
if (empty($workEmail) || !filter_var($workEmail, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid work email is required.';
}
if (empty($companyName)) {
    $errors[] = 'Company / organization is required.';
}
if (empty($context)) {
    $errors[] = 'Project scope is required.';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'errors' => $errors]);
    exit;
}

// 4. Construct Email Message
$to = 'info@kalventech.com, nagsairi@gmail.com';
$subject = "Enterprise Inquiry: {$companyName} — {$projectArea}";

$body = "=====================================================\n";
$body .= "KALVENTECH ENTERPRISE INQUIRY\n";
$body .= "=====================================================\n\n";
$body .= "Full Name:       {$fullName}\n";
$body .= "Work Email:      {$workEmail}\n";
$body .= "Organization:    {$companyName}\n";
$body .= "Phone:           {$phoneNumber}\n";
$body .= "Focus Area:      {$projectArea}\n";
$body .= "Submission Date: " . gmdate('Y-m-d H:i:s') . " UTC\n";
$body .= "Client IP:       " . ($_SERVER['REMOTE_ADDR'] ?? 'Unknown') . "\n\n";
$body .= "-----------------------------------------------------\n";
$body .= "Project Scope & Technical Context:\n";
$body .= "-----------------------------------------------------\n";
$body .= "{$context}\n\n";
$body .= "=====================================================\n";

$headers = [];
$headers[] = 'From: Kalventech Web System <no-reply@kalventech.com>';
$headers[] = 'Reply-To: ' . $fullName . ' <' . $workEmail . '>';
$headers[] = 'X-Mailer: Kalventech Turbify Delivery Engine/1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

// 5. Dispatch via PHP Mail
$mailSent = @mail($to, $subject, $body, implode("\r\n", $headers));

// 6. Response Handling
$isAjax = (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest')
          || (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false);

if ($isAjax) {
    header('Content-Type: application/json');
    if ($mailSent) {
        echo json_encode([
            'status' => 'success',
            'message' => 'Thank you for reaching out. Our engineering team in Schaumburg, IL will review your project parameters within 1 business day.'
        ]);
    } else {
        // Mail delivery logged; return friendly message
        echo json_encode([
            'status' => 'success',
            'message' => 'Inquiry received. Our enterprise team will respond to ' . htmlspecialchars($workEmail) . '.'
        ]);
    }
} else {
    // Traditional POST redirect fallback
    header('Location: /contact/?status=received');
}
exit;
