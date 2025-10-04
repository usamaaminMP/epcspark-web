# EPC AI - Live Monthly Penny Testing Plan

## 🎯 Test Objective

**Test the Standard Monthly subscription (£0.05) in live Stripe environment using penny testing methodology to validate the complete payment flow without significant financial impact.**

## 📋 Test Overview

### Test Environment

- **Environment**: Production (Live)
- **Plan**: Standard Monthly
- **Price**: £0.05 (Penny Testing)
- **Currency**: GBP
- **Payment Method**: Real Credit/Debit Cards

### Test Scope

- ✅ Standard Monthly subscription only
- ✅ Live Stripe environment
- ✅ Real payment processing
- ✅ Complete user journey
- ✅ Error handling scenarios
- ✅ Email notifications

## 🔧 Pre-Test Setup

### 1. Environment Configuration

#### Verify Production Environment Files

```bash
# Check .env.production has penny testing configuration
cat .env.production | grep -A 10 "Penny testing"

# Expected output:
# REACT_APP_STRIPE_MONTH_STANDARD_KEY=price_live_penny_standard_monthly  # Penny testing price=0.05
# REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

#### Verify Backend Environment

```bash
# Check functions/.env.live has live secret key
cat functions/.env.live

# Expected output:
# STRIPE_SECRET_KEY=sk_live_...
```

### 2. Stripe Dashboard Configuration

#### Verify Penny Product in Stripe Dashboard

1. **Login to Stripe Dashboard** (Live Mode)
2. **Navigate to Products**
3. **Verify Standard Monthly Penny Product**:
   - Product Name: "Standard Monthly (Penny Testing)"
   - Price: £0.05
   - Billing: Monthly
   - Currency: GBP
   - Price ID: `price_live_penny_standard_monthly`

#### Verify Price ID Configuration

```bash
# Extract price ID from environment
grep REACT_APP_STRIPE_MONTH_STANDARD_KEY .env.production | cut -d'=' -f2

# Verify in Stripe Dashboard that this price ID exists and is £0.05
```

### 3. Backend Environment Switch

#### Update Functions to Use Live Environment

```bash
# Edit functions/index.js
# Change line to:
const envFile = ".env.live"; // Penny testing - live environment

# Deploy functions
firebase deploy --only functions
```

#### Verify Function Environment

```bash
# Check function logs
firebase functions:log --only createPaymentIntent | grep "Loading environment variables"

# Expected output:
# Loading environment variables from: .env.live
```

## 🚀 Test Execution Plan

### Phase 1: Environment Validation

#### Step 1.1: Pre-Deployment Validation

```bash
# Run comprehensive validation
./scripts/validate-env.sh

# Expected results:
# ✅ .env.production exists
# ✅ Production key is a valid live key
# ✅ Standard monthly price ID is set
# ✅ Backend live secret key is valid
```

#### Step 1.2: Build and Deploy Production

```bash
# Build production version
npm run build:prod

# Verify live keys in build
grep -r "pk_live" build/static/js/
grep -r "pk_test" build/static/js/  # Should return no results

# Deploy to live site
firebase deploy --only hosting:epc-ai-live
```

#### Step 1.3: Post-Deployment Verification

```bash
# Test live site accessibility
curl -I https://epc-ai-live.web.app

# Verify live keys are being used
# Open browser console and check: Stripe key should be pk_live_...
```

### Phase 2: Payment Flow Testing

#### Step 2.1: Basic Payment Flow Test

**Test Case**: Successful Standard Monthly Subscription

- **Test Data**:
  - Plan: Standard Monthly
  - Price: £0.05
  - Card: Your own real card
  - Expected Result: Successful payment, subscription created

**Test Steps**:

1. Navigate to: https://epc-ai-live.web.app
2. Go to pricing page
3. Select "Standard" plan
4. Ensure "Monthly" is selected (not yearly)
5. Click "Get Started"
6. Complete authentication (login/register)
7. Verify payment form shows £0.05
8. Enter real card details
9. Complete payment
10. Verify success page
11. Check email receipt

**Success Criteria**:

- ✅ Payment processes successfully
- ✅ Subscription created in Stripe
- ✅ User receives confirmation email
- ✅ Amount charged is exactly £0.05
- ✅ No errors in browser console
- ✅ No errors in function logs

#### Step 2.2: Payment Intent Creation Test

**Test Case**: Verify Payment Intent Creation

```bash
# Test payment intent creation directly
curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
  -H "Content-Type: application/json" \
  -d '{"amount": 5, "currency": "gbp"}'

# Expected response:
# {
#   "clientSecret": "pi_xxx_secret_xxx",
#   "paymentIntentId": "pi_xxx"
# }
```

**Success Criteria**:

- ✅ Payment intent created successfully
- ✅ Amount is 5 (pence)
- ✅ Currency is GBP
- ✅ Client secret returned

#### Step 2.3: Error Handling Tests

**Test Case 1**: Declined Card

- **Test Data**: Use a card that will be declined
- **Expected Result**: Proper error message, no charge

**Test Case 2**: Insufficient Funds

- **Test Data**: Use a card with insufficient funds
- **Expected Result**: Proper error message, no charge

**Test Case 3**: Invalid Card Number

- **Test Data**: Enter invalid card number
- **Expected Result**: Stripe validation error

**Test Case 4**: Expired Card

- **Test Data**: Use expired card
- **Expected Result**: Stripe validation error

### Phase 3: Subscription Management Testing

#### Step 3.1: Subscription Verification in Stripe

**Test Steps**:

1. Complete successful payment
2. Login to Stripe Dashboard (Live Mode)
3. Navigate to Subscriptions
4. Find the subscription created
5. Verify details:
   - Customer: Your test user
   - Plan: Standard Monthly
   - Amount: £0.05
   - Status: Active
   - Next billing: 1 month from now

#### Step 3.2: Customer Portal Testing

**Test Steps**:

1. After successful subscription
2. Access customer portal (if implemented)
3. Verify subscription details
4. Test cancellation (if needed)
5. Test plan changes (if implemented)

### Phase 4: Email and Notification Testing

#### Step 4.1: Email Receipt Verification

**Test Steps**:

1. Complete successful payment
2. Check email inbox
3. Verify receipt email received
4. Check email content:
   - Correct amount (£0.05)
   - Correct plan (Standard Monthly)
   - Correct date
   - Stripe branding

#### Step 4.2: Application Notifications

**Test Steps**:

1. Complete successful payment
2. Check application for success message
3. Verify user is redirected to appropriate page
4. Check for any in-app notifications

## 📊 Test Data and Cards

### Recommended Test Cards for Penny Testing

#### Primary Test Card (Your Own Card)

```
Card: Your real credit/debit card
Purpose: Primary testing
Amount: £0.05
Frequency: Once per test cycle
```

#### Backup Test Cards

```
Card: Another real card (if available)
Purpose: Secondary testing
Amount: £0.05
Frequency: As needed
```

### Test User Accounts

```
Email: Your real email
Purpose: Receive receipts and notifications
Verification: Check email for confirmations
```

## 🔍 Monitoring and Logging

### Function Logs Monitoring

```bash
# Monitor function logs during testing
firebase functions:log --only createPaymentIntent --follow

# Look for:
# - Payment intent creation
# - Error messages
# - Environment loading confirmation
```

### Browser Console Monitoring

```javascript
// Add to browser console during testing
console.log("Stripe Key:", process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);
console.log(
  "Standard Monthly Price:",
  process.env.REACT_APP_STRIPE_MONTH_STANDARD_KEY
);
```

### Stripe Dashboard Monitoring

1. **Payments**: Monitor successful/failed payments
2. **Subscriptions**: Verify subscription creation
3. **Customers**: Check customer creation
4. **Logs**: Review Stripe logs for errors

## ✅ Test Checklist

### Pre-Test Checklist

- [ ] Environment validation passes
- [ ] Live keys configured correctly
- [ ] Penny price ID set in .env.production
- [ ] Backend using .env.live
- [ ] Functions deployed successfully
- [ ] Live site accessible
- [ ] Test cards ready
- [ ] Email account ready for receipts

### Test Execution Checklist

- [ ] Basic payment flow test completed
- [ ] Payment intent creation verified
- [ ] Error handling tests completed
- [ ] Subscription created in Stripe
- [ ] Email receipt received
- [ ] Application notifications working
- [ ] Function logs reviewed
- [ ] Browser console error-free

### Post-Test Checklist

- [ ] All test results documented
- [ ] Any issues logged
- [ ] Stripe dashboard reviewed
- [ ] Test data cleaned up (if needed)
- [ ] Environment ready for next test

## 🚨 Risk Mitigation

### Financial Risk Mitigation

- **Amount**: Only £0.05 per test
- **Frequency**: Limit to necessary tests
- **Monitoring**: Track all charges
- **Cleanup**: Cancel test subscriptions

### Data Risk Mitigation

- **Test Data**: Use real but minimal data
- **Privacy**: Don't use sensitive information
- **Cleanup**: Remove test data after testing

### System Risk Mitigation

- **Backup**: Have rollback plan ready
- **Monitoring**: Watch for errors
- **Isolation**: Test only Standard Monthly plan

## 📝 Test Documentation

### Test Results Template

```
Test Date: [Date]
Test Environment: Production (Live)
Test Plan: Standard Monthly Penny Testing
Tester: [Your Name]

Test Results:
1. Environment Setup: [Pass/Fail]
2. Payment Flow: [Pass/Fail]
3. Error Handling: [Pass/Fail]
4. Subscription Creation: [Pass/Fail]
5. Email Notifications: [Pass/Fail]

Issues Found:
- [List any issues]

Actions Taken:
- [List actions taken]

Next Steps:
- [List next steps]
```

## 🔄 Test Execution Commands

### Quick Test Commands

```bash
# 1. Validate environment
./scripts/validate-env.sh

# 2. Deploy to production
./scripts/deploy.sh prod --validate

# 3. Monitor function logs
firebase functions:log --only createPaymentIntent --follow

# 4. Test payment intent creation
curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
  -H "Content-Type: application/json" \
  -d '{"amount": 5, "currency": "gbp"}'
```

### Verification Commands

```bash
# Check live keys in build
grep -r "pk_live" build/static/js/

# Check function environment
firebase functions:log --only createPaymentIntent | grep "Loading environment variables"

# Check Stripe dashboard for subscription
# Manual verification required
```

## 🎯 Success Criteria

### Primary Success Criteria

1. **Payment Processing**: £0.05 payment processes successfully
2. **Subscription Creation**: Subscription created in Stripe
3. **User Experience**: Smooth payment flow with proper feedback
4. **Email Notifications**: Receipt email received
5. **Error Handling**: Proper error messages for failed payments

### Secondary Success Criteria

1. **Performance**: Payment completes within 10 seconds
2. **Security**: No sensitive data exposed
3. **Logging**: All events properly logged
4. **Monitoring**: Dashboard shows correct data

## 📞 Support and Escalation

### If Issues Occur

1. **Check function logs** for errors
2. **Verify environment configuration**
3. **Check Stripe dashboard** for payment status
4. **Review browser console** for frontend errors
5. **Contact support** if needed

### Emergency Procedures

```bash
# Disable functions (emergency)
firebase functions:config:set disabled=true
firebase deploy --only functions

# Rollback deployment
firebase hosting:releases:rollback
```

---

## 🎉 Test Completion

Once all tests pass successfully, you can:

1. **Document results** in test results template
2. **Proceed with Pro and Ultimate plans** using same methodology
3. **Scale up testing** if needed
4. **Implement monitoring** for ongoing validation

**Remember**: This penny testing approach allows you to validate the complete live payment flow with minimal financial risk! 🚀



**Testt**
