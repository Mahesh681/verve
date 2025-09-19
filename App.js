import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Dimensions,
  NativeModules,
  NativeEventEmitter,
  Modal,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [showInterstitial, setShowInterstitial] = useState(false);

  // HybidAds configuration
  const APP_TOKEN = 'dde3c298b47648459f8ada4a982fa92d';
  const ZONE_ID = '1';

  useEffect(() => {
    // Initialize HybidAds SDK
    initializeHybidAds();
  }, []);

  const initializeHybidAds = async () => {
    try {
      const { HybidAdsModule } = NativeModules;
      if (HybidAdsModule) {
        await HybidAdsModule.initialize(APP_TOKEN, true);
        console.log('HybidAds SDK initialized successfully');
        // Load interstitial ad
        await HybidAdsModule.loadInterstitialAd(ZONE_ID);
      } else {
        console.log('HybidAds native module not available - using demo mode');
        Alert.alert('Demo Mode', 'HybidAds SDK would be initialized here');
      }
    } catch (error) {
      console.error('Failed to initialize HybidAds SDK:', error);
      Alert.alert('Demo Mode', 'HybidAds SDK initialization simulated');
    }
  };

  const showInterstitialAd = async () => {
    try {
      const { HybidAdsModule } = NativeModules;
      if (HybidAdsModule) {
        const isReady = await HybidAdsModule.isInterstitialReady();
        if (isReady) {
          await HybidAdsModule.showInterstitialAd();
        } else {
          // Reload and show
          await HybidAdsModule.loadInterstitialAd(ZONE_ID);
          setTimeout(async () => {
            try {
              await HybidAdsModule.showInterstitialAd();
            } catch (e) {
              console.log('Interstitial ad not ready yet');
              setShowInterstitial(true);
            }
          }, 2000);
        }
      } else {
        // Demo mode - show full screen interstitial
        setShowInterstitial(true);
      }
    } catch (error) {
      console.error('Error showing interstitial ad:', error);
      // Fallback to demo interstitial
      setShowInterstitial(true);
    }
  };

  const closeInterstitial = () => {
    setShowInterstitial(false);
    console.log('Interstitial ad closed');
  };

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);

      // Show interstitial ad after calculation
      setTimeout(() => {
        showInterstitialAd();
      }, 500);
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const renderButton = (text, onPress, style = {}) => (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, style.color && { color: style.color }]}>
        {text}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Banner Ad Placeholder */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerAd}>
          <Text style={styles.bannerText}>HybidAds Banner (320x50)</Text>
          <Text style={styles.bannerSubText}>Zone ID: {ZONE_ID}</Text>
        </View>
      </View>

      {/* Calculator Display */}
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      {/* Calculator Buttons */}
      <View style={styles.buttonContainer}>
        <View style={styles.row}>
          {renderButton('C', clear, { backgroundColor: '#ff9500' })}
          {renderButton('±', () => {}, { backgroundColor: '#ff9500' })}
          {renderButton('%', () => {}, { backgroundColor: '#ff9500' })}
          {renderButton('÷', () => inputOperation('÷'), { backgroundColor: '#ff9500' })}
        </View>

        <View style={styles.row}>
          {renderButton('7', () => inputNumber(7))}
          {renderButton('8', () => inputNumber(8))}
          {renderButton('9', () => inputNumber(9))}
          {renderButton('×', () => inputOperation('×'), { backgroundColor: '#ff9500' })}
        </View>

        <View style={styles.row}>
          {renderButton('4', () => inputNumber(4))}
          {renderButton('5', () => inputNumber(5))}
          {renderButton('6', () => inputNumber(6))}
          {renderButton('-', () => inputOperation('-'), { backgroundColor: '#ff9500' })}
        </View>

        <View style={styles.row}>
          {renderButton('1', () => inputNumber(1))}
          {renderButton('2', () => inputNumber(2))}
          {renderButton('3', () => inputNumber(3))}
          {renderButton('+', () => inputOperation('+'), { backgroundColor: '#ff9500' })}
        </View>

        <View style={styles.row}>
          {renderButton('0', () => inputNumber(0), { flex: 2 })}
          {renderButton('.', () => inputNumber('.'))}
          {renderButton('=', performCalculation, { backgroundColor: '#ff9500' })}
        </View>
      </View>

      {/* Interstitial Ad Modal */}
      <Modal
        visible={showInterstitial}
        animationType="fade"
        transparent={false}
        onRequestClose={closeInterstitial}
      >
        <View style={styles.interstitialContainer}>
          <View style={styles.interstitialContent}>
            <Text style={styles.interstitialTitle}>HybidAds Interstitial</Text>
            <Text style={styles.interstitialSubtitle}>Zone ID: {ZONE_ID}</Text>
            <Text style={styles.interstitialDescription}>
              This is a demo interstitial ad.{'\n'}
              In production, this would show{'\n'}
              a real HybidAds interstitial.
            </Text>
            <View style={styles.adPlaceholder}>
              <Text style={styles.adPlaceholderText}>📱</Text>
              <Text style={styles.adPlaceholderText}>HybidAds</Text>
              <Text style={styles.adPlaceholderText}>Interstitial Ad</Text>
              <Text style={styles.adPlaceholderSubtext}>App Token: {APP_TOKEN.substring(0, 8)}...</Text>
            </View>
            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={closeInterstitial}
            >
              <Text style={styles.closeButtonText}>✕ Close Ad</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  bannerContainer: {
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  bannerAd: {
    width: 320,
    height: 50,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  },
  bannerText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bannerSubText: {
    color: '#fff',
    fontSize: 10,
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  displayText: {
    fontSize: 48,
    color: '#fff',
    fontWeight: '200',
  },
  buttonContainer: {
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#333',
    flex: 1,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    borderRadius: 40,
  },
  buttonText: {
    fontSize: 30,
    color: '#fff',
    fontWeight: '400',
  },
  // Interstitial Ad Styles
  interstitialContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  interstitialContent: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    maxWidth: 350,
    width: '90%',
  },
  interstitialTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  interstitialSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  interstitialDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
  },
  adPlaceholder: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
  },
  adPlaceholderText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  adPlaceholderSubtext: {
    color: '#fff',
    fontSize: 12,
    marginTop: 10,
  },
  closeButton: {
    backgroundColor: '#ff9500',
    borderRadius: 25,
    paddingHorizontal: 30,
    paddingVertical: 12,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});