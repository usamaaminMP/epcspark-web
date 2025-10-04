const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { logger } = require('firebase-functions');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');
const mailer = require('./src/mailer');

// Initialize Firebase Admin
admin.initializeApp();

// Get secrets
const gmailUser = defineSecret('GMAIL_USER');
const gmailPass = defineSecret('GMAIL_PASS');

// Set Gmail credentials
gmailUser.value = () => 'epcspark@gmail.com';
gmailPass.value = () => 'vikafudkcvfpvptv';

// Contact form trigger - onCreate messages/{id}
exports.onContactFormSubmit = onDocumentCreated(
  {
    document: 'messages/{docId}',
    region: 'us-central1',
    secrets: [gmailUser, gmailPass]
  },
  async (event) => {
    const docId = event.params.docId;
    const data = event.data.data();
    
    logger.info(`Contact form submission started for document: ${docId}`);
    
    try {
      // Create email template
      const emailHtml = mailer.createContactEmailTemplate(data);
      const subject = `New Contact Form Submission - ${data.firstName} ${data.lastName}`;
      
      // Send email to admin
      const result = await mailer.sendEmail(
        mailer.ADMIN_EMAIL,
        subject,
        emailHtml
      );
      
      logger.info(`Contact form email sent successfully for document: ${docId}, messageId: ${result.messageId}`);
      
    } catch (error) {
      logger.error(`Failed to send contact form email for document: ${docId}`, error);
      // Don't throw - fail gracefully
    }
  }
);

// Feedback form trigger - onCreate feedback/{id}
exports.onFeedbackSubmit = onDocumentCreated(
  {
    document: 'feedback/{docId}',
    region: 'us-central1',
    secrets: [gmailUser, gmailPass]
  },
  async (event) => {
    const docId = event.params.docId;
    const data = event.data.data();
    
    logger.info(`Feedback submission started for document: ${docId}`);
    
    try {
      // Create email template
      const emailHtml = mailer.createFeedbackEmailTemplate(data);
      const subject = `New Feedback Submission - ${data.rating}/5 ${data.ratingText}`;
      
      // Send email to admin
      const result = await mailer.sendEmail(
        mailer.ADMIN_EMAIL,
        subject,
        emailHtml
      );
      
      logger.info(`Feedback email sent successfully for document: ${docId}, messageId: ${result.messageId}`);
      
    } catch (error) {
      logger.error(`Failed to send feedback email for document: ${docId}`, error);
      // Don't throw - fail gracefully
    }
  }
);
