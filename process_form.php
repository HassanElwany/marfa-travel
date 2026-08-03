<?php
// MARFA TRAVEL - Form Processing Script for Hostinger

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // 1. Destination Email
    $to = "info@marfatravelsa.com"; 
    
    // 2. Email Subject
    $subject = "New Inquiry from MARFA TRAVEL Website";
    
    // 3. Build the email content dynamically based on the form submitted
    $message = "You have received a new request from your website:\n\n";
    $message .= "------------------------------------------------------\n";
    
    foreach ($_POST as $key => $value) {
        $clean_key = ucwords(str_replace('_', ' ', $key));
        
        if (is_array($value)) {
            $clean_value = implode(", ", $value);
        } else {
            $clean_value = trim($value);
        }
        
        // Skip empty fields
        if (!empty($clean_value)) {
            $message .= $clean_key . ": \n" . $clean_value . "\n\n";
        }
    }
    
    $message .= "------------------------------------------------------\n";
    $message .= "This email was generated automatically by your website.";

    // 4. Headers (To prevent spam blocking on Hostinger, the 'From' email should use your domain)
    $headers = "From: website@marfatravelsa.com\r\n"; 
    
    // If the user provided an email, we can set it as the Reply-To address
    if (isset($_POST['email']) && filter_var($_POST['email'], FILTER_VALIDATE_EMAIL)) {
        $headers .= "Reply-To: " . $_POST['email'] . "\r\n";
    } else {
        $headers .= "Reply-To: info@marfatravelsa.com\r\n";
    }
    
    $headers .= "X-Mailer: PHP/" . phpversion();
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    // 5. Send Email and Redirect
    $referer = $_SERVER['HTTP_REFERER'] ?? 'index.html';
    // Remove existing status query strings if any
    $referer = preg_replace('/([&?])status=[^&]*(&|$)/', '$1', $referer);
    $referer = rtrim($referer, '?&');
    
    if (mail($to, $subject, $message, $headers)) {
        $redirect_url = $referer . (parse_url($referer, PHP_URL_QUERY) ? '&' : '?') . 'status=success';
    } else {
        $redirect_url = $referer . (parse_url($referer, PHP_URL_QUERY) ? '&' : '?') . 'status=error';
    }
    
    header("Location: $redirect_url");
    exit;
} else {
    // If not a POST request, redirect to home
    header("Location: index.html");
    exit;
}
?>
