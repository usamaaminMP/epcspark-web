#!/bin/bash
set -e

RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
NC='\033[0m'

warn() { echo -e "${YELLOW}WARNING:${NC} $1"; }
fail() { echo -e "${RED}ERROR:${NC} $1"; exit 1; }
info() { echo -e "${GREEN}$1${NC}"; }

# 1. List .env* files
info "\n[1/6] Listing .env* files in project root and functions/"
ls -l .env* 2>/dev/null || echo "No .env* files in root."
ls -l functions/.env* 2>/dev/null || echo "No .env* files in functions/."

# 2. Print contents (masking keys)
print_env_masked() {
  local file="$1"
  if [ -f "$file" ]; then
    echo "\n$file:"
    while IFS= read -r line; do
      if [[ "$line" =~ ^(REACT_APP_STRIPE_PUBLISHABLE_KEY|STRIPE_SECRET_KEY|STRIPE_API_KEY|STRIPE_KEY)= ]]; then
        key="${line%%=*}"
        val="${line#*=}"
        masked="${val:0:4}...${val: -4}"
        echo "$key=$masked"
      else
        echo "$line"
      fi
    done < "$file"
  fi
}

info "\n[2/6] Printing relevant .env* contents (keys masked)"
for f in .env .env.production .env.development .env.local; do print_env_masked "$f"; done
for f in functions/.env functions/.env.live functions/.env.test; do print_env_masked "$f"; done

# 3. Warn if both .env and .env.development exist
if [ -f .env ] && [ -f .env.development ]; then
  warn ".env and .env.development both exist. This can cause key leakage in production builds!"
fi

# 4. Scan build output for Stripe keys
info "\n[4/6] Scanning build/static/js/*.js for pk_test or pk_live keys"
js_files=(build/static/js/*.js)
if [ -e "${js_files[0]}" ]; then
  grep -Eo 'pk_(test|live)_[A-Za-z0-9]+' "${js_files[@]}" || info "No Stripe keys found in build output."
else
  warn "No build/static/js/*.js files found. Did you run 'npm run build'?"
fi

# 5. Search src/ for hardcoded Stripe keys
info "\n[5/6] Searching src/ for hardcoded pk_test or pk_live keys"
grep -rE 'pk_(test|live)_[A-Za-z0-9]+' src/ || info "No hardcoded Stripe keys found in src/."

# 6. Summary
info "\n[6/6] Stripe environment sanity check complete."

# Exit nonzero if any warnings/errors above
if [ -f .env ] && [ -f .env.development ]; then
  fail ".env and .env.development both exist. Resolve before production build."
fi

exit 0 