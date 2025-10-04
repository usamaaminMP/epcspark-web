# EPC AI Deployment Guide

This guide covers the automated deployment process with integrated Stripe environment validation.

---

## 🚀 Quick Start

### Development Deployment

```sh
bash scripts/deploy.sh dev
```

### Production Deployment

```sh
bash scripts/deploy.sh prod
```

### Functions Only

```sh
bash scripts/deploy.sh functions
```

---

## 🔧 What's New: Automated Stripe Validation

Every deployment now **automatically** runs comprehensive Stripe environment checks:

✅ **Environment Files**: Validates all `.env*` files in frontend and backend  
✅ **Key Consistency**: Ensures test/live keys match the deployment environment  
✅ **Build Verification**: Confirms correct keys are in the build output  
✅ **Source Code Scan**: Detects any hardcoded Stripe keys  
✅ **Backend Sync**: Validates Firebase Functions environment

**No more manual checks required!** The deployment will fail fast if any issues are detected.

---

## 📋 Deployment Process

### 1. **Pre-deployment Validation**

- Stripe environment sanity check runs automatically
- Validates frontend and backend environment files
- Scans build output for correct keys
- Checks source code for hardcoded keys

### 2. **Build Process**

- Cleans build directory (if `--clean` flag used)
- Builds with correct environment variables
- Verifies build output contains expected keys

### 3. **Deployment**

- Deploys to appropriate Firebase hosting target
- Shows deployment status and URLs
- Provides next steps and reminders

---

## 🛠️ Available Commands

| Command                            | Description                       | Validation   |
| ---------------------------------- | --------------------------------- | ------------ |
| `bash scripts/deploy.sh dev`       | Deploy to development (test site) | ✅ Automatic |
| `bash scripts/deploy.sh prod`      | Deploy to production (live site)  | ✅ Automatic |
| `bash scripts/deploy.sh functions` | Deploy Firebase functions only    | ✅ Automatic |
| `bash scripts/deploy.sh --help`    | Show help and usage               | -            |

### Options

- `--clean`: Clean build directory before building
- `--help`: Show detailed help information

---

## 🧪 Testing

### Test the Integration

```sh
bash scripts/test-deployment.sh
```

### Manual Environment Check

```sh
bash scripts/stripe-env-check.sh
```

---

## 📚 Related Documentation

- [Stripe Environment Sanity Check](STRIPE_ENV_SANITY_CHECK.md) - Detailed validation guide
- [Testing Guide](TESTING_GUIDE.md) - Testing procedures
- [Live Penny Testing Plan](LIVE_PENNY_TESTING_PLAN.md) - Production testing

---

## 🚨 Troubleshooting

### Deployment Fails with Environment Error

1. Run `bash scripts/stripe-env-check.sh` to see detailed issues
2. Check environment files are correct for target environment
3. Ensure no conflicting `.env*` files exist
4. Clean build and retry: `bash scripts/deploy.sh prod --clean`

### Still Having Issues?

1. Check the [Stripe Environment Sanity Check](STRIPE_ENV_SANITY_CHECK.md) guide
2. Review the troubleshooting section in the sanity check guide
3. Verify all environment files are properly configured

---

## 🔗 Useful Links

- **Development Site**: https://epc-ai-test.web.app
- **Production Site**: https://epc-ai-live.web.app
- **Firebase Console**: https://console.firebase.google.com
- **Stripe Dashboard**: https://dashboard.stripe.com
