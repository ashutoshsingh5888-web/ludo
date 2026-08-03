import { WebView } from 'react-native-webview';
import { SafeAreaView, StatusBar } from 'react-native';
import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';

export default function Index() {
  const [uri, setUri] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const asset = Asset.fromModule(require('../../assets/ludo/index.html'));
      await asset.downloadAsync();
      setUri(asset.localUri ?? asset.uri);
    })();
  }, []);

  if (!uri) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#141a22' }}>
      <StatusBar barStyle="light-content" />
      <WebView
        originWhitelist={['*']}
        source={{ uri }}
        style={{ flex: 1 }}
      />
    </SafeAreaView>
  );
}