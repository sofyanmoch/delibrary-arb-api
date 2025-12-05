#!/bin/bash

# Backend Setup Script
# Automatically configures backend with deployed contract address

set -e

echo "========================================="
echo "Backend Setup for BookLending"
echo "========================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ️  $1${NC}"
}

# Check if deployment-info.json exists
DEPLOYMENT_FILE="../truffle/deployment-info.json"

if [ ! -f "$DEPLOYMENT_FILE" ]; then
    print_error "Deployment info not found!"
    echo ""
    echo "Please deploy the contract first:"
    echo "  cd ../truffle"
    echo "  ./quick-start.sh"
    exit 1
fi

print_success "Found deployment info"

# Extract contract address
BOOK_LENDING_ADDRESS=$(cat "$DEPLOYMENT_FILE" | grep "bookLending" | cut -d'"' -f4)

if [ -z "$BOOK_LENDING_ADDRESS" ]; then
    print_error "Could not extract contract address from deployment-info.json"
    exit 1
fi

print_success "Contract address: $BOOK_LENDING_ADDRESS"
echo ""

# Install dependencies
echo "Step 1: Installing dependencies..."
if [ ! -d "node_modules" ]; then
    npm install
    print_success "Dependencies installed"
else
    print_success "Dependencies already installed"
fi
echo ""

# Create .env file
echo "Step 2: Creating .env file..."
if [ -f ".env" ]; then
    print_info "Backing up existing .env to .env.backup"
    cp .env .env.backup
fi

cat > .env << EOF
# Server Configuration
PORT=3000

# Blockchain Configuration - Local Development
RPC_URL=http://127.0.0.1:8545

# Contract Address (Auto-configured)
CONTRACT_ADDRESS=$BOOK_LENDING_ADDRESS

# Network
NETWORK=development
EOF

print_success ".env file created"
echo ""

# Display configuration
echo "========================================="
echo "Configuration Summary"
echo "========================================="
echo "PORT:             3000"
echo "RPC_URL:          http://127.0.0.1:8545"
echo "CONTRACT_ADDRESS: $BOOK_LENDING_ADDRESS"
echo "NETWORK:          development"
echo ""

# Display next steps
echo "========================================="
echo "Setup Complete!"
echo "========================================="
echo ""
echo "To start the backend server:"
echo "  npm start"
echo ""
echo "Or for development with auto-reload:"
echo "  npm run dev"
echo ""
echo "Test the API with:"
echo "  curl http://localhost:3000/health"
echo "  curl http://localhost:3000/api/booklending/total-books"
echo "  curl http://localhost:3000/api/booklending/leaderboard?limit=10"
echo ""

print_success "✨ Backend is ready!"
echo ""
