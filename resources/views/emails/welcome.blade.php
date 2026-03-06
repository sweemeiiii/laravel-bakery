<!DOCTYPE html>
<html>
<head>
    <title>Welcome to ThirdDayBakery</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #d97706;">Welcome to ThirdDayBakery!</h1>
        <p>Hi {{ $user->name }},</p>
        <p>Thank you for creating an account with us. We're excited to have you join our community of bakery lovers!</p>
        <p>You can now browse our fresh products and make purchases easily.</p>
        <p>
            <a href="{{ route('dashboard') }}" style="background-color: #d97706; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Visit Dashboard</a>
        </p>
        <p>Best regards,<br>The ThirdDayBakery Team</p>
    </div>
</body>
</html>
