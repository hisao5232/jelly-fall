// アプリ共通のフッターコンポーネント

import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>© go-pro-world.net 2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: '100%',
    paddingVertical: 12,
    backgroundColor: '#1a1a2e', // 濃い紺色
    alignItems: 'center',
  },
  text: {
    color: '#888',
    fontSize: 12,
  },
});
