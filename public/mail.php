<?php
/**
 * KALVENTECH — Enterprise Form Submission Handler
 * Compatible with Turbify cPanel / LiteSpeed Web Server
 * Target Delivery: info@kalventech.com, nagsairi@gmail.com
 * Visitor Auto-Reply: Intent-tailored confirmation email
 */

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

// Allow only POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: application/json');
    echo json_encode(['status' => 'error', 'message' => 'Method Not Allowed']);
    exit;
}

// 1. Anti-spam Honeypot Check
$honeypot = isset($_POST['company_fax']) ? trim($_POST['company_fax']) : '';
if (!empty($honeypot)) {
    http_response_code(200);
    header('Content-Type: application/json');
    echo json_encode(['status' => 'success', 'message' => 'Inquiry received.']);
    exit;
}

// Helpers
function clean_header_value(string $value): string {
    return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
}

function esc_html(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function encode_mime_subject(string $subject): string {
    return '=?UTF-8?B?' . base64_encode($subject) . '?=';
}

function build_multipart_message(string $boundary, string $textBody, string $htmlBody): string {
    $msg  = "--{$boundary}\r\n";
    $msg .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $msg .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $msg .= $textBody . "\r\n";
    $msg .= "--{$boundary}\r\n";
    $msg .= "Content-Type: text/html; charset=UTF-8\r\n";
    $msg .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $msg .= $htmlBody . "\r\n";
    $msg .= "--{$boundary}--\r\n";
    return $msg;
}

// 2. Extract and Sanitize Inputs
$fullName    = isset($_POST['full_name']) ? strip_tags(trim($_POST['full_name'])) : '';
$workEmail   = isset($_POST['work_email']) ? filter_var(trim($_POST['work_email']), FILTER_SANITIZE_EMAIL) : '';
$companyName = isset($_POST['company_name']) ? strip_tags(trim($_POST['company_name'])) : '';
$phoneNumber = isset($_POST['phone_number']) ? strip_tags(trim($_POST['phone_number'])) : '';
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
    header('Content-Type: application/json');
    echo json_encode(['status' => 'error', 'errors' => $errors]);
    exit;
}

// 4. Prepare Metadata & Safe Values
$to          = 'info@kalventech.com, nagsairi@gmail.com';
$safeName    = clean_header_value($fullName);
$safeEmail   = clean_header_value($workEmail);
$safeCompany = clean_header_value($companyName);
$safeArea    = clean_header_value($projectArea);
$subject     = "New Inquiry: {$safeCompany} — {$safeArea}";

$nameParts    = preg_split('/\s+/', trim($fullName));
$firstName    = !empty($nameParts[0]) ? $nameParts[0] : $fullName;
$submittedUtc = gmdate('M j, Y · H:i') . ' UTC';
$clientIp     = $_SERVER['REMOTE_ADDR'] ?? 'Unknown';
$replySubject = rawurlencode("Re: Your KalvenTech Inquiry — {$safeArea}");
$replyHref    = "mailto:{$safeEmail}?subject={$replySubject}";

// Escaped HTML values
$hName      = esc_html($fullName);
$hFirstName = esc_html($firstName);
$hEmail     = esc_html($workEmail);
$hCompany   = esc_html($companyName);
$hPhone     = esc_html($phoneNumber);
$hArea      = esc_html($projectArea);
$hContext   = nl2br(esc_html($context));
$hDate      = esc_html($submittedUtc);
$hIp        = esc_html($clientIp);
$hReply     = esc_html($replyHref);

$phoneRowHtml = '';
if ($phoneNumber !== '' && strtolower($phoneNumber) !== 'not provided') {
    $phoneRowHtml = '
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;width:150px;font-size:13px;font-weight:600;color:#64748B;vertical-align:top;">Phone</td>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;vertical-align:top;">' . $hPhone . '</td>
                </tr>';
}

// 5. Build Internal Notification Email (Plain Text + Modern HTML)
$boundary = 'kt_int_' . bin2hex(random_bytes(12));

