// トップページ：ゲームスタートボタン + ランキング上位3位

import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Footer from '../components/Footer';

// ナビゲーションの型定義
type RootStackParamList = {
  Home: undefined;
  Game: undefined;
};
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

// ダミーのランキングデータ（後でAsyncStorageから読み込む）
const RANKING_DATA = [
  { id: '1', rank: 1, name: 'Player 1', score: 98500 },
  { id: '2', rank: 2, name: 'Player 2', score: 75200 },
  { id: '3', rank: 3, name: 'Player 3', score: 61800 },
];

// 順位ごとのメダル色
const MEDAL_COLORS: { [key: number]: string } = {
  1: '#FFD700', // 金
  2: '#C0C0C0', // 銀
  3: '#CD7F32', // 銅
};

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>

      {/* タイトルエリア */}
      <View style={styles.titleArea}>
        <Text style={styles.title}>🎮 Jelly Fall</Text>
        <Text style={styles.subtitle}>Connect & Chain!</Text>
      </View>

      {/* スタートボタン */}
      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('Game')}
        activeOpacity={0.8} // タップ時に少し透明になる
      >
        <Text style={styles.startButtonText}>▶ GAME START</Text>
      </TouchableOpacity>

      {/* ランキングエリア */}
      <View style={styles.rankingArea}>
        <Text style={styles.rankingTitle}>🏆 TOP RANKING</Text>

        {/* ランキングリスト */}
        <FlatList
          data={RANKING_DATA}
          keyExtractor={(item) => item.id}
          scrollEnabled={false} // 3件だけなのでスクロール不要
          renderItem={({ item }) => (
            <View style={styles.rankingRow}>
              {/* 順位メダル */}
              <Text style={[styles.medal, { color: MEDAL_COLORS[item.rank] }]}>
                #{item.rank}
              </Text>
              {/* プレイヤー名 */}
              <Text style={styles.rankingName}>{item.name}</Text>
              {/* スコア */}
              <Text style={styles.rankingScore}>
                {item.score.toLocaleString()} pt
              </Text>
            </View>
          )}
        />
      </View>

      {/* フッター */}
      <Footer />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e', // 濃い紺色の背景
    alignItems: 'center',
    justifyContent: 'space-between', // 上下に要素を分散
    paddingTop: 80,
  },
  titleArea: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#e94560', // 赤ピンク
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#a8a8b3',
    marginTop: 8,
  },
  startButton: {
    backgroundColor: '#e94560',
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 50,
    marginBottom: 50,
    // 影（Android用）
    elevation: 8,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  rankingArea: {
    width: '85%',
    backgroundColor: '#16213e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 40,
  },
  rankingTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 1,
  },
  rankingRow: {
    flexDirection: 'row',      // 横並び
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a',
  },
  medal: {
    fontSize: 18,
    fontWeight: 'bold',
    width: 40,
  },
  rankingName: {
    flex: 1,                   // 余白を埋める
    color: '#fff',
    fontSize: 16,
  },
  rankingScore: {
    color: '#a8a8b3',
    fontSize: 15,
  },
});
