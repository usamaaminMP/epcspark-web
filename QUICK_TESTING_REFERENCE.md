# EPC AI - Quick Testing Reference

## 🚀 Quick Commands

### Environment Validation

```bash
# Validate all environment files and keys
./scripts/validate-env.sh

# Check specific environment variables
echo $REACT_APP_STRIPE_PUBLISHABLE_KEY
cat .env.development | grep REACT_APP_STRIPE
```

### Development Testing

```bash
# Deploy to test environment
./scripts/deploy.sh dev --validate

# Build and deploy manually
npm run build:dev
firebase deploy --only hosting:epc-ai-test

# Test site: https://epc-ai-test.web.app
```

### Production Testing

```bash
# Deploy to production (with confirmation)
./scripts/deploy.sh prod --validate

# Build and deploy manually
npm run build:prod
firebase deploy --only hosting:epc-ai-live

# Live site: https://epc-ai-live.web.app
```

### Backend Testing

```bash
# Deploy functions only
./scripts/deploy.sh functions

# Check function logs
firebase functions:log --only createPaymentIntent

# Test function directly
curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000, "currency": "gbp"}'
```

## 🧪 Test Cards

### Successful Payments (Test Mode)

```
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits
```

### Failed Payments (Test Mode)

```
Card: 4000 0000 0000 0002 (Declined)
Card: 4000 0000 0000 9995 (Insufficient funds)
Card: 4000 0000 0000 9987 (Lost card)
Card: 4000 0000 0000 9979 (Stolen card)
```

### 3D Secure (Test Mode)

```
Card: 4000 0025 0000 3155 (Requires authentication)
```

## 🔍 Verification Commands

### Check Build Output

```bash
# Verify test keys in build
grep -r "pk_test" build/static/js/

# Verify live keys in build
grep -r "pk_live" build/static/js/

# Check for hardcoded keys
grep -r "pk_test\|pk_live\|sk_test\|sk_live" src/ --exclude="*.env*"
```

### Check Environment Loading

```bash
# Frontend environment
cat .env.development | grep REACT_APP_STRIPE

# Backend environment
cat functions/.env.test
cat functions/.env.live

# Function logs
firebase functions:log --only createPaymentIntent | grep "Loading environment variables"
```

## 🛠️ Troubleshooting

### Common Issues

#### Environment Variables Not Loading

```bash
# Check if .env file exists
ls -la .env*

# Restart development server
npm start

# Clear build cache
rm -rf build/
npm run build:dev
```

#### Stripe Keys Mismatch

```bash
# Check which key is being used
grep -r "pk_test\|pk_live" build/static/js/

# Clear build and rebuild
rm -rf build/
npm run build:dev
```

#### Function Environment Issues

```bash
# Check function logs
firebase functions:log --only createPaymentIntent

# Redeploy functions
firebase deploy --only functions
```

## 📋 Testing Checklist

### Pre-Testing

- [ ] Environment validation passes
- [ ] Correct Stripe keys for environment
- [ ] Price IDs are set
- [ ] Backend environment is correct
- [ ] Build completes without errors

### Payment Testing

- [ ] Test successful payments
- [ ] Test failed payments
- [ ] Test 3D Secure
- [ ] Test error handling
- [ ] Verify email notifications

### Security Testing

- [ ] No hardcoded keys
- [ ] HTTPS enforced
- [ ] Sensitive data not logged
- [ ] Error messages don't expose secrets

## 🎯 Penny Testing Setup

### For Live Environment Testing

```bash
# Create penny products in Stripe Dashboard
# Update .env.production with penny price IDs:

REACT_APP_STRIPE_MONTH_STANDARD_KEY=price_live_penny_standard_monthly  # £0.01
REACT_APP_STRIPE_YEARLY_STANDARD_KEY=price_live_penny_standard_yearly  # £0.01
REACT_APP_STRIPE_MONTH_PRO_KEY=price_live_penny_pro_monthly           # £0.01
REACT_APP_STRIPE_YEARLY_PRO_KEY=price_live_penny_pro_yearly           # £0.01
REACT_APP_STRIPE_MONTH_ULTIMATE_KEY=price_live_penny_ultimate_monthly # £0.01
REACT_APP_STRIPE_YEARLY_ULTIMATE_KEY=price_live_penny_ultimate_yearly # £0.01
```

## 🔄 Environment Switching

### Switch to Test Environment

```bash
# Update functions/index.js
const envFile = ".env.test";

# Deploy functions
./scripts/deploy.sh functions
```

### Switch to Live Environment

```bash
# Update functions/index.js
const envFile = ".env.live";

# Deploy functions
./scripts/deploy.sh functions
```

## 📊 Monitoring

### Check Deployment Status

```bash
# Hosting status
firebase hosting:list

# Functions status
firebase functions:list

# Recent logs
firebase functions:log --only createPaymentIntent | tail -10
```

### Performance Monitoring

```bash
# Test function response time
time curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000, "currency": "gbp"}'

# Load testing
for i in {1..5}; do
  curl -X POST https://us-central1-epc-ai-project.cloudfunctions.net/createPaymentIntent \
    -H "Content-Type: application/json" \
    -d '{"amount": 1000, "currency": "gbp"}' &
done
wait
```

## 🚨 Emergency Procedures

### Rollback to Previous Version

```bash
# Check deployment history
firebase hosting:releases:list

# Rollback to previous version
firebase hosting:releases:rollback
```

### Disable Functions

```bash
# Disable function (emergency)
firebase functions:config:set disabled=true
firebase deploy --only functions
```

### Quick Environment Check

```bash
# One-liner to check current environment
echo "Frontend: $(grep REACT_APP_STRIPE_PUBLISHABLE_KEY .env.development | cut -d'=' -f2 | cut -c1-8)..."
echo "Backend: $(firebase functions:log --only createPaymentIntent | grep 'Loading environment variables' | tail -1)"
```

---

**Remember**: Always test in development environment first, then proceed to production with penny testing!
