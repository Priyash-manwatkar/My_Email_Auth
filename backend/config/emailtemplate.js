export const WELCOME_EMAIL_TEMPLATE=`
<!DOCTYPE html>
<html lang="en" style="margin:0; padding:0">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome Email</title>
</head>

<body style="margin:0; padding:0; background:#f4f4f4; font-family:Arial, sans-serif;">

  <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f4f4f4">
    <tr>
      <td align="center" style="padding: 40px 0;">
        
        <!-- MAIN CONTAINER -->
        <table width="600" cellspacing="0" cellpadding="0" style="background:#ffffff; border-radius:10px; overflow:hidden;">
          
          <!-- HEADER -->
          <tr>
            <td style="background:#00c853; padding:30px; text-align:center; color:white;">
              <h1 style="margin:0; font-size:28px;">Welcome to Our Community 🎉</h1>
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="padding:30px;">
              <h2 style="margin:0; color:#00c853;">Hello {{name}},</h2>
              <p style="font-size:16px; line-height:24px; color:#333; margin-top:15px;">
                We’re excited to have you on board! Your account has been successfully created, and you’re now part of a fast-growing community.
              </p>

              <p style="font-size:16px; line-height:24px; color:#333;">
                You can now enjoy:
              </p>

              <ul style="font-size:16px; line-height:24px; color:#333;">
                <li>✔ Personalized dashboard</li>
                <li>✔ Faster access to tools</li>
                <li>✔ Exclusive member updates</li>
                <li>✔ Priority support</li>
              </ul>

              <p style="font-size:16px; line-height:24px; color:#333;">
                If you have any questions, feel free to reach out to us anytime.
              </p>

              <div style="text-align:center; margin:30px 0;">
                <a href="https://yourwebsite.com/login"
                   style="background:#00c853; padding:12px 25px; color:white; text-decoration:none; border-radius:6px; font-size:16px;">
                  Visit Your Dashboard
                </a>
              </div>

              <p style="font-size:14px; line-height:22px; color:#555;">
                Thank you for joining us! We're glad to have you.  
              </p>

              <p style="font-size:16px; color:#00c853; font-weight:bold;">
                — The Team
              </p>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background:#e8f5e9; text-align:center; padding:20px; font-size:13px; color:#777;">
              © 2025 Your Company. All rights reserved.  
              <br />This is an automated email, please do not reply.
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>`

export const VERIFY_ACCOUNT=`
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Your Account</title>
</head>

<body style="margin: 0; padding: 0; background-color: #f7f7f7; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f7f7f7; padding: 40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background: #ffffff; border-radius: 8px; overflow: hidden;">
                    <tr>
                        <td align="center" style="background: #4e73df; padding: 20px;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Verify Your Account</h1>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 30px;">
                            <p style="font-size: 16px; color: #333;">Hi <strong>{{name}}</strong>,</p>

                            <p style="font-size: 16px; color: #333;">
                                Thank you for registering with us! To complete your sign-up process,
                                please verify your account using the OTP below:
                            </p>

                            <div style="text-align: center; margin: 30px 0;">
                                <p style="font-size: 32px; letter-spacing: 8px; color: #4e73df; margin: 0; font-weight: bold;">
                                    {{otp}}
                                </p>
                            </div>

                            <p style="font-size: 15px; color: #333;">
                                This OTP is valid for <strong>10 minutes</strong>.  
                                If you did not request this, please ignore this email.
                            </p>

                            <p style="font-size: 15px; margin-top: 40px; color: #333;">
                                Regards,<br>
                                <strong>Your Company Team</strong>
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td align="center" style="background: #f1f1f1; padding: 15px;">
                            <p style="font-size: 12px; color: #777; margin: 0;">
                                © 2025 Your Company. All rights reserved.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>`

export const RESET_PASSWORD=`
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Password Reset OTP</title>
</head>

<body style="margin:0; padding:0; background:#f5f6fa; font-family:Arial, sans-serif;">
    <table width="100%" cellspacing="0" cellpadding="0" style="padding:40px 0; background:#f5f6fa;">
        <tr>
            <td align="center">
                <table width="600" cellspacing="0" cellpadding="0" 
                    style="background:#ffffff; border-radius:8px; overflow:hidden;">
                    
                    <!-- Header -->
                    <tr>
                        <td align="center" style="background:#e74a3b; padding:20px;">
                            <h2 style="color:#ffffff; margin:0; font-size:22px;">
                                Reset Your Password
                            </h2>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:30px;">
                            <p style="font-size:16px; color:#333;">Hello <strong>{{name}}</strong>,</p>

                            <p style="font-size:16px; color:#333;">
                                We received a request to reset your password.  
                                Please use the OTP below to proceed:
                            </p>

                            <div style="text-align:center; margin:30px 0;">
                                <p style="font-size:34px; letter-spacing:8px; 
                                          color:#e74a3b; margin:0; font-weight:bold;">
                                    {{otp}}
                                </p>
                            </div>

                            <p style="font-size:15px; color:#333;">
                                This OTP will expire in <strong>10 minutes</strong>.  
                                If you did not request a password reset, please ignore this email.
                            </p>

                            <p style="font-size:15px; margin-top:35px; color:#333;">
                                Regards,<br>
                                <strong>Your Company Team</strong>
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td align="center" style="background:#f1f1f1; padding:15px;">
                            <p style="font-size:12px; color:#777; margin:0;">
                                © 2025 Your Company. All rights reserved.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>

</html>`