# Firebase Setup Guide for Contact & Feedback Forms

## 🚀 **Overview**
This guide will help you set up Firebase Cloud Functions to handle contact form and feedback form submissions, including email notifications and Firestore storage. The system now includes **RatingText** mapping for feedback forms, storing both numeric rating (1-5) and text representation (Poor, Fair, Good, Very Good, Excellent).

## 📋 **Prerequisites**
- Firebase project with Functions and Firestore enabled
- Gmail account for sending emails
- Node.js 18+ installed

## 🔧 **Step 1: Install Dependencies**

Navigate to the functions directory and install dependencies:
```bash
cd functions
npm install
```

## 📧 **Step 2: Configure Gmail SMTP**

### **Option A: Gmail App Password (Recommended)**
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. Use the generated password (16 characters)

### **Option B: Gmail OAuth2 (Advanced)**
For production use, consider implementing OAuth2 authentication.

## ⚙️ **Step 3: Set Firebase Configuration**

Set your Gmail credentials in Firebase Functions config:

```bash
# Set Gmail email
firebase functions:config:set gmail.email="your-email@gmail.com"

# Set Gmail app password
firebase functions:config:set gmail.password="your-app-password"

# Verify configuration
firebase functions:config:get
```

## 🗄️ **Step 4: Firestore Security Rules**

Update your Firestore security rules to allow write access:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow writing to messages collection
    match /messages/{messageId} {
      allow write: if true; // Anyone can submit contact forms
      allow read: if false; // Only admin can read (via Firebase Console)
    }
    
    // Allow writing to feedback collection
    match /feedback/{feedbackId} {
      allow write: if true; // Anyone can submit feedback
      allow read: if false; // Only admin can read (via Firebase Console)
    }
  }
}
```

## 🚀 **Step 5: Deploy Functions**

Deploy your Firebase Functions:

```bash
# Deploy all functions
firebase deploy --only functions

# Or deploy specific functions
firebase deploy --only functions:handleContactForm,functions:handleFeedbackForm
```

## 📱 **Step 6: Test the Forms**

1. Visit your contact page
2. Fill out and submit the contact form
3. Fill out and submit the feedback form
4. Check your admin email (epcspark@gmail.com)
5. Verify data is stored in Firestore

## 🔍 **Step 7: Monitor and Debug**

### **View Function Logs:**
```bash
firebase functions:log
```

### **View Firestore Data:**
- Go to Firebase Console
- Navigate to Firestore Database
- Check "messages" and "feedback" collections

## 📊 **Enhanced Data Structure**

### **Messages Collection:**
```javascript
{
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  phone: "+1234567890",
  message: "Hello, I have a question...",
  timestamp: "2024-01-01T00:00:00Z",
  status: "new"
}
```

### **Feedback Collection (Enhanced with RatingText):**
```javascript
{
  rating: 5,                    // Numeric rating (1-5)
  ratingText: "Excellent",      // Text representation
  category: "Feature Request",
  title: "Great platform!",
  description: "I would love to see...",
  name: "John Doe",
  email: "john@example.com",
  allowContact: true,
  timestamp: "2024-01-01T00:00:00Z",
  status: "new"
}
```

### **Rating Mapping:**
- **1** → "Poor"
- **2** → "Fair"
- **3** → "Good"
- **4** → "Very Good"
- **5** → "Excellent"

## 🛡️ **Security Considerations**

1. **Input Validation**: All forms are validated server-side
2. **Rate Limiting**: Consider implementing rate limiting for production
3. **Email Security**: Use app passwords, not regular passwords
4. **Data Privacy**: Ensure compliance with GDPR/privacy laws

## 🚨 **Troubleshooting**

### **Common Issues:**

1. **Email not sending:**
   - Check Gmail app password
   - Verify Firebase config
   - Check function logs

2. **Function deployment fails:**
   - Ensure Node.js 18+ is installed
   - Check package.json dependencies
   - Verify Firebase project setup

3. **Forms not submitting:**
   - Check browser console for errors
   - Verify Firebase Functions are deployed
   - Check network tab for failed requests

4. **Rating text not displaying:**
   - Verify rating selection is working
   - Check frontend rating mapping function
   - Ensure ratingText is being set in state

### **Debug Commands:**
```bash
# Test functions locally
firebase emulators:start --only functions

# View function configuration
firebase functions:config:get

# View recent logs
firebase functions:log --limit 50
```

## 📈 **Production Considerations**

1. **Email Service**: Consider using SendGrid or AWS SES for production
2. **Rate Limiting**: Implement rate limiting to prevent spam
3. **Monitoring**: Set up alerts for function failures
4. **Backup**: Regular backups of Firestore data
5. **Analytics**: Track form submission metrics

## 🎯 **Next Steps**

After successful setup:
1. Test all form submissions
2. Monitor email delivery
3. Check Firestore data storage
4. Verify rating text is properly stored
5. Consider building an admin dashboard
6. Implement additional security measures

## 📞 **Support**

If you encounter issues:
1. Check Firebase Console for errors
2. Review function logs
3. Verify configuration settings
4. Test with Firebase emulators
5. Ensure rating text mapping is working

---

**Happy coding! 🚀** 