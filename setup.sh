#!/bin/bash

# Backend setup
cd "$(dirname "$0")"

# Install backend dependencies
echo "Installing backend dependencies..."
npm install

# Setup database
echo "Setting up database..."
npm run setup-db

# Install frontend dependencies
cd client
echo "Installing frontend dependencies..."
npm install

echo "Setup complete!"
echo ""
echo "To run the application:"
echo "Terminal 1 (Backend): cd $(dirname "$0") && npm run dev"
echo "Terminal 2 (Frontend): cd $(dirname "$0")/client && npm run dev"
