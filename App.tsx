import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';

// スタックナビゲーターを作成
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // NavigationContainer はアプリ全体をラップする必須コンポーネント
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        {/* ホーム画面 */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }} // ヘッダーを非表示にする
        />
        {/* ゲーム画面 */}
        <Stack.Screen
          name="Game"
          component={GameScreen}
          options={{ headerShown: false }} // ヘッダーを非表示にする
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
