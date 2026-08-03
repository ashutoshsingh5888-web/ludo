import { Asset } from 'expo-asset';
import { readAsStringAsync } from 'expo-file-system/legacy';
import { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text } from 'react-native';
import { WebView } from 'react-native-webview';

const ludoHtmlAsset = require('../../assets/ludo/index.html');

export default function Index() {
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const asset = Asset.fromModule(ludoHtmlAsset);
        await asset.downloadAsync();

        const htmlUri = asset.localUri ?? asset.uri;
        const contents = htmlUri.startsWith('file:')
          ? await readAsStringAsync(htmlUri)
          : await fetch(htmlUri).then((response) => response.text());

        if (mounted) {
          setHtml(contents);
        }
      } catch (assetError) {
        if (mounted) {
          setError(assetError instanceof Error ? assetError.message : 'Unable to load the game.');
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (error) {
    return (
      <SafeAreaView style={styles.fallback}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.fallbackText}>{error}</Text>
      </SafeAreaView>
    );
  }

  if (!html) {
    return (
      <SafeAreaView style={styles.fallback}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.fallbackText}>Loading Ludo…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <WebView
        allowFileAccess
        allowingReadAccessToURL="file:///"
        originWhitelist={['*']}
        source={{ html }}
        style={styles.webView}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141a22',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#141a22',
    padding: 24,
  },
  fallbackText: {
    color: '#eee6d6',
    fontSize: 16,
    textAlign: 'center',
  },
  webView: {
    flex: 1,
    backgroundColor: '#141a22',
  },
});
