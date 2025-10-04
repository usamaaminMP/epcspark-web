#!/bin/bash

echo "🔍 Validating EPC AI environment setup..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ $2${NC}"
    else
        echo -e "${RED}❌ $2${NC}"
        exit 1
    fi
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Please run this script from the epcai-website directory${NC}"
    exit 1
fi

echo "📁 Checking environment files..."

# Check environment files exist
if [ ! -f ".env.development" ]; then
    print_status 1 ".env.development not found"
fi
print_status 0 ".env.development exists"

if [ ! -f ".env.production" ]; then
    print_status 1 ".env.production not found"
fi
print_status 0 ".env.production exists"

# Check backend environment files
if [ ! -f "functions/.env.test" ]; then
    print_status 1 "functions/.env.test not found"
fi
print_status 0 "functions/.env.test exists"

if [ ! -f "functions/.env.live" ]; then
    print_status 1 "functions/.env.live not found"
fi
print_status 0 "functions/.env.live exists"

echo ""
echo "🔑 Validating Stripe keys..."

# Check development environment
DEV_KEY=$(grep REACT_APP_STRIPE_PUBLISHABLE_KEY .env.development | cut -d'=' -f2)
if [ -z "$DEV_KEY" ]; then
    print_status 1 "Development Stripe publishable key not found"
fi

if [[ $DEV_KEY != pk_test_* ]]; then
    print_status 1 "Development key is not a test key (should start with pk_test_)"
fi
print_status 0 "Development key is a valid test key"

# Check production environment
PROD_KEY=$(grep REACT_APP_STRIPE_PUBLISHABLE_KEY .env.production | cut -d'=' -f2)
if [ -z "$PROD_KEY" ]; then
    print_status 1 "Production Stripe publishable key not found"
fi

if [[ $PROD_KEY != pk_live_* ]]; then
    print_status 1 "Production key is not a live key (should start with pk_live_)"
fi
print_status 0 "Production key is a valid live key"

echo ""
echo "💰 Validating Price IDs..."

# Check if all required price IDs are set in development
DEV_PRICE_IDS=(
    "REACT_APP_STRIPE_MONTH_STANDARD_KEY"
    "REACT_APP_STRIPE_YEARLY_STANDARD_KEY"
    "REACT_APP_STRIPE_MONTH_PRO_KEY"
    "REACT_APP_STRIPE_YEARLY_PRO_KEY"
    "REACT_APP_STRIPE_MONTH_ULTIMATE_KEY"
    "REACT_APP_STRIPE_YEARLY_ULTIMATE_KEY"
)

for price_id in "${DEV_PRICE_IDS[@]}"; do
    if ! grep -q "^$price_id=" .env.development; then
        print_warning "Development $price_id not set"
    else
        print_status 0 "Development $price_id is set"
    fi
done

# Check if all required price IDs are set in production
PROD_PRICE_IDS=(
    "REACT_APP_STRIPE_MONTH_STANDARD_KEY"
    "REACT_APP_STRIPE_YEARLY_STANDARD_KEY"
    "REACT_APP_STRIPE_MONTH_PRO_KEY"
    "REACT_APP_STRIPE_YEARLY_PRO_KEY"
    "REACT_APP_STRIPE_MONTH_ULTIMATE_KEY"
    "REACT_APP_STRIPE_YEARLY_ULTIMATE_KEY"
)

for price_id in "${PROD_PRICE_IDS[@]}"; do
    if ! grep -q "^$price_id=" .env.production; then
        print_warning "Production $price_id not set"
    else
        print_status 0 "Production $price_id is set"
    fi
done

echo ""
echo "🔒 Validating backend secret keys..."

# Check backend test secret key
TEST_SECRET=$(grep STRIPE_SECRET_KEY functions/.env.test | cut -d'=' -f2)
if [ -z "$TEST_SECRET" ]; then
    print_status 1 "Test secret key not found"
fi

if [[ $TEST_SECRET != sk_test_* ]]; then
    print_status 1 "Test secret key is not a test key (should start with sk_test_)"
fi
print_status 0 "Test secret key is valid"

# Check backend live secret key
LIVE_SECRET=$(grep STRIPE_SECRET_KEY functions/.env.live | cut -d'=' -f2)
if [ -z "$LIVE_SECRET" ]; then
    print_status 1 "Live secret key not found"
fi

if [[ $LIVE_SECRET != sk_live_* ]]; then
    print_status 1 "Live secret key is not a live key (should start with sk_live_)"
fi
print_status 0 "Live secret key is valid"

echo ""
echo "🔍 Checking for hardcoded keys..."

# Check for hardcoded keys in source code
if grep -r "pk_test\|pk_live\|sk_test\|sk_live" src/ --exclude="*.env*" 2>/dev/null; then
    print_warning "Found potential hardcoded keys in source code"
else
    print_status 0 "No hardcoded keys found in source code"
fi

echo ""
echo "📊 Environment Summary:"
echo "   Development: $(grep -c REACT_APP_STRIPE .env.development) Stripe variables"
echo "   Production:  $(grep -c REACT_APP_STRIPE .env.production) Stripe variables"
echo "   Backend Test: $(grep -c STRIPE functions/.env.test) Stripe variables"
echo "   Backend Live: $(grep -c STRIPE functions/.env.live) Stripe variables"

echo ""
echo -e "${GREEN}🎉 Environment validation completed!${NC}"
echo ""
echo "Next steps:"
echo "1. Run: npm run build:dev (for development)"
echo "2. Run: npm run build:prod (for production)"
echo "3. Deploy with: firebase deploy --only hosting:epc-ai-test"
echo "4. Deploy functions with: firebase deploy --only functions" 