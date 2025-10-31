import React, { useRef, useState, useCallback } from 'react';
import { SafeAreaView, StyleSheet, RefreshControl, ScrollView, ActivityIndicator, View, Alert } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const webviewRef = useRef(null);
  const [refreshing, setRefreshing] = useState(false);

  // ⚙️ Replace this IP with your PC's local IP (found via ipconfig)
  const MAP_URL = 'http://192.168.0.95:5000/map';  // 👈 Replace X.X with your actual IP

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    if (webviewRef.current) {
      webviewRef.current.reload();
    }
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const handleError = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    console.warn('WebView error:', nativeEvent);
    Alert.alert(
      "Connection Error",
      "Map failed to load. Ensure your computer and phone are on the same Wi-Fi and Flask is running.",
      [{ text: "OK" }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flex: 1 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <WebView
          ref={webviewRef}
          source={{ uri: MAP_URL }}
          style={styles.webview}
          renderLoading={() => (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#1E90FF" />
            </View>
          )}
          startInLoadingState
          onError={handleError}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f8ff' },
  webview: { flex: 1 },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
