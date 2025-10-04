# EPC AI - Stripe Integration Testing Guide

## Table of Contents

1. [Environment Setup](#environment-setup)
2. [Development Environment Testing](#development-environment-testing)
3. [Live Environment Testing](#live-environment-testing)
4. [Environment Variables Testing](#environment-variables-testing)
5. [Stripe Integration Testing](#stripe-integration-testing)
6. [Payment Flow Testing](#payment-flow-testing)
7. [Error Handling Testing](#error-handling-testing)
8. [Security Testing](#security-testing)
9. [Performance Testing](#performance-testing)
10. [Deployment Testing](#deployment-testing)

## Environment Setup

### Required Environment Files

#### Development Environment (`.env.development`)

```bash
# Stripe Test Keys
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_TEST_PUBLISHABLE_KEY_HERE

# Stripe Price IDs (Test Mode)
REACT_APP_STRIPE_MONTH_STANDARD_KEY=price_test_standard_monthly
REACT_APP_STRIPE_YEARLY_STANDARD_KEY=price_test_standard_yearly
REACT_APP_STRIPE_MONTH_PRO_KEY=price_test_pro_monthly
REACT_APP_STRIPE_YEARLY_PRO_KEY=price_test_pro_yearly
REACT_APP_STRIPE_MONTH_ULTIMATE_KEY=price_test_ultimate_monthly
REACT_APP_STRIPE_YEARLY_ULTIMATE_KEY=price_test_ultimate_yearly
```

#### Production Environment (`.env.production`)

```bash
# Stripe Live Keys
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_YOUR_LIVE_PUBLISHABLE_KEY_HERE

# Stripe Price IDs (Live Mode)
REACT_APP_STRIPE_MONTH_STANDARD_KEY=price_live_standard_monthly
REACT_APP_STRIPE_YEARLY_STANDARD_KEY=price_live_standard_yearly
REACT_APP_STRIPE_MONTH_PRO_KEY=price_live_pro_monthly
REACT_APP_STRIPE_YEARLY_PRO_KEY=price_live_pro_yearly
REACT_APP_STRIPE_MONTH_ULTIMATE_KEY=price_live_ultimate_monthly
REACT_APP_STRIPE_YEARLY_ULTIMATE_KEY=price_live_ultimate_yearly
```

#### Backend Environment Files

**Functions/.env.test**

```bash
STRIPE_SECRET_KEY=sk_test_YOUR_TEST_SECRET_KEY_HERE
```

**Functions/.env.live**

```bash
STRIPE_SECRET_KEY=sk_live_YOUR_LIVE_SECRET_KEY_HERE
```

## Development Environment Testing

### 1. Environment Variables Validation

#### Check Environment Variables Loading

```bash
# Check if environment variables are loaded correctly
echo "REACT_APP_STRIPE_PUBLISHABLE_KEY: $REACT_APP_STRIPE_PUBLISHABLE_KEY"

# Verify environment file contents
cat .env.development | grep REACT_APP_STRIPE
```

#### Verify Build Process

```bash
# Clean build directory
rm -rf build/

# Build with development environment
npm run build:dev

# Check if test keys are in built files
grep -r "pk_test" build/static/js/
grep -r "pk_live" build/static/js/  # Should return no results

# Verify Price IDs are included
grep -r "price_test" build/static/js/
```

### 2. Backend Environment Testing

#### Check Firebase Functions Environment

```bash
# Check current function configuration
firebase functions:config:get

# Check function logs for environment loading
firebase functions:log --only createPaymentIntent | grep "Loading environment variables"

# Test function directly
curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000, "currency": "gbp"}'
```

#### Verify Backend Environment Files

```bash
cd functions
cat .env.test
cat .env.live
```

### 3. Local Development Testing

#### Start Development Server

```bash
# Start React development server
npm start

# Test in browser: http://localhost:3000
```

#### Test Payment Flow Locally

1. Navigate to pricing page
2. Select a plan (monthly/yearly)
3. Complete payment with test card
4. Verify success/error handling

## Live Environment Testing

### 1. Production Environment Setup

#### Create Penny Testing Products (Recommended)

**Option A: Create Separate Penny Products**

```bash
# In Stripe Dashboard (Live Mode):
# 1. Create new products with £0.01 pricing
# 2. Update .env.production with penny price IDs
```

**Option B: Modify Existing Products (Temporary)**

```bash
# Temporarily change existing price IDs to penny versions
# Remember to revert after testing!
```

#### Recommended Penny Testing Setup

```bash
# .env.production (for testing)
REACT_APP_STRIPE_MONTH_STANDARD_KEY=price_live_penny_standard_monthly  # £0.01
REACT_APP_STRIPE_YEARLY_STANDARD_KEY=price_live_penny_standard_yearly  # £0.01
REACT_APP_STRIPE_MONTH_PRO_KEY=price_live_penny_pro_monthly           # £0.01
REACT_APP_STRIPE_YEARLY_PRO_KEY=price_live_penny_pro_yearly           # £0.01
REACT_APP_STRIPE_MONTH_ULTIMATE_KEY=price_live_penny_ultimate_monthly # £0.01
REACT_APP_STRIPE_YEARLY_ULTIMATE_KEY=price_live_penny_ultimate_yearly # £0.01
```

### 2. Production Deployment Testing

#### Build and Deploy Production

```bash
# Build with production environment
npm run build:prod

# Verify live keys are in built files
grep -r "pk_live" build/static/js/
grep -r "pk_test" build/static/js/  # Should return no results

# Deploy to production
firebase deploy --only hosting:epc-ai-live
```

#### Switch Backend to Live Mode

```bash
# Update functions/index.js to use live environment
# Change: const envFile = ".env.test";
# To: const envFile = ".env.live";

# Deploy functions
firebase deploy --only functions
```

### 3. Live Environment Validation

#### Verify Production Environment

```bash
# Check production site
# URL: https://epc-ai-live.web.app

# Verify live keys are being used
# Open browser console and check Stripe key

# Test backend environment
firebase functions:log --only createPaymentIntent | grep "Loading environment variables"
```

## Environment Variables Testing

### 1. Frontend Environment Variables

#### Test Environment Variable Loading

```bash
# Check if variables are accessible in React
# Add to any component:
console.log('Stripe Key:', process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);
console.log('Standard Monthly:', process.env.REACT_APP_STRIPE_MONTH_STANDARD_KEY);
```

#### Verify Build-Time Variable Injection

```bash
# Check built files for environment variables
grep -r "REACT_APP_STRIPE" build/static/js/

# Verify no hardcoded keys
grep -r "pk_test\|pk_live" src/ --exclude="*.env*"
```

### 2. Backend Environment Variables

#### Test Backend Environment Loading

```bash
# Check function logs for environment file loading
firebase functions:log --only createPaymentIntent | grep "Loading environment variables"

# Test environment variable access
# Add to functions/index.js:
console.log('Stripe Secret Key:', process.env.STRIPE_SECRET_KEY?.substring(0, 10) + '...');
```

#### Verify Environment File Selection

```bash
# Test with different NODE_ENV values
NODE_ENV=development firebase deploy --only functions
NODE_ENV=production firebase deploy --only functions
```

## Stripe Integration Testing

### 1. Stripe Keys Validation

#### Test Publishable Keys

```bash
# Verify key format
# Test keys should start with: pk_test_YOUR_TEST_PUBLISHABLE_KEY_HERE
# Live keys should start with: pk_live_YOUR_LIVE_PUBLISHABLE_KEY_HERE

# Check key length (should be ~107 characters)
echo $REACT_APP_STRIPE_PUBLISHABLE_KEY | wc -c
```

#### Test Secret Keys

```bash
# Verify key format
# Test keys should start with: sk_test_YOUR_TEST_SECRET_KEY_HERE
# Live keys should start with: sk_live_YOUR_LIVE_SECRET_KEY_HERE

# Check key length (should be ~107 characters)
echo $STRIPE_SECRET_KEY | wc -c
```

### 2. Price ID Validation

#### Verify Price IDs Format

```bash
# Price IDs should start with: price_
# Test: price_test_
# Live: price_live_

# Check all price IDs are set
grep -r "REACT_APP_STRIPE.*KEY" .env.development
grep -r "REACT_APP_STRIPE.*KEY" .env.production
```

#### Test Price ID Accessibility

```bash
# Verify price IDs are accessible in React
# Add to Pricing.jsx:
console.log('Price IDs:', {
  standard: process.env.REACT_APP_STRIPE_MONTH_STANDARD_KEY,
  pro: process.env.REACT_APP_STRIPE_MONTH_PRO_KEY,
  ultimate: process.env.REACT_APP_STRIPE_MONTH_ULTIMATE_KEY
});
```

## Payment Flow Testing

### 1. Test Environment Payment Testing

#### Successful Payment Test Cards

```bash
# Test successful payments
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits
```

#### Failed Payment Test Cards

```bash
# Test declined payments
Card: 4000 0000 0000 0002 (Declined)
Card: 4000 0000 0000 9995 (Insufficient funds)
Card: 4000 0000 0000 9987 (Lost card)
Card: 4000 0000 0000 9979 (Stolen card)
```

#### Special Test Cards

```bash
# Test 3D Secure
Card: 4000 0025 0000 3155 (Requires authentication)

# Test specific errors
Card: 4000 0000 0000 0002 (Generic decline)
Card: 4000 0000 0000 9995 (Insufficient funds)
```

### 2. Live Environment Payment Testing

#### Penny Testing (Recommended)

```bash
# Use real cards with £0.01 transactions
# This allows testing without real charges

# Test cards (use your own cards)
# Visa: 4242 4242 4242 4242
# Mastercard: 5555 5555 5555 4444
# American Express: 3782 822463 10005
```

#### Small Amount Testing

```bash
# If penny testing not available, use minimum amounts
# Standard: £0.50
# Pro: £1.00
# Ultimate: £1.50
```

### 3. Payment Flow Validation

#### Test Complete Payment Flow

1. **Landing Page**: Verify pricing display
2. **Plan Selection**: Test monthly/yearly toggle
3. **Authentication**: Test login/register flow
4. **Payment Form**: Verify Stripe Elements loading
5. **Payment Processing**: Test successful/failed payments
6. **Success/Error Pages**: Verify proper handling
7. **Email Notifications**: Check receipt emails

#### Test Edge Cases

```bash
# Test with slow internet
# Test with browser back/forward
# Test with multiple tabs
# Test with ad blockers
# Test with different browsers
# Test with mobile devices
```

## Error Handling Testing

### 1. Stripe Error Testing

#### Test Common Stripe Errors

```bash
# Invalid card number
Card: 4000 0000 0000 0001

# Expired card
Card: 4000 0000 0000 0069

# Incorrect CVC
Card: 4000 0000 0000 0127

# Processing error
Card: 4000 0000 0000 0119
```

#### Test Network Errors

```bash
# Disconnect internet during payment
# Test timeout scenarios
# Test server errors
```

### 2. Application Error Testing

#### Test Form Validation

```bash
# Submit empty forms
# Test invalid email formats
# Test invalid phone numbers
# Test missing required fields
```

#### Test Authentication Errors

```bash
# Test with invalid credentials
# Test with expired sessions
# Test with blocked accounts
```

## Security Testing

### 1. Key Security Validation

#### Verify No Hardcoded Keys

```bash
# Search for hardcoded keys in source code
grep -r "pk_test\|pk_live\|sk_test\|sk_live" src/ --exclude="*.env*"

# Check built files for exposed keys
grep -r "sk_test\|sk_live" build/
```

#### Verify Environment Variable Usage

```bash
# Ensure all keys use environment variables
grep -r "process.env.REACT_APP_STRIPE" src/
grep -r "process.env.STRIPE_SECRET" functions/
```

### 2. HTTPS Validation

#### Verify HTTPS Usage

```bash
# Check all URLs use HTTPS
grep -r "http://" src/ --exclude="*.env*"

# Verify Firebase hosting uses HTTPS
# All Firebase hosting URLs are HTTPS by default
```

## Performance Testing

### 1. Load Testing

#### Test Payment Intent Creation

```bash
# Test multiple concurrent payments
for i in {1..10}; do
  curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
    -H "Content-Type: application/json" \
    -d '{"amount": 1000, "currency": "gbp"}' &
done
wait
```

#### Test Page Load Performance

```bash
# Use browser dev tools
# Check Network tab for load times
# Check Performance tab for rendering
```

### 2. Memory and CPU Testing

#### Monitor Function Performance

```bash
# Check function logs for performance
firebase functions:log --only createPaymentIntent | grep "memory\|cpu\|duration"
```

## Deployment Testing

### 1. Pre-Deployment Checklist

#### Environment Validation

```bash
# Verify environment files exist
ls -la .env.*

# Verify environment variables are set
cat .env.development | grep REACT_APP_STRIPE
cat .env.production | grep REACT_APP_STRIPE

# Verify backend environment files
ls -la functions/.env.*
```

#### Build Validation

```bash
# Clean build
rm -rf build/

# Build with correct environment
npm run build:dev  # or build:prod

# Verify build output
ls -la build/static/js/
```

### 2. Deployment Commands

#### Development Deployment

```bash
# Build development version
npm run build:dev

# Deploy to test site
firebase deploy --only hosting:epc-ai-test

# Deploy functions with test environment
firebase deploy --only functions
```

#### Production Deployment

```bash
# Build production version
npm run build:prod

# Deploy to live site
firebase deploy --only hosting:epc-ai-live

# Deploy functions with live environment
# (Update functions/index.js to use .env.live first)
firebase deploy --only functions
```

### 3. Post-Deployment Validation

#### Verify Deployment

```bash
# Check deployment status
firebase hosting:list

# Check function status
firebase functions:list

# Verify environment loading
firebase functions:log --only createPaymentIntent | tail -5
```

#### Test Deployed Application

```bash
# Test test site
curl -I https://epc-ai-test.web.app

# Test live site
curl -I https://epc-ai-live.web.app

# Test function endpoint
curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000, "currency": "gbp"}'
```

## Automated Testing Scripts

### 1. Environment Validation Script

```bash
#!/bin/bash
# validate-env.sh

echo "Validating environment setup..."

# Check environment files
if [ ! -f ".env.development" ]; then
    echo "❌ .env.development not found"
    exit 1
fi

if [ ! -f ".env.production" ]; then
    echo "❌ .env.production not found"
    exit 1
fi

# Check Stripe keys
DEV_KEY=$(grep REACT_APP_STRIPE_PUBLISHABLE_KEY .env.development | cut -d'=' -f2)
PROD_KEY=$(grep REACT_APP_STRIPE_PUBLISHABLE_KEY .env.production | cut -d'=' -f2)

if [[ $DEV_KEY != pk_test_YOUR_TEST_PUBLISHABLE_KEY_HERE* ]]; then
    echo "❌ Development key is not a test key"
    exit 1
fi

if [[ $PROD_KEY != pk_live_YOUR_LIVE_PUBLISHABLE_KEY_HERE* ]]; then
    echo "❌ Production key is not a live key"
    exit 1
fi

echo "✅ Environment validation passed"
```

### 2. Build and Deploy Script

```bash
#!/bin/bash
# deploy.sh

ENVIRONMENT=$1

if [ "$ENVIRONMENT" = "dev" ]; then
    echo "Deploying to development..."
    npm run build:dev
    firebase deploy --only hosting:epc-ai-test
elif [ "$ENVIRONMENT" = "prod" ]; then
    echo "Deploying to production..."
    npm run build:prod
    firebase deploy --only hosting:epc-ai-live
else
    echo "Usage: ./deploy.sh [dev|prod]"
    exit 1
fi
```

## Testing Checklist

### Pre-Testing Checklist

- [ ] Environment files are properly configured
- [ ] Stripe keys are correct for environment
- [ ] Price IDs are set and valid
- [ ] Backend environment is correctly set
- [ ] Build process works without errors
- [ ] Deployment is successful

### Payment Testing Checklist

- [ ] Test successful payments with test cards
- [ ] Test failed payments with error cards
- [ ] Test 3D Secure authentication
- [ ] Test payment intent creation
- [ ] Test payment confirmation
- [ ] Test error handling and user feedback
- [ ] Test email notifications

### Security Testing Checklist

- [ ] No hardcoded keys in source code
- [ ] Environment variables are properly used
- [ ] HTTPS is enforced
- [ ] Sensitive data is not logged
- [ ] Error messages don't expose sensitive information

### Performance Testing Checklist

- [ ] Page load times are acceptable
- [ ] Payment processing is fast
- [ ] Function response times are good
- [ ] No memory leaks
- [ ] Concurrent requests are handled properly

## Troubleshooting

### Common Issues and Solutions

#### Environment Variables Not Loading

```bash
# Check if .env file exists
ls -la .env*

# Check if variables are properly formatted
cat .env.development | grep REACT_APP_STRIPE

# Restart development server
npm start
```

#### Stripe Keys Mismatch

```bash
# Check which key is being used
grep -r "pk_test\|pk_live" build/static/js/

# Clear build cache
rm -rf build/
npm run build:dev
```

#### Function Environment Issues

```bash
# Check function logs
firebase functions:log --only createPaymentIntent

# Verify environment file loading
firebase functions:log --only createPaymentIntent | grep "Loading environment variables"

# Redeploy functions
firebase deploy --only functions
```

#### Payment Intent Errors

```bash
# Check Stripe dashboard for errors
# Verify price IDs are correct
# Check if test/live mode matches
# Verify currency and amount formats
```

## Conclusion

This testing guide provides comprehensive coverage for testing the EPC AI Stripe integration across development and production environments. Regular testing using these methods ensures the payment system remains reliable and secure.

### Key Recommendations

1. **Always use penny testing for live environment**
2. **Maintain separate test and live Stripe accounts**
3. **Regularly validate environment variables**
4. **Test error scenarios thoroughly**
5. **Monitor function logs for issues**
6. **Keep testing documentation updated**

### Next Steps

1. Implement automated testing scripts
2. Set up monitoring and alerting
3. Create staging environment for testing
4. Implement CI/CD pipeline with testing
5. Regular security audits
6. Performance monitoring and optimization
