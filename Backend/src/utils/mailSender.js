const nodemailer = require('nodemailer');
// const sgMail = require('@sendgrid/mail');

const mailSender = async (email, title, body, attachments = []) => {
  // ==========================================
  // SENDGRID IMPLEMENTATION (COMMENTED OUT)
  // ==========================================
  /*
  try {
    if (!process.env.SENDGRID_API_KEY) {
      throw new Error("SENDGRID_API_KEY environment variable is missing.");
    }

    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    console.log("📧 Attempting to send email via SendGrid to:", email);

    const msg = {
      to: email,
      // You MUST use the exact email address you verify in SendGrid dashboard!
      from: process.env.SENDGRID_FROM_EMAIL || process.env.MAIL_USER, 
      subject: title,
      html: body,
      // SendGrid handles attachments slightly differently, converting to base64 if needed, 
      // but for standard OTPs, we usually don't have attachments anyway.
    };

    const info = await sgMail.send(msg);
    console.log("✅ Email sent successfully via SendGrid!");
    return info;

  } catch (error) {
    console.error("❌ SendGrid Mail Sender Error:", error.response ? error.response.body : error.message);
    throw error;
  }
  */

  // ==========================================
  // NODEMAILER SMTP IMPLEMENTATION
  // ==========================================
  try {
    if (!process.env.MAIL_HOST || !process.env.MAIL_USER || !process.env.MAIL_PASS) {
      throw new Error("MAIL_HOST, MAIL_USER, or MAIL_PASS environment variable is missing.");
    }

    let transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    console.log("Attempting to send email via NodeMailer to:", email);

    let info = await transporter.sendMail({
      from: `"CodeMaster" <${process.env.MAIL_USER}>`,
      to: email,
      subject: title,
      html: body,
      attachments: attachments,
    });

    console.log("Email sent successfully! Message ID:", info.messageId);
    return info;

  } catch (error) {
    console.error("Mail Sender Error:", error.message);
    throw error;
  }
};

module.exports = mailSender;