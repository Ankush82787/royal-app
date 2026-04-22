export function passwordUpdateTemplate(email: string, app_url:string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f9f9f8;
          padding: 20px;
        }
        
        .email-container {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }
        
        .header {
          background: linear-gradient(135deg, #1100d7 0%, #0a00a8 100%);
          color: white;
          padding: 40px 30px;
          text-align: center;
        }
        
        .logo {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }
        
        .tagline {
          opacity: 0.9;
          font-size: 14px;
          font-weight: 400;
        }
        
        .content {
          padding: 40px 30px;
        }
        
        .alert-icon {
          width: 60px;
          height: 60px;
          background-color: #e2e2d5;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 25px;
          color: #1100d7;
          font-size: 24px;
          font-weight: bold;
        }
        
        .title {
          color: #1100d7;
          text-align: center;
          margin-bottom: 20px;
          font-size: 24px;
        }
        
        .greeting {
          margin-bottom: 25px;
          font-size: 16px;
        }
        
        .user-email {
          color: #1100d7;
          font-weight: 600;
        }
        
        .message-box {
          background-color: #f8f8f5;
          border: 1px solid #e2e2d5;
          border-radius: 8px;
          padding: 25px;
          margin: 25px 0;
        }
        
        .security-alert {
          background-color: #fff8f8;
          border-left: 4px solid #d70000;
          padding: 20px;
          margin: 25px 0;
          border-radius: 0 6px 6px 0;
        }
        
        .security-alert h3 {
          color: #d70000;
          margin-bottom: 10px;
          font-size: 18px;
        }
        
        .action-buttons {
          text-align: center;
          margin: 30px 0;
        }
        
        .btn {
          display: inline-block;
          padding: 14px 32px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 15px;
          transition: all 0.3s ease;
          margin: 5px 10px;
        }
        
        .btn-primary {
          background-color: #1100d7;
          color: white;
          border: 2px solid #1100d7;
        }
        
        .btn-primary:hover {
          background-color: #0a00a8;
          border-color: #0a00a8;
        }
        
        .btn-secondary {
          background-color: white;
          color: #1100d7;
          border: 2px solid #1100d7;
        }
        
        .btn-secondary:hover {
          background-color: #f0f0f0;
        }
        
        .info-list {
          background-color: #e2e2d5;
          border-radius: 8px;
          padding: 20px;
          margin: 25px 0;
        }
        
        .info-list h3 {
          color: #1100d7;
          margin-bottom: 15px;
          font-size: 17px;
        }
        
        .info-list ul {
          list-style-position: inside;
          padding-left: 10px;
        }
        
        .info-list li {
          margin-bottom: 8px;
        }
        
        .footer {
          text-align: center;
          padding: 30px;
          background-color: #f8f8f5;
          border-top: 1px solid #e2e2d5;
          color: #666;
          font-size: 14px;
        }
        
        .contact-info {
          margin-top: 15px;
          font-size: 13px;
        }
        
        .disclaimer {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #e2e2d5;
          font-size: 12px;
          color: #888;
          line-height: 1.5;
        }
        
        @media (max-width: 480px) {
          .header {
            padding: 30px 20px;
          }
          
          .content {
            padding: 30px 20px;
          }
          
          .btn {
            display: block;
            margin: 10px 0;
            width: 100%;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <div class="logo">ROYAL PORTAL</div>
          <div class="tagline">Secure Account Management</div>
        </div>
        
        <div class="content">
          <div class="alert-icon">!</div>
          
          <h1 class="title">Password Successfully Changed</h1>
          
          <p class="greeting">
            Hello <span class="user-email">${email}</span>,
          </p>
          
          <div class="message-box">
            <p>This email confirms that your Royal Portal account password was recently updated.</p>
            <p style="margin-top: 10px;">If you made this change, no further action is required. Your account security has been enhanced with the new password.</p>
          </div>
          
          <div class="security-alert">
            <h3>⚠️ Security Alert</h3>
            <p>If you <strong>DID NOT</strong> request this password change, your account may be compromised. Please take immediate action.</p>
          </div>
          
          <div class="action-buttons">
            <a href="mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}?subject=Unauthorized Password Change" class="btn btn-primary">
              🚨 Contact Support Immediately
            </a>
            <a href="${app_url}/terms-and-conditions" class="btn btn-secondary">
              🔒 Terms and condition
            </a>
          </div>
          
          <div class="info-list">
            <h3>Recommended Security Actions:</h3>
            <ul>
              <li>Use a unique, strong password for your account</li>
              <li>Enable two-factor authentication for added security</li>
              <li>Regularly review your account activity</li>
              <li>Avoid using public computers for account access</li>
            </ul>
          </div>
          
          <p style="text-align: center; color: #666; margin-top: 30px;">
            <em>This is an automated security notification. Please do not reply to this email.</em>
          </p>
        </div>
        
        <div class="footer">
          <p>© ${new Date().getFullYear()} Royal Portal. All rights reserved.</p>
          
          <div class="contact-info">
            <p>Need help? Contact our support team:</p>
            <p>✉️ ${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}</p>
          </div>
          
          <div class="disclaimer">
            <p>This email was sent to ${email} as part of our security notification system.</p
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}
