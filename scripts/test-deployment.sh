#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

echo "🧪 Testing Deployment Script Integration"
echo "========================================"
echo ""

# Test 1: Check if stripe-env-check.sh exists
print_info "Test 1: Checking if stripe-env-check.sh exists..."
if [ -f "scripts/stripe-env-check.sh" ]; then
    print_success "stripe-env-check.sh found"
else
    print_error "stripe-env-check.sh not found"
    exit 1
fi

# Test 2: Check if deploy.sh exists
print_info "Test 2: Checking if deploy.sh exists..."
if [ -f "scripts/deploy.sh" ]; then
    print_success "deploy.sh found"
else
    print_error "deploy.sh not found"
    exit 1
fi

# Test 3: Test stripe-env-check.sh execution
print_info "Test 3: Testing stripe-env-check.sh execution..."
if bash scripts/stripe-env-check.sh > /dev/null 2>&1; then
    print_success "stripe-env-check.sh executed successfully"
else
    print_error "stripe-env-check.sh failed to execute"
    exit 1
fi

# Test 4: Test deploy.sh help
print_info "Test 4: Testing deploy.sh help..."
if bash scripts/deploy.sh --help > /dev/null 2>&1; then
    print_success "deploy.sh help works"
else
    print_error "deploy.sh help failed"
    exit 1
fi

# Test 5: Test deploy.sh validation integration
print_info "Test 5: Testing deploy.sh validation integration..."
# Create a temporary test to see if validation runs
if grep -q "stripe-env-check.sh" scripts/deploy.sh; then
    print_success "stripe-env-check.sh is integrated in deploy.sh"
else
    print_error "stripe-env-check.sh is not integrated in deploy.sh"
    exit 1
fi

echo ""
print_success "🎉 All deployment integration tests passed!"
echo ""
print_info "You can now use:"
echo "  bash scripts/deploy.sh dev     # Deploy to development"
echo "  bash scripts/deploy.sh prod    # Deploy to production"
echo "  bash scripts/deploy.sh functions # Deploy functions only" 