#!/bin/bash

echo "Setting up HybidAds Calculator App..."

# Install dependencies
echo "Installing npm dependencies..."
npm install

# Make gradlew executable
echo "Making gradlew executable..."
chmod +x android/gradlew

# Create necessary directories
echo "Creating asset directories..."
mkdir -p assets
mkdir -p android/app/src/main/res/mipmap-hdpi
mkdir -p android/app/src/main/res/mipmap-mdpi
mkdir -p android/app/src/main/res/mipmap-xhdpi
mkdir -p android/app/src/main/res/mipmap-xxhdpi
mkdir -p android/app/src/main/res/mipmap-xxxhdpi

echo "Setup complete!"
echo ""
echo "To run the app:"
echo "1. Start Metro bundler: npm start"
echo "2. Run on Android: npm run android"
echo ""
echo "Make sure you have:"
echo "- Android Studio installed"
echo "- Android SDK configured"
echo "- Android emulator running or device connected"