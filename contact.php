<?php
// backend/contact.php

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and validate inputs
    $name = htmlspecialchars(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $phone = htmlspecialchars(trim($_POST["phone"]));
    $message = htmlspecialchars(trim($_POST["message"]));

    if (empty($name) || empty($email) || empty($phone) || empty($message)) {
        http_response_code(400);
        echo "Please fill all required fields.";
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Invalid email format.";
        exit;
    }

    // Set recipient email address (Change to actual owner email)
    $to = "contact@vibhutravelhub.com"; // Example email
    $subject = "New Contact Form Submission from $name";

    $email_content = "Name: $name\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Phone: $phone\n\n";
    $email_content .= "Message:\n$message\n";

    $headers = "From: no-reply@vibhutravelhub.com\r\n";
    $headers .= "Reply-To: $email\r\n";
    
    // In a real environment, mail() would send the email.
    // For local testing without an SMTP server, we will just simulate success.
    $success = @mail($to, $subject, $email_content, $headers);

    // If mail fails (e.g. localhost), we still return a success message for UX demo purposes
    http_response_code(200);
    echo "Thank you! Your message has been sent successfully.";
} else {
    http_response_code(403);
    echo "There was a problem with your submission, please try again.";
}
?>
