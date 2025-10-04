#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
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

# Function to show usage
show_usage() {
    echo "Usage: $0 [dev|prod|functions] [options]"
    echo ""
    echo "Commands:"
    echo "  dev       - Deploy to development environment (test site)"
    echo "  prod      - Deploy to production environment (live site)"
    echo "  functions - Deploy only Firebase functions"
    echo ""
    echo "Options:"
    echo "  --clean    - Clean build directory before building"
    echo "  --help     - Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 dev                    # Deploy to development"
    echo "  $0 prod                   # Deploy to production (includes Stripe validation)"
    echo "  $0 functions              # Deploy only functions"
    echo "  $0 dev --clean            # Clean build before deployment"
    echo ""
    echo "Note: Stripe environment validation runs automatically for all deployments."
}

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    print_error "Please run this script from the epcai-website directory"
    exit 1
fi

# Parse command line arguments
ENVIRONMENT=""
CLEAN=false

while [[ $# -gt 0 ]]; do
    case $1 in
        dev|prod|functions)
            ENVIRONMENT="$1"
            shift
            ;;
        --clean)
            CLEAN=true
            shift
            ;;
        --help)
            show_usage
            exit 0
            ;;
        *)
            print_error "Unknown option: $1"
            show_usage
            exit 1
            ;;
    esac
done

# Check if environment is specified
if [ -z "$ENVIRONMENT" ]; then
    print_error "Please specify an environment (dev|prod|functions)"
    show_usage
    exit 1
fi

echo "🚀 EPC AI Deployment Script"
echo "Environment: $ENVIRONMENT"
echo "Clean build: $CLEAN"
echo ""

# Run Stripe environment validation
print_info "Running Stripe environment validation..."
if [ -f "scripts/stripe-env-check.sh" ]; then
    bash scripts/stripe-env-check.sh
    if [ $? -ne 0 ]; then
        print_error "Stripe environment validation failed. Please fix the issues before deploying."
        exit 1
    fi
    print_success "Stripe environment validation passed!"
else
    print_warning "Stripe environment check script not found. Skipping validation."
fi
echo ""

# Deploy functions only
if [ "$ENVIRONMENT" = "functions" ]; then
    print_info "Deploying Firebase functions..."
    
    # Check current function environment
    print_info "Current function environment:"
    firebase functions:log --only createPaymentIntent | grep "Loading environment variables" | tail -1
    
    # Deploy functions
    firebase deploy --only functions
    
    if [ $? -eq 0 ]; then
        print_success "Functions deployed successfully!"
        
        # Show function status
        print_info "Function status:"
        firebase functions:list
        
        # Show recent logs
        print_info "Recent function logs:"
        firebase functions:log --only createPaymentIntent | tail -5
    else
        print_error "Function deployment failed!"
        exit 1
    fi
    
    exit 0
fi

# Deploy frontend
if [ "$ENVIRONMENT" = "dev" ]; then
    print_info "Deploying to development environment..."
    
    # Clean build if requested
    if [ "$CLEAN" = true ]; then
        print_info "Cleaning build directory..."
        rm -rf build/
    fi
    
    # Build development version
    print_info "Building development version..."
    npm run build:dev
    
    if [ $? -ne 0 ]; then
        print_error "Build failed!"
        exit 1
    fi
    
    # Verify build output with comprehensive check
    print_info "Verifying build output..."
    if [ -f "scripts/stripe-env-check.sh" ]; then
        # Run focused build verification
        if grep -q "pk_test" build/static/js/*.js; then
            print_success "Test keys found in build"
        else
            print_error "Test keys not found in build!"
            exit 1
        fi
        
        if grep -q "pk_live" build/static/js/*.js; then
            print_error "Live keys found in development build!"
            exit 1
        fi
    else
        print_warning "Stripe check script not found, using basic verification"
        if grep -q "pk_test" build/static/js/*.js; then
            print_success "Test keys found in build"
        else
            print_error "Test keys not found in build!"
            exit 1
        fi
    fi
    
    # Deploy to test site
    print_info "Deploying to test site..."
    firebase deploy --only hosting:epc-ai-test
    
    if [ $? -eq 0 ]; then
        print_success "Development deployment completed!"
        print_info "Test site: https://epc-ai-test.web.app"
    else
        print_error "Development deployment failed!"
        exit 1
    fi
    
elif [ "$ENVIRONMENT" = "prod" ]; then
    print_info "Deploying to production environment..."
    
    # Confirm production deployment
    echo ""
    print_warning "⚠️  WARNING: You are about to deploy to PRODUCTION!"
    print_warning "This will use LIVE Stripe keys and process real payments."
    echo ""
    read -p "Are you sure you want to continue? (yes/no): " confirm
    
    if [ "$confirm" != "yes" ]; then
        print_info "Production deployment cancelled."
        exit 0
    fi
    
    # Clean build if requested
    if [ "$CLEAN" = true ]; then
        print_info "Cleaning build directory..."
        rm -rf build/
    fi
    
    # Build production version
    print_info "Building production version..."
    npm run build:prod
    
    if [ $? -ne 0 ]; then
        print_error "Build failed!"
        exit 1
    fi
    
    # Verify build output with comprehensive check
    print_info "Verifying build output..."
    if [ -f "scripts/stripe-env-check.sh" ]; then
            # Run focused build verification
    if grep -q "pk_live" build/static/js/*.js; then
      print_success "Live keys found in build"
    else
      print_error "Live keys not found in build!"
      exit 1
    fi
        
                if grep -q "pk_test" build/static/js/*.js; then
          print_error "Test keys found in production build!"
          exit 1
        fi
    else
        print_warning "Stripe check script not found, using basic verification"
        if grep -q "pk_live" build/static/js/*.js; then
            print_success "Live keys found in build"
        else
            print_error "Live keys not found in build!"
            exit 1
        fi
    fi
    
    # Deploy to live site
    print_info "Deploying to live site..."
    firebase deploy --only hosting:epc-ai-live
    
    if [ $? -eq 0 ]; then
        print_success "Production deployment completed!"
        print_info "Live site: https://epc-ai-live.web.app"
        
        # Remind about backend environment
        print_warning "⚠️  Remember to update backend to use live environment:"
        print_info "1. Update functions/index.js to use .env.live"
        print_info "2. Run: $0 functions"
    else
        print_error "Production deployment failed!"
        exit 1
    fi
fi

echo ""
print_success "🎉 Deployment completed successfully!"
echo ""
print_info "Next steps:"
if [ "$ENVIRONMENT" = "dev" ]; then
    echo "1. Test the payment flow at: https://epc-ai-test.web.app"
    echo "2. Use test cards for payment testing"
    echo "3. Check function logs: firebase functions:log --only createPaymentIntent"
elif [ "$ENVIRONMENT" = "prod" ]; then
    echo "1. Test the payment flow at: https://epc-ai-live.web.app"
    echo "2. Use penny testing for live payments"
    echo "3. Monitor function logs for any issues"
fi 