const sendEmail = async (email, subject, html) => {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": process.env.BREVO_API_KEY,
    },
    body: JSON.stringify({
      sender: { name: "Savings Tracker", email: process.env.EMAIL_USER },
      to: [{ email }],
      subject,
      htmlContent: html,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Error sending email: ${error.message}`);
  }

  console.log("Email sent successfully");
};

export default sendEmail;
