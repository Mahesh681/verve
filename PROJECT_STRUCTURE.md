# HybidAds Calculator App - Project Structure

## Overview
This React Native app demonstrates HybidAds SDK integration with a functional calculator interface.

## Key Features
- ✅ Calculator with basic arithmetic operations (+, -, ×, ÷)
- ✅ HybidAds banner ads (320x50) at the top
- ✅ HybidAds interstitial ads after calculations
- ✅ Native Android module for HybidAds integration
- ✅ Test mode enabled for development

## Project Structure

```
hybid-calculator-app/
├── App.js                          # Main React Native component
├── index.js                        # App entry point
├── package.json                    # Dependencies and scripts
├── app.json                        # Expo configuration
├── babel.config.js                 # Babel configuration
├── setup.sh                        # Setup script
├── README.md                       # Main documentation
├── PROJECT_STRUCTURE.md            # This file
│
├── assets/                         # App assets
│   ├── icon.png                    # App icon (1024x1024)
│   ├── splash.png                  # Splash screen
│   ├── adaptive-icon.png           # Android adaptive icon
│   └── favicon.png                 # Web favicon
│
└── android/                        # Android-specific files
    ├── build.gradle                # Project-level build config
    ├── settings.gradle             # Gradle settings
    ├── gradle.properties           # Gradle properties
    ├── gradlew                     # Gradle wrapper (Unix)
    └── app/
        ├── build.gradle            # App-level build config
        └── src/main/
            ├── AndroidManifest.xml # Android manifest
            ├── java/com/hybidcalculator/app/
            │   ├── MainActivity.java      # Main Android activity
            │   ├── MainApplication.java   # Application class
            │   ├── HybidAdsModule.java    # Native HybidAds module
            │   └── HybidAdsPackage.java   # React Native package
            └── res/                # Android resources
                ├── values/
                │   ├── strings.xml # App strings
                │   ├── styles.xml  # App styles
                │   └── colors.xml  # App colors
                └── drawable/
                    └── splashscreen.xml # Splash screen drawable
```

## HybidAds Integration Details

### Configuration
- **App Token**: `dde3c298b47648459f8ada4a982fa92d`
- **Zone ID**: `1`
- **Test Mode**: Enabled for development

### Banner Ads
- **Size**: 320x50 pixels
- **Position**: Top of screen
- **Implementation**: Placeholder in demo, native view in production

### Interstitial Ads
- **Trigger**: After calculation completion (= button press)
- **Delay**: 500ms for better UX
- **Fallback**: Alert dialog in demo mode

### Native Module
The `HybidAdsModule` provides:
- `initialize(appToken, testMode)` - Initialize SDK
- `loadInterstitialAd(zoneId)` - Load interstitial ad
- `showInterstitialAd()` - Show loaded interstitial
- `isInterstitialReady()` - Check if ad is ready

## Build Configuration

### Android Dependencies
- HybidAds SDK: `net.pubnative:hybid-sdk:3.0.0`
- React Native: `0.72.6`
- Expo: `~49.0.15`

### Required Permissions
- `android.permission.INTERNET`
- `android.permission.ACCESS_NETWORK_STATE`
- `android.permission.ACCESS_WIFI_STATE`

### Build Variants
- **Debug**: Test mode enabled, debug keystore
- **Release**: Production ready, minified

## Development Workflow

1. **Setup**: Run `./setup.sh` or `npm install`
2. **Development**: `npm start` then `npm run android`
3. **Testing**: Use Android emulator or physical device
4. **Building**: `expo build:android` or EAS Build

## Testing the Ads

### Banner Ads
- Should appear at top of screen immediately
- Green placeholder in demo mode
- Shows "HybidAds Banner (320x50)" text

### Interstitial Ads
- Perform any calculation (e.g., 5 + 3 = 8)
- Press equals button
- Interstitial should appear after 500ms delay
- In demo mode, shows alert dialog

## Troubleshooting

### Common Issues
1. **Gradle build errors**: Check Android SDK installation
2. **Module not found**: Ensure native module is properly linked
3. **Ads not loading**: Check internet connection and test mode
4. **Permission errors**: Verify AndroidManifest.xml permissions

### Debug Commands
```bash
# View Android logs
npx react-native log-android

# Clean build
cd android && ./gradlew clean && cd ..

# Rebuild app
npm run android
```

## Production Deployment

### Before Release
1. Disable test mode in HybidAds configuration
2. Update app signing configuration
3. Test with real ad inventory
4. Verify GDPR compliance if applicable

### Release Build
```bash
cd android
./gradlew assembleRelease
```

The APK will be generated in `android/app/build/outputs/apk/release/`