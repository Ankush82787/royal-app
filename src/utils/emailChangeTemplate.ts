export function emailChangeTemplate(
  email: string,
  normalizedEmail: string,
  app_url: string
) {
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
        
        .change-icon {
          width: 80px;
          height: 80px;
          background-color: #e2e2d5;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 30px;
          color: #1100d7;
          font-size: 36px;
        }
        
        .title {
          color: #1100d7;
          text-align: center;
          margin-bottom: 30px;
          font-size: 26px;
        }
        
        .change-summary {
          background-color: #f8f8f5;
          border: 2px dashed #1100d7;
          border-radius: 10px;
          padding: 30px;
          margin: 30px 0;
          text-align: center;
        }
        
        .change-label {
          color: #666;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }
        
        .old-email, .new-email {
          font-size: 18px;
          margin: 15px 0;
          padding: 12px;
          border-radius: 6px;
          background: white;
        }
        
        .old-email {
          color: #888;
          text-decoration: line-through;
          border: 1px solid #e2e2d5;
        }
        
        .new-email {
          color: #1100d7;
          font-weight: 700;
          border: 2px solid #1100d7;
          background-color: #f0f0ff;
        }
        
        .arrow {
          font-size: 24px;
          color: #1100d7;
          margin: 10px 0;
        }
        
        .security-alert {
          background-color: #fff5f5;
          border-left: 4px solid #d70000;
          padding: 25px;
          margin: 30px 0;
          border-radius: 0 8px 8px 0;
        }
        
        .security-alert h3 {
          color: #d70000;
          margin-bottom: 15px;
          font-size: 18px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .action-buttons {
          text-align: center;
          margin: 35px 0;
        }
        
        .btn {
          display: inline-block;
          padding: 16px 36px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          transition: all 0.3s ease;
          margin: 8px 10px;
          min-width: 220px;
        }
        
        .btn-primary {
          background-color: #1100d7;
          color: white !important;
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
        
        .info-box {
          background-color: #e2e2d5;
          border-radius: 10px;
          padding: 25px;
          margin: 30px 0;
        }
        
        .info-box h3 {
          color: #1100d7;
          margin-bottom: 15px;
          font-size: 18px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .info-list {
          margin-left: 20px;
        }
        
        .info-list li {
          margin-bottom: 10px;
          padding-left: 5px;
        }
        
        .note {
          background-color: #f0f8ff;
          border: 1px solid #d1e9ff;
          border-radius: 8px;
          padding: 20px;
          margin: 25px 0;
          font-size: 14px;
          color: #555;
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
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #e2e2d5;
        }
        
        .contact-info a {
          color: #1100d7;
          text-decoration: none;
        }
        
        .disclaimer {
          margin-top: 25px;
          padding-top: 25px;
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
          
          .change-summary {
            padding: 20px;
          }
          
          .btn {
            display: block;
            margin: 10px 0;
            width: 100%;
            min-width: auto;
          }
          
          .old-email, .new-email {
            font-size: 16px;
            word-break: break-all;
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
          <div class="change-icon">✉️</div>
          
          <h1 class="title">Email Address Updated</h1>
          
          <p style="text-align: center; margin-bottom: 25px; font-size: 16px;">
            This email confirms that your Royal Portal account email address has been changed.
          </p>
          
          <div class="change-summary">
            <div class="change-label">Previous Email</div>
            <div class="old-email">${email}</div>
            
            <div class="arrow">↓</div>
            
            <div class="change-label">New Email</div>
            <div class="new-email">${normalizedEmail}</div>
          </div>
          
          <div class="note">
            <p><strong>Note:</strong> All future account notifications and communications will be sent to your new email address.</p>
          </div>
          
          <div class="security-alert">
            <h3>⚠️ IMPORTANT SECURITY NOTICE</h3>
            <p>If you <strong>DID NOT</strong> authorize this email change, your account security may be compromised. An unauthorized email change could allow someone else to:</p>
            <ul class="info-list" style="margin-top: 10px;">
              <li>Receive password reset emails</li>
              <li>Gain control of your account</li>
              <li>Access sensitive information</li>
            </ul>
          </div>
          
          <div class="action-buttons">
            <a href="mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}?subject=URGENT: Unauthorized Email Change&body=Account: ${email}%0ANew Email: ${normalizedEmail}%0A%0APlease investigate immediately." 
               class="btn btn-primary">
              🚨 Report Unauthorized Change
            </a>
          </div>
          
          <div class="info-box">
            <h3>🔒 Security Recommendations</h3>
            <ul class="info-list">
              <li>If you made this change, please verify you can log in with the new email</li>
              <li>Update your email on any connected services or apps</li>
              <li>Consider enabling two-factor authentication for added security</li>
              <li>Use a unique, strong password for your Royal Portal account</li>
            </ul>
          </div>
          
          <p style="text-align: center; color: #666; margin-top: 30px; font-style: italic;">
            This is an automated security notification sent to your previous email address as a precaution.
          </p>
        </div>
        
        <div class="footer">
          <p><strong>Royal Portal Security Team</strong></p>
          <p>This notification was sent to: ${email}</p>
          
          <div class="contact-info">
            <p>Need immediate assistance?</p>
            <p>
              📧 <a href="mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}">${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}</a> 
            </p>
            <p style="margin-top: 10px;">Business Hours: 24/7 Security Support</p>
          </div>
          
          <div class="disclaimer">
            <p>This email was sent to ${email} because this email address was recently removed from a Royal Portal account.</p>
            <p>If you believe you received this email in error, please disregard it. No action is needed if you authorized this change.</p>
            <p style="margin-top: 15px;">
              <a href="${app_url}/privacy-policy" style="color: #1100d7; text-decoration: none;">Privacy Policy</a> | 
              <a href="${app_url}/terms-and-conditions" style="color: #1100d7; text-decoration: none;">Terms and Condition</a>
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}
