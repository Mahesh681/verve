#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧪 Testing HybidAds Calculator App Setup...\n');

const requiredFiles = [
  'package.json',
  'App.js',
  'index.js',
  'app.json',
  'babel.config.js',
  'android/build.gradle',
  'android/app/build.gradle',
  'android/app/src/main/AndroidManifest.xml',
  'android/app/src/main/java/com/hybidcalculator/app/MainActivity.java',
  'android/app/src/main/java/com/hybidcalculator/app/MainApplication.java',
  'android/app/src/main/java/com/hybidcalculator/app/HybidAdsModule.java',
  'android/app/src/main/java/com/hybidcalculator/app/HybidAdsPackage.java'
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

console.log('\n📋 Configuration Check:');

// Check package.json
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log(`✅ App name: ${packageJson.name}`);
  console.log(`✅ Version: ${packageJson.version}`);
  console.log(`✅ Main entry: ${packageJson.main}`);
} catch (error) {
  console.log('❌ package.json parsing failed');
  allFilesExist = false;
}

// Check app.json
try {
  const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
  console.log(`✅ Expo app name: ${appJson.expo.name}`);
  console.log(`✅ Package ID: ${appJson.expo.android.package}`);
} catch (error) {
  console.log('❌ app.json parsing failed');
  allFilesExist = false;
}

console.log('\n🔧 HybidAds Configuration:');
try {
  const appJs = fs.readFileSync('App.js', 'utf8');
  if (appJs.includes('dde3c298b47648459f8ada4a982fa92d')) {
    console.log('✅ App token configured');
  } else {
    console.log('❌ App token not found');
  }
  
  if (appJs.includes("ZONE_ID = '1'")) {
    console.log('✅ Zone ID configured');
  } else {
    console.log('❌ Zone ID not found');
  }
} catch (error) {
  console.log('❌ App.js reading failed');
}

console.log('\n📱 Android Configuration:');
try {
  const manifest = fs.readFileSync('android/app/src/main/AndroidManifest.xml', 'utf8');
  if (manifest.includes('android.permission.INTERNET')) {
    console.log('✅ Internet permission');
  }
  if (manifest.includes('android.permission.ACCESS_NETWORK_STATE')) {
    console.log('✅ Network state permission');
  }
  if (manifest.includes('PNLiteInterstitialActivity')) {
    console.log('✅ HybidAds activity declared');
  }
} catch (error) {
  console.log('❌ AndroidManifest.xml reading failed');
}

console.log('\n🚀 Next Steps:');
if (allFilesExist) {
  console.log('✅ All required files are present!');
  console.log('');
  console.log('To run the app:');
  console.log('1. npm install');
  console.log('2. npm start');
  console.log('3. npm run android (in another terminal)');
  console.log('');
  console.log('Make sure you have:');
  console.log('- Android Studio installed');
  console.log('- Android SDK configured');
  console.log('- Android emulator running or device connected');
} else {
  console.log('❌ Some files are missing. Please check the setup.');
}

console.log('\n📚 Documentation:');
console.log('- README.md - Main setup instructions');
console.log('- PROJECT_STRUCTURE.md - Detailed project structure');
console.log('- HybidAds Android SDK: https://github.com/pubnative/pubnative-hybid-android-sdk/wiki');