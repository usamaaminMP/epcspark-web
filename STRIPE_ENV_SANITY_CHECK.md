# Stripe Environment Sanity Check

This guide helps you ensure your Stripe API keys are correctly configured for development, testing, and production in your React + Firebase project.

---

## 🚦 Automated Check: `stripe-env-check.sh`

**Location:** `scripts/stripe-env-check.sh`

### How to Use

1. **Run the script from the project root:**
   ```sh
   bash scripts/stripe-env-check.sh
   ```
2. **Review the output:**

   - Warnings/errors will be shown in color.
   - The script will exit nonzero if a critical issue is found.

3. **Integrated with deployment:** The script runs automatically with every deployment:

   ```sh
   bash scripts/deploy.sh dev     # Development deployment with validation
   bash scripts/deploy.sh prod    # Production deployment with validation
   bash scripts/deploy.sh functions # Functions deployment with validation
   ```

4. **Test the integration:**
   ```sh
   bash scripts/test-deployment.sh
   ```

---

## 🔄 Deployment Integration

The Stripe environment check is now **automatically integrated** into your deployment process:

- **Every deployment** runs the Stripe environment validation
- **No manual intervention** required - validation happens automatically
- **Fails fast** - deployment stops if environment issues are detected
- **Comprehensive checks** - validates both frontend and backend environments

### Deployment Commands

```sh
# Development deployment (with validation)
bash scripts/deploy.sh dev

# Production deployment (with validation)
bash scripts/deploy.sh prod

# Functions only deployment (with validation)
bash scripts/deploy.sh functions

# Clean build + deployment
bash scripts/deploy.sh prod --clean
```

---

## 📝 Manual Checklist

- [ ] Only one relevant `.env` file exists during production build (`.env` with live key).
- [ ] No `.env.development`, `.env.local`, or other `.env.*` files present during production build.
- [ ] `.env.production` is copied to `.env` before building for production.
- [ ] All Stripe keys in `.env*` files are correct for the intended environment.
- [ ] No hardcoded Stripe keys in the source code (`src/`).
- [ ] Build output (`build/static/js/`) contains only the expected Stripe key.
- [ ] Backend (functions) uses the correct `.env.live` or `.env.test` as appropriate.

---

## 🛠️ Troubleshooting Tips

- **Test key in production?**

  - Check for leftover `.env.development` or `.env.local` files.
  - Ensure `.env` contains only the live key before building.
  - Clean build artifacts: `npm run clean` and remove `node_modules/.cache`.
  - Rebuild and redeploy.

- **No key or wrong key in build output?**

  - Confirm environment variables are set before build.
  - Check for typos in variable names.

- **Backend mismatch?**

  - Ensure correct `.env.live` or `.env.test` is present in `functions/`.
  - Redeploy Firebase Functions after any env change.

- **Still stuck?**
  - Use the script to scan for keys in build and source.
  - Try Firebase Hosting preview channels to rule out CDN caching.

---

## 📋 Reference

- [Stripe API Keys Docs](https://stripe.com/docs/keys)
- [Create React App Env Docs](https://create-react-app.dev/docs/adding-custom-environment-variables/)
- [Firebase Functions Env Docs](https://firebase.google.com/docs/functions/config-env)
