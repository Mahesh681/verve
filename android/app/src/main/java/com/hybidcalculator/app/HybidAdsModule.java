package com.hybidcalculator.app;

import android.app.Activity;
import android.util.Log;
import android.widget.Toast;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

import net.pubnative.lite.sdk.HyBid;
import net.pubnative.lite.sdk.interstitial.HyBidInterstitialAd;
import net.pubnative.lite.sdk.models.AdSize;

public class HybidAdsModule extends ReactContextBaseJavaModule {
    private static final String TAG = "HybidAdsModule";
    private HyBidInterstitialAd interstitialAd;
    
    public HybidAdsModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "HybidAdsModule";
    }

    @ReactMethod
    public void initialize(String appToken, boolean testMode, Promise promise) {
        try {
            Activity currentActivity = getCurrentActivity();
            if (currentActivity != null) {
                HyBid.initialize(appToken, currentActivity.getApplication());
                HyBid.setTestMode(testMode);
                Log.d(TAG, "HybidAds SDK initialized successfully");
                promise.resolve("SDK initialized successfully");
            } else {
                promise.reject("ERROR", "Current activity is null");
            }
        } catch (Exception e) {
            Log.e(TAG, "Failed to initialize HybidAds SDK", e);
            promise.reject("ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void loadInterstitialAd(String zoneId, Promise promise) {
        try {
            Activity currentActivity = getCurrentActivity();
            if (currentActivity != null) {
                interstitialAd = new HyBidInterstitialAd(currentActivity, zoneId, new HyBidInterstitialAd.Listener() {
                    @Override
                    public void onInterstitialLoaded() {
                        Log.d(TAG, "Interstitial ad loaded");
                        promise.resolve("Interstitial ad loaded");
                    }

                    @Override
                    public void onInterstitialLoadFailed(Throwable error) {
                        Log.e(TAG, "Interstitial ad failed to load", error);
                        promise.reject("ERROR", error.getMessage());
                    }

                    @Override
                    public void onInterstitialImpression() {
                        Log.d(TAG, "Interstitial ad impression");
                    }

                    @Override
                    public void onInterstitialClick() {
                        Log.d(TAG, "Interstitial ad clicked");
                    }

                    @Override
                    public void onInterstitialDismissed() {
                        Log.d(TAG, "Interstitial ad dismissed");
                    }
                });
                interstitialAd.load();
            } else {
                promise.reject("ERROR", "Current activity is null");
            }
        } catch (Exception e) {
            Log.e(TAG, "Failed to load interstitial ad", e);
            promise.reject("ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void showInterstitialAd(Promise promise) {
        try {
            if (interstitialAd != null && interstitialAd.isReady()) {
                interstitialAd.show();
                promise.resolve("Interstitial ad shown");
            } else {
                promise.reject("ERROR", "Interstitial ad not ready");
            }
        } catch (Exception e) {
            Log.e(TAG, "Failed to show interstitial ad", e);
            promise.reject("ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void isInterstitialReady(Promise promise) {
        try {
            boolean isReady = interstitialAd != null && interstitialAd.isReady();
            promise.resolve(isReady);
        } catch (Exception e) {
            promise.reject("ERROR", e.getMessage());
        }
    }
}