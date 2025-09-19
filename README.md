# HybidAds Calculator App 🧮📱

A React Native calculator app integrated with HybidAds SDK for displaying banner and interstitial advertisements on Android.

![App Demo](https://img.shields.io/badge/Platform-Android-green) ![React Native](https://img.shields.io/badge/React%20Native-0.72.6-blue) ![HybidAds](https://img.shields.io/badge/HybidAds-3.0.0-orange)

## 🚀 Features

- ✅ **Full Calculator**: Complete arithmetic operations (+, -, ×, ÷)
- ✅ **HybidAds Integration**: Native Android SDK implementation
- ✅ **Banner Ads**: 320x50 banner at top of screen
- ✅ **Interstitial Ads**: Full-screen ads after calculations
- ✅ **iOS-Style UI**: Clean, modern calculator interface
- ✅ **Test Mode**: Enabled for development and testing

## 📊 HybidAds Configuration

| Setting | Value |
|---------|-------|
| **App Token** | `dde3c298b47648459f8ada4a982fa92d` |
| **Zone ID** | `1` |
| **Banner Size** | 320x50 pixels |
| **Test Mode** | Enabled |

## 📱 Screenshots & Demo

### App Interface
The app features a clean calculator interface with:

1. **Banner Ad Area** (Top)
   - Green placeholder showing "HybidAds Banner (320x50)"
   - Zone ID display for verification
   - In production: Real HybidAds banner

2. **Calculator Display** (Middle)
   - Large, clear number display
   - Shows current input and results
   - White text on black background

3. **Calculator Buttons** (Bottom)
   - iOS-style rounded buttons
   - Color-coded: Orange for operations, gray for numbers
   - Responsive touch feedback

4. **Interstitial Ads** (Full Screen)
   - Appears after pressing "=" button
   - 500ms delay for smooth UX
   - Demo mode shows alert dialog

### Expected Screenshots:
```
📱 Main Screen:
┌─────────────────────────┐
│   HybidAds Banner       │ ← Banner Ad (320x50)
│      Zone ID: 1         │
├─────────────────────────┤
│                         │
│                         │
│                    0    │ ← Calculator Display
│                         │
├─────────────────────────┤
│  C   ±   %   ÷         │
│  7   8   9   ×         │ ← Calculator Buttons
│  4   5   6   -         │
│  1   2   3   +         │
│    0     .   =         │
└─────────────────────────┘

📱 After Calculation:
[Interstitial Ad Full Screen]
```

## 🛠️ Quick Setup

### Prerequisites
- Node.js 16+
- Android Studio
- Android SDK & Emulator
- Git

### Installation
```bash
# Clone repository
git clone https://github.com/yourusername/hybid-calculator-app.git
cd hybid-calculator-app

# Install dependencies
npm install

# Make setup script executable (Linux/Mac)
chmod +x setup.sh
./setup.sh

# Start development
npm start

# Run on Android (new terminal)
npm run android
```

### Test Setup
```bash
# Verify all files are present
node test-setup.js
```

## 🏗️ Project Structure

```
hybid-calculator-app/
├── 📱 App.js                    # Main React Native component
├── 📄 index.js                  # Entry point
├── ⚙️ package.json              # Dependencies
├── 🔧 app.json                  # Expo config
├── 📚 README.md                 # This file
├── 📋 PROJECT_STRUCTURE.md      # Detailed structure
├── 🧪 test-setup.js             # Setup verification
├── 🚀 setup.sh                  # Setup script
│
├── 📁 assets/                   # App assets
│   ├── icon.png
│   ├── splash.png
│   └── adaptive-icon.png
│
└── 📁 android/                  # Android project
    ├── build.gradle
    ├── settings.gradle
    └── app/
        ├── build.gradle
        └── src/main/
            ├── AndroidManifest.xml
            ├── java/com/hybidcalculator/app/
            │   ├── MainActivity.java
            │   ├── MainApplication.java
            │   ├── HybidAdsModule.java      # 🎯 Native HybidAds
            │   └── HybidAdsPackage.java     # 🎯 React Native bridge
            └── res/                         # Android resources
```

## 🎯 HybidAds Implementation

### Native Module (`HybidAdsModule.java`)
```java
// Key methods:
initialize(appToken, testMode)     // Initialize SDK
loadInterstitialAd(zoneId)        // Load interstitial
showInterstitialAd()              // Show loaded ad
isInterstitialReady()             // Check ad status
```

### React Native Integration (`App.js`)
```javascript
// Initialize SDK
await HybidAdsModule.initialize(APP_TOKEN, true);

// Show interstitial after calculation
const performCalculation = () => {
  // ... calculation logic
  setTimeout(() => {
    showInterstitialAd();
  }, 500);
};
```

### Android Configuration
- **Permissions**: Internet, Network State, WiFi State
- **Activities**: HybidAds interstitial activity declared
- **Dependencies**: HybidAds SDK 3.0.0
- **Build**: Gradle configuration optimized

## 🧪 Testing Instructions

### 1. Banner Ads
- ✅ Launch app
- ✅ Verify green banner at top
- ✅ Check "HybidAds Banner (320x50)" text
- ✅ Confirm Zone ID display

### 2. Interstitial Ads
- ✅ Perform calculation: `5 + 3 =`
- ✅ Press equals button
- ✅ Wait 500ms
- ✅ Verify interstitial appears (alert in demo mode)

### 3. Calculator Functionality
- ✅ Test all operations: `+`, `-`, `×`, `÷`
- ✅ Verify display updates correctly
- ✅ Test clear button functionality
- ✅ Check decimal point handling

## 🐛 Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| **Build fails** | Check Android SDK installation |
| **Module not found** | Verify native module linking |
| **Ads not loading** | Check internet connection |
| **Gradle errors** | Run `./gradlew clean` |

### Debug Commands
```bash
# View logs
npx react-native log-android

# Clean build
cd android && ./gradlew clean && cd ..

# Rebuild
npm run android

# Check setup
node test-setup.js
```

## 📦 Building for Production

### Debug Build
```bash
cd android
./gradlew assembleDebug
```

### Release Build
```bash
cd android
./gradlew assembleRelease
```

APK location: `android/app/build/outputs/apk/`

## 🔗 GitHub Repository

This project is available on GitHub with:
- ✅ Complete source code
- ✅ Setup instructions
- ✅ Native Android integration
- ✅ HybidAds SDK implementation
- ✅ Demo screenshots
- ✅ Troubleshooting guide

**Repository**: `https://github.com/yourusername/hybid-calculator-app`

## 📄 Documentation

- 📚 [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Detailed project structure
- 🔧 [HybidAds Android SDK](https://github.com/pubnative/pubnative-hybid-android-sdk/wiki)
- 📱 [React Native Docs](https://reactnative.dev/docs/getting-started)

## 🎯 Key Achievements

- ✅ **Native Integration**: Direct HybidAds Android SDK integration
- ✅ **Production Ready**: Proper build configuration and error handling
- ✅ **User Experience**: Smooth ad integration with 500ms delay
- ✅ **Test Mode**: Enabled for safe development and testing
- ✅ **Documentation**: Comprehensive setup and usage instructions

## 📝 License

MIT License - Free to use for learning and development purposes.

---

**Built with ❤️ using React Native and HybidAds SDK**