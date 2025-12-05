#!/bin/bash

# Update Backend Configuration for Arbitrum Sepolia

echo "========================================="
echo "Update Backend for Arbitrum Sepolia"
echo "========================================="
echo ""

# Contract addresses
BOOK_LENDING="0x53533CA4dfcCCAa0451b92EA6FFcA795680012F5"
BOOK_TOKEN="0xb3F05BE3199539e47DDd425ABBB94E45d1A2dbe8"
RPC_URL="https://sepolia-rollup.arbitrum.io/rpc"

echo "Updating backend/.env with Arbitrum Sepolia configuration..."
echo ""

# Create or update .env
cat > .env << EOF
# Server Configuration
PORT=3000

# Blockchain Configuration - Arbitrum Sepolia
RPC_URL=$RPC_URL

# Contract Address (Arbitrum Sepolia)
CONTRACT_ADDRESS=$BOOK_LENDING

# Network
NETWORK=arbitrumSepolia
EOF

echo "✅ .env file updated!"
echo ""
echo "Configuration:"
echo "  PORT:             3000"
echo "  RPC_URL:          $RPC_URL"
echo "  CONTRACT_ADDRESS: $BOOK_LENDING"
echo "  NETWORK:          arbitrumSepolia"
echo ""
echo "Book Token Address: $BOOK_TOKEN"
echo ""
echo "🔗 View contracts on Arbiscan:"
echo "  BookLending: https://sepolia.arbiscan.io/address/$BOOK_LENDING"
echo "  BookToken:   https://sepolia.arbiscan.io/address/$BOOK_TOKEN"
echo ""
echo "To start the backend:"
echo "  npm start"
echo ""
