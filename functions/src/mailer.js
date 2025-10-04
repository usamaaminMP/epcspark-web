const nodemailer = require('nodemailer');
const { defineSecret } = require('firebase-functions/params');

// Define secrets for Gmail credentials
const gmailUser = defineSecret('GMAIL_USER');
const gmailPass = defineSecret('GMAIL_PASS');

// Admin email
const ADMIN_EMAIL = 'epcspark@gmail.com';

// Shared mailer utility
class Mailer {
  constructor() {
    this.transporter = null;
  }

  // Initialize transporter with secrets
  initializeTransporter() {
    if (this.transporter) {
      return this.transporter;
    }

    try {
      this.transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser.value(),
          pass: gmailPass.value()
        }
      });

      return this.transporter;
    } catch (error) {
      throw new Error(`Failed to initialize mailer: ${error.message}`);
    }
  }

  // Send email with error handling
  async sendEmail(to, subject, html, text = null) {
    try {
      const transporter = this.initializeTransporter();
      
      const mailOptions = {
        from: gmailUser.value(),
        to: to,
        subject: subject,
        html: html,
        text: text || html.replace(/<[^>]*>/g, '') // Strip HTML for text version
      };

      const result = await transporter.sendMail(mailOptions);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }

  // Create contact form email template
  createContactEmailTemplate(data) {
    const { firstName, lastName, email, phone, message } = data;
    
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #7a3cff;">New Contact Form Submission</h2>
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #333; margin-top: 0;">Contact Details</h3>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        </div>
        <div style="background-color: #e3f2fd; padding: 20px; border-radius: 8px;">
          <h3 style="color: #333; margin-top: 0;">Message</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          This message was submitted through the EPC Spark contact form.
        </p>
      </div>
    `;
  }

  // Create feedback form email template
  createFeedbackEmailTemplate(data) {
    const { rating, ratingText, feedbackCategory, title, detailedDescription, name, email } = data;
    
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #7a3cff;">New Feedback Submission</h2>
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #333; margin-top: 0;">Feedback Details</h3>
          <p><strong>Rating:</strong> ${rating}/5 - ${ratingText}</p>
          <p><strong>Category:</strong> ${feedbackCategory}</p>
          <p><strong>Title:</strong> ${title}</p>
          ${name ? `<p><strong>Name:</strong> ${name}</p>` : ''}
          ${email ? `<p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>` : ''}
        </div>
        <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px;">
          <h3 style="color: #333; margin-top: 0;">Description</h3>
          <p style="white-space: pre-wrap;">${detailedDescription}</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          This feedback was submitted through the EPC Spark feedback form.
        </p>
      </div>
    `;
  }
}

// Export singleton instance
module.exports = new Mailer();
module.exports.ADMIN_EMAIL = ADMIN_EMAIL;
module.exports.gmailUser = gmailUser;
module.exports.gmailPass = gmailPass;
