#!/bin/bash

# GitHub Push Instructions for Bhawesh's Portfolio
# Username: Bhuvi-2003

echo "🚀 Setting up GitHub repository..."

# Step 1: Create a new repository on GitHub
echo ""
echo "📝 STEP 1: Create a new GitHub repository"
echo "=========================================="
echo "1. Go to: https://github.com/new"
echo "2. Repository name: portfolio (or any name you prefer)"
echo "3. Description: My professional portfolio - Full Stack Developer"
echo "4. Keep it Public"
echo "5. DO NOT initialize with README, .gitignore, or license"
echo "6. Click 'Create repository'"
echo ""
echo "Press Enter after you've created the repository..."
read

# Step 2: Add remote and push
echo ""
echo "📤 STEP 2: Pushing to GitHub..."
echo "================================"

cd /app

# Remove any existing remote
git remote remove origin 2>/dev/null

# Add your GitHub repository as remote
git remote add origin https://github.com/Bhuvi-2003/portfolio.git

# Push to GitHub
echo "Pushing to GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "✅ SUCCESS! Your portfolio is now on GitHub!"
echo ""
echo "🔗 Your repository: https://github.com/Bhuvi-2003/portfolio"
echo ""
echo "📥 To clone it on your local machine:"
echo "git clone https://github.com/Bhuvi-2003/portfolio.git"
echo ""
echo "🌐 Live Portfolio: https://tech-folio-77.preview.emergentagent.com"
