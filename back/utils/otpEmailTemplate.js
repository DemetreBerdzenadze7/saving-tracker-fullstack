// email apps don't support normal CSS files, so all styles are inline
const otpEmailTemplate = (otpCode) => `
<div style="background-color: #101010; padding: 40px 16px; font-family: Arial, Helvetica, sans-serif;">
  <div style="max-width: 480px; margin: 0 auto; background-color: #1f1f1f; border: 1px solid #3c3b40; border-radius: 16px; overflow: hidden;">

    <div style="background-color: #ff5722; padding: 24px 32px;">
      <p style="margin: 0; color: #ffffff; font-size: 22px; font-weight: bold;">Savings Tracker</p>
    </div>

    <div style="padding: 32px;">
      <h1 style="margin: 0 0 12px; color: #ffffff; font-size: 26px;">Reset your password</h1>
      <p style="margin: 0 0 24px; color: #b7b7b7; font-size: 16px; line-height: 1.5;">
        Use this code to set a new password for your account:
      </p>

      <div style="background-color: #313131; border: 1px solid #676767; border-radius: 8px; padding: 20px; text-align: center;">
        <span style="color: #ff5722; font-size: 36px; font-weight: bold; letter-spacing: 8px;">${otpCode}</span>
      </div>

      <p style="margin: 24px 0 0; color: #ffffff; font-size: 14px; line-height: 1.5;">
        This code expires in 10 minutes.
      </p>

      <p style="margin: 24px 0 0; padding-top: 24px; border-top: 1px solid #3c3b40; color: #898a8b; font-size: 13px; line-height: 1.5;">
        If you didn't ask to reset your password, you can ignore this email. Don't share this code with anyone.
      </p>
    </div>

  </div>
</div>
`;

export default otpEmailTemplate;
