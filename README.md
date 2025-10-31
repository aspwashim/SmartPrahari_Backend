# Smart Prahari (Expo React Native)

A mobile app wrapper for your AI-powered prescriptive policing patrol map.

- Loads your live Folium/OSMNX map from: **https://smartprahari.police.in/map**
- Police Blue theme
- Includes a **Refresh Map** button to reload the latest patrol routes

## Prerequisites
- Node.js LTS
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (Android/iOS)

## Run
```bash
cd SmartPrahari
npm install
expo start
```

Scan the QR code with **Expo Go** on your phone. The app opens and loads your patrol map.

## Build APK / IPA
Use **EAS Build**:
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile production
eas build -p ios --profile production
```

## Change the Map URL
Edit `App.js` and modify:
```js
const MAP_URL = 'https://smartprahari.police.in/map';
```

## Notes
- Ensure your backend uses **HTTPS** and proper **CORS** headers if needed.
- If your server requires auth, add a login WebView or token headers.
