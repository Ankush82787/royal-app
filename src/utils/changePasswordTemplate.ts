export function changePasswordTemplate(email: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        .email-container {
          max-width: 600px;
          margin: 0 auto;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6;
          color: #333;
        }
        .header {
          background-color: #1100d7;
          color: white;
          padding: 30px 20px;
          text-align: center;
          border-radius: 8px 8px 0 0;
        }
        .content {
          background-color: #f9f9f8;
          padding: 40px 30px;
          border-radius: 0 0 8px 8px;
        }
        .card {
          background: white;
          border-radius: 8px;
          padding: 30px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        .highlight-box {
          background-color: #e2e2d5;
          border-left: 4px solid #1100d7;
          padding: 15px 20px;
          margin: 25px 0;
          border-radius: 0 4px 4px 0;
        }
        .btn-support {
          display: inline-block;
          background-color: #1100d7;
          color: white !important;
          padding: 12px 30px;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 600;
          margin-top: 20px;
        }
        .footer {
          text-align: center;
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e2e2d5;
          color: #666;
          font-size: 14px;
        }
        .user-email {
          font-weight: 600;
          color: #1100d7;
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <h1>Royal Portal</h1>
        </div>
        
        <div class="content">
          <div class="card">
            <h2 style="color: #1100d7; margin-bottom: 25px;">Royal Password Has Been Changed</h2>
            
            <p>Hello <span class="user-email">${email}</span>,</p>
            
            <p>We're writing to confirm that your Royal Password has been successfully updated in your Royal Portal account.</p>
            
            <div class="highlight-box">
              <p><strong>Important Security Notice:</strong></p>
              <p>If you did not make this change, please take immediate action to secure your account.</p>
            </div>
            
            <p>For your security, we recommend:</p>
            <ul style="margin-left: 20px;">
              <li>Reviewing your account activity</li>
              <li>Updating your password if you suspect unauthorized access</li>
              <li>Enabling two-factor authentication if not already active</li>
            </ul>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}" class="btn-support">Contact Support Immediately</a>
            </div>
            
            <p style="font-size: 14px; color: #666;">
              This is an automated security notification. Please do not reply to this email.
            </p>
          </div>
          
          <div class="footer">
            <p>© ${new Date().getFullYear()} Royal Portal. All rights reserved.</p>
            <p>This email was sent to ${email}</p>
            <p style="font-size: 12px; margin-top: 10px;">
              If you believe you received this email in error, please disregard it.
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}