$textBody  = "New Website Inquiry — KalvenTech\n\n";
$textBody .= "Full Name:    {$fullName}\n";
$textBody .= "Work Email:   {$workEmail}\n";
$textBody .= "Organization: {$companyName}\n";
if ($phoneNumber !== '' && strtolower($phoneNumber) !== 'not provided') {
    $textBody .= "Phone:        {$phoneNumber}\n";
}
$textBody .= "Focus Area:   {$projectArea}\n";
$textBody .= "Submitted:    {$submittedUtc}\n";
$textBody .= "Client IP:    {$clientIp}\n\n";
$textBody .= "Project Scope & Context:\n";
$textBody .= "{$context}\n\n";
$textBody .= "—\nKalven Technologies, Inc. · Schaumburg, IL\n";

$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Website Inquiry — KalvenTech</title>
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F1F5F9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 8px 24px rgba(0,22,69,0.06);">
          <tr>
            <td style="background-color:#001645;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <img src="https://kalventech.com/v04/kalven-logo-light.png" alt="KalvenTech" width="132" height="55" style="display:block;border:0;outline:none;text-decoration:none;height:42px;width:auto;color:#FFFFFF;font-size:20px;font-weight:700;" />
                    <div style="margin-top:8px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#93C5FD;font-weight:600;">New Website Inquiry</div>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;background-color:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.38);color:#E0F2FE;font-size:11px;font-weight:600;padding:6px 12px;border-radius:999px;white-space:nowrap;">{$hArea}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 32px 8px 32px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#001E5F;margin-bottom:12px;">Contact Details</div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;width:150px;font-size:13px;font-weight:600;color:#64748B;vertical-align:top;">Full Name</td>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:600;color:#0F172A;vertical-align:top;">{$hName}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;width:150px;font-size:13px;font-weight:600;color:#64748B;vertical-align:top;">Work Email</td>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;vertical-align:top;">
                    <a href="mailto:{$hEmail}" style="color:#001E5F;text-decoration:none;font-weight:600;">{$hEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;width:150px;font-size:13px;font-weight:600;color:#64748B;vertical-align:top;">Organization</td>
                  <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;vertical-align:top;">{$hCompany}</td>
                </tr>{$phoneRowHtml}
                <tr>
                  <td style="padding:10px 0;width:150px;font-size:13px;font-weight:600;color:#64748B;vertical-align:top;">Focus Area</td>
                  <td style="padding:10px 0;font-size:14px;color:#0F172A;vertical-align:top;">{$hArea}</td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 32px 24px 32px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#001E5F;margin-bottom:10px;">Project Scope &amp; Context</div>
              <div style="background-color:#F7F9FC;border:1px solid #E2E8F0;border-left:4px solid #001E5F;border-radius:8px;padding:16px 18px;font-size:14px;line-height:1.65;color:#1E293B;">
                {$hContext}
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:0 32px 28px 32px;">
              <a href="{$hReply}" style="display:inline-block;background-color:#001E5F;color:#FFFFFF;font-size:14px;font-weight:600;text-decoration:none;padding:12px 22px;border-radius:8px;">Reply to {$hName} &rarr;</a>
            </td>
          </tr>

          <tr>
            <td style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:18px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-size:12px;color:#64748B;line-height:1.5;">
                    <strong style="color:#334155;">Kalven Technologies, Inc.</strong> &middot; 1701 E. Woodfield Rd, Suite 300, Schaumburg, IL 60173<br />
                    Submitted {$hDate} &middot; IP {$hIp}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

$internalMessage = build_multipart_message($boundary, $textBody, $htmlBody);
$internalHeaders = [
    'MIME-Version: 1.0',
    'From: KalvenTech Inquiries <no-reply@kalventech.com>',
    'Reply-To: ' . $safeName . ' <' . $safeEmail . '>',
    'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
];

// 6. Dispatch Internal Notification
$mailSent = @mail($to, encode_mime_subject($subject), $internalMessage, implode("\r\n", $internalHeaders));

// 7. Build & Dispatch Intent-Tailored Visitor Confirmation Email
$intentLower = strtolower($projectArea);
if (strpos($intentLower, 'talent') !== false) {
    $vSubject = 'We received your Engineering Talent request — KalvenTech';
    $vIntro   = "Thank you for reaching out to KalvenTech. We've received your engineering talent request for {$companyName} and routed it to our technical delivery and talent team in Schaumburg, IL.";
    $vSteps   = [
        ['01', 'Role & Skill Alignment', 'We review your target role, required skills, and timeline against our senior engineering bench.'],
        ['02', 'Direct Follow-Up Within 1 Business Day', 'We will reply with availability, relevant profiles, or a brief call slot to confirm delivery fit.'],
        ['03', 'Seamless Team Integration', 'Engineers align directly with your codebase, workflows, and engineering standards.'],
    ];
    $vCtaLabel = 'Explore Engineering Talent';
    $vCtaUrl   = 'https://kalventech.com/talent/';
} elseif (strpos($intentLower, 'opportunity') !== false || strpos($intentLower, 'ai') !== false) {
    $vSubject = 'We received your AI Opportunity Review request — KalvenTech';
    $vIntro   = "Thank you for contacting KalvenTech. We've received your AI Opportunity Review request for {$companyName} and shared it with our Applied AI engineering leads in Schaumburg, IL.";
    $vSteps   = [
        ['01', 'Workflow Review', 'A senior engineer reviews your operational challenge and target system environment.'],
        ['02', 'Direct Follow-Up Within 1 Business Day', 'We will suggest a focused discovery call slot to map one high-friction workflow.'],
        ['03', 'Clear Scope & Human Controls', 'Before any build begins, we align on boundaries, human approval gates, and acceptance criteria.'],
    ];
    $vCtaLabel = 'Explore Applied AI';
    $vCtaUrl   = 'https://kalventech.com/applied-ai/';
} elseif (strpos($intentLower, 'compliance') !== false || strpos($intentLower, 'readiness') !== false) {
    $vSubject = 'We received your Compliance Readiness inquiry — KalvenTech';
    $vIntro   = "Thank you for contacting KalvenTech. We've received your compliance readiness inquiry for {$companyName} and routed it to our engineering and readiness leads in Schaumburg, IL.";
    $vSteps   = [
        ['01', 'Scope & Framework Review', 'Our team reviews your high-level framework priorities and system environment.'],
        ['02', 'Direct Follow-Up Within 1 Business Day', 'We will reach out with focused scoping questions or a brief call slot.'],
        ['03', 'Practical Technical Readiness', 'We help plan technical controls and documentation alongside your security and legal teams.'],
    ];
    $vCtaLabel = 'Explore How We Work';
    $vCtaUrl   = 'https://kalventech.com/how-we-work/';
} else {
    $vSubject = 'We received your inquiry — KalvenTech';
    $vIntro   = "Thank you for contacting KalvenTech. We've received your inquiry for {$companyName} and routed it directly to our engineering team in Schaumburg, IL.";
    $vSteps   = [
        ['01', 'Engineering Review', 'Our engineering leads review your goals and technical context directly.'],
        ['02', 'Direct Follow-Up Within 1 Business Day', 'We will reply with focused questions or a brief discovery call slot.'],
        ['03', 'Scoped Next Steps', 'We align on architecture, milestones, and ownership before any build begins.'],
    ];
    $vCtaLabel = 'Explore How We Work';
    $vCtaUrl   = 'https://kalventech.com/how-we-work/';
}

$vStepsHtml = '';
$vStepsText = '';
foreach ($vSteps as $idx => $st) {
    $num   = esc_html($st[0]);
    $title = esc_html($st[1]);
    $desc  = esc_html($st[2]);
    $borderStyle = ($idx < count($vSteps) - 1) ? 'border-bottom:1px solid #E2E8F0;' : '';
    $vStepsHtml .= <<<STEP
                <tr>
                  <td style="padding:12px 0;{$borderStyle}width:34px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:700;color:#B80010;vertical-align:top;">{$num}</td>
                  <td style="padding:12px 0;{$borderStyle}vertical-align:top;">
                    <div style="font-size:14px;font-weight:700;color:#001E5F;">{$title}</div>
                    <div style="margin-top:3px;font-size:13px;line-height:1.55;color:#475569;">{$desc}</div>
                  </td>
                </tr>
STEP;
    $vStepsText .= "{$st[0]}. {$st[1]} — {$st[2]}\n";
}

$hvIntro    = esc_html($vIntro);
$hvCtaLabel = esc_html($vCtaLabel);
$hvCtaUrl   = esc_html($vCtaUrl);

$vBoundary = 'kt_vis_' . bin2hex(random_bytes(12));

$vTextBody  = "Hi {$firstName},\n\n";
$vTextBody .= "{$vIntro}\n\n";
$vTextBody .= "What Happens Next:\n";
$vTextBody .= $vStepsText . "\n";
$vTextBody .= "Summary:\n";
$vTextBody .= "- Focus Area:   {$projectArea}\n";
$vTextBody .= "- Organization: {$companyName}\n";
$vTextBody .= "- Submitted:    {$submittedUtc}\n\n";
$vTextBody .= "Need to add context? Simply reply to this email (info@kalventech.com).\n\n";
$vTextBody .= "—\nKalven Technologies, Inc.\n1701 E. Woodfield Rd, Suite 300, Schaumburg, IL 60173\nhttps://kalventech.com\n";

$vHtmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Inquiry Confirmed — KalvenTech</title>
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F1F5F9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 8px 24px rgba(0,22,69,0.06);">
          <!-- Header -->
          <tr>
            <td style="background-color:#001645;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <img src="https://kalventech.com/v04/kalven-logo-light.png" alt="KalvenTech" width="132" height="55" style="display:block;border:0;outline:none;text-decoration:none;height:42px;width:auto;color:#FFFFFF;font-size:20px;font-weight:700;" />
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;background-color:rgba(52,211,153,0.16);border:1px solid rgba(52,211,153,0.42);color:#A7F3D0;font-size:11px;font-weight:600;padding:6px 12px;border-radius:999px;white-space:nowrap;">Inquiry Confirmed</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:30px 32px 18px 32px;">
              <h1 style="margin:0 0 12px 0;font-size:22px;font-weight:700;letter-spacing:-0.02em;color:#001E5F;">Hi {$hFirstName},</h1>
              <p style="margin:0;font-size:15px;line-height:1.65;color:#334155;">{$hvIntro}</p>
            </td>
          </tr>

          <!-- What Happens Next -->
          <tr>
            <td style="padding:6px 32px 22px 32px;">
              <div style="background-color:#F7F9FC;border:1px solid #E2E8F0;border-radius:10px;padding:18px 22px;">
                <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#001E5F;margin-bottom:6px;">What Happens Next</div>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
{$vStepsHtml}
                </table>
              </div>
            </td>
          </tr>

          <!-- Submission Recap -->
          <tr>
            <td style="padding:0 32px 24px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;border-top:1px solid #E2E8F0;">
                <tr>
                  <td style="padding:12px 0 4px 0;font-size:12px;color:#64748B;">
                    <strong style="color:#334155;">Focus Area:</strong> {$hArea} &nbsp;&middot;&nbsp;
                    <strong style="color:#334155;">Organization:</strong> {$hCompany} &nbsp;&middot;&nbsp;
                    <strong style="color:#334155;">Submitted:</strong> {$hDate}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 32px 28px 32px;">
              <a href="{$hvCtaUrl}" style="display:inline-block;background-color:#001E5F;color:#FFFFFF;font-size:14px;font-weight:600;text-decoration:none;padding:12px 22px;border-radius:8px;">{$hvCtaLabel} &rarr;</a>
              <p style="margin:14px 0 0 0;font-size:12px;line-height:1.5;color:#64748B;">
                Have additional context to share? Simply reply to this email or write to
                <a href="mailto:info@kalventech.com" style="color:#001E5F;font-weight:600;text-decoration:none;">info@kalventech.com</a>.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:18px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-size:12px;color:#64748B;line-height:1.5;">
                    <strong style="color:#334155;">Kalven Technologies, Inc.</strong> &middot; 1701 E. Woodfield Rd, Suite 300, Schaumburg, IL 60173<br />
                    <a href="https://kalventech.com" style="color:#001E5F;text-decoration:none;font-weight:600;">kalventech.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

$visitorMessage = build_multipart_message($vBoundary, $vTextBody, $vHtmlBody);
$visitorHeaders = [
    'MIME-Version: 1.0',
    'From: KalvenTech <no-reply@kalventech.com>',
    'Reply-To: KalvenTech Team <info@kalventech.com>',
    'Auto-Submitted: auto-replied',
    'Content-Type: multipart/alternative; boundary="' . $vBoundary . '"',
];

@mail($safeEmail, encode_mime_subject($vSubject), $visitorMessage, implode("\r\n", $visitorHeaders));

// 8. Response Handling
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
        echo json_encode([
            'status' => 'success',
            'message' => 'Inquiry received. Our enterprise team will respond to ' . esc_html($workEmail) . '.'
        ]);
    }
} else {
    header('Location: /thank-you/');
}
exit;
