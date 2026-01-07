#!/bin/bash

# GoGreen - Quick Start Script
# Run this after cloning the repository

echo "🌱 GoGreen Website - Quick Start"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo "📥 Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    echo ""
    
    echo "🚀 Starting development server..."
    echo ""
    echo "   Your site will be available at:"
    echo "   👉 http://localhost:4321"
    echo ""
    echo "   Press Ctrl+C to stop the server"
    echo ""
    
    npm run dev
else
    echo "❌ Failed to install dependencies"
    echo "   Try running: npm install"
    exit 1
fi
