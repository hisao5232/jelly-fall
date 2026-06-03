// src/screens/GameScreen.tsx

import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect, useCallback } from 'react';
import { COLS, ROWS, EMPTY } from '../utils/constants';
import { processChain } from '../utils/chainUtils';
import { createNewPair, getSubPosition, canMove, rotatePair, rotatePairLeft, isValidPosition, isGameOver } from '../utils/puyoUtils';
import { PuyoPair } from '../types';
import PuyoCell from '../components/PuyoCell';

const SCREEN_WIDTH = Dimensions.get('window').width;
const BOARD_WIDTH = Math.floor(SCREEN_WIDTH * 0.6);
export const CELL_SIZE = Math.floor(BOARD_WIDTH / COLS);
const BOARD_HEIGHT = CELL_SIZE * ROWS;

// 自動落下の間隔（ミリ秒）
// 後でレベルに応じて速くする
const FALL_INTERVAL = 800;

const createEmptyBoard = (): number[][] => {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
};

// ---- ぷよをボードに固定する関数 ----
// 落下中のぷよペアをboardにコピーして新しいboardを返す
const landPair = (board: number[][], pair: PuyoPair): number[][] => {
  // boardをコピー（元のstateを直接変更しないためにスプレッド構文でコピー）
  const newBoard = board.map(row => [...row]);
  const sub = getSubPosition(pair);

  // メインぷよを固定
  if (pair.row >= 0 && pair.row < ROWS) {
    newBoard[pair.row][pair.col] = pair.mainColor;
  }
  // サブぷよを固定
  if (sub.row >= 0 && sub.row < ROWS) {
    newBoard[sub.row][sub.col] = pair.subColor;
  }
  return newBoard;
};

export default function GameScreen() {
  const [board, setBoard] = useState<number[][]>(createEmptyBoard());
  const [currentPair, setCurrentPair] = useState<PuyoPair>(createNewPair());
  const [gameOver, setGameOver] = useState<boolean>(false);

  // ---- 1マス落下させる処理 ----
  // useCallbackで関数をメモ化する
  // → useEffectの依存配列に入れても無限ループしない
  const dropOnce = useCallback(() => {
    setCurrentPair(prev => {
      // 1マス下に移動できるか確認
      // ※ここでboardを直接参照するとstateが古い値になるため
      //   setBoard側で最新のboardを取得する
      if (canMove(board, prev, 1, 0)) {
        // 移動できる → 1マス下に移動
        return { ...prev, row: prev.row + 1 };
      } else {
        // 移動できない → ボードに固定して新しいぷよを生成
        // ぷよ固定後に連鎖処理を実行する
// 変更後
setBoard(prevBoard => {
  const landed = landPair(prevBoard, prev);
  const { newBoard, chainCount } = processChain(landed);
  if (chainCount > 0) {
    console.log(`${chainCount}連鎖！`);
  }

  // 連鎖処理後にゲームオーバー判定
  if (isGameOver(newBoard)) {
    setGameOver(true);
  }

  return newBoard;
});
return createNewPair();
      }
    });
  }, [board]); // boardが変わるたびに関数を更新

  // ---- 左移動 ----
const moveLeft = useCallback(() => {
setCurrentPair(prev => {
    // 左に移動できるか確認（deltaCol = -1）
    if (canMove(board, prev, 0, -1)) {
    return { ...prev, col: prev.col - 1 };
    }
    return prev; // 移動できなければそのまま
});
}, [board]);

// ---- 右移動 ----
const moveRight = useCallback(() => {
setCurrentPair(prev => {
    // 右に移動できるか確認（deltaCol = +1）
    if (canMove(board, prev, 0, 1)) {
    return { ...prev, col: prev.col + 1 };
    }
    return prev;
});
}, [board]);

// ---- 回転（時計回り） ----
const rotateCurrent = useCallback(() => {
  setCurrentPair(prev => {
    const rotated = rotatePair(prev); // puyoUtils.tsの回転関数を使う

    // 回転後の位置が有効か確認
    const sub = getSubPosition(rotated);
    if (
      isValidPosition(board, rotated.row, rotated.col) &&
      isValidPosition(board, sub.row, sub.col)
    ) {
      return rotated; // 回転できる
    }
    return prev; // 回転できなければそのまま
  });
}, [board]);

// ---- 回転（反時計回り） ----
const rotateCurrentLeft = useCallback(() => {
  setCurrentPair(prev => {
    const rotated = rotatePairLeft(prev);
    const sub = getSubPosition(rotated);
    if (
      isValidPosition(board, rotated.row, rotated.col) &&
      isValidPosition(board, sub.row, sub.col)
    ) {
      return rotated;
    }
    return prev;
  });
}, [board]);

  // ---- タイマーで自動落下 ----
  useEffect(() => {
    // ゲームオーバー時はタイマーを起動しない
    if (gameOver) return;
    // FALL_INTERVAL ごとに dropOnce を呼ぶ
    const timer = setInterval(dropOnce, FALL_INTERVAL);

    // クリーンアップ：コンポーネントが消えるとき or 再レンダリング時にタイマーを止める
    // これをしないとタイマーが重複して速くなってしまう
    return () => clearInterval(timer);
  }, [dropOnce, gameOver]); // dropOnceが更新されたらタイマーをリセット

  // ---- 表示用ボードを作る ----
  const displayBoard = board.map(row => [...row]);
  const sub = getSubPosition(currentPair);

  if (currentPair.row >= 0 && currentPair.row < ROWS) {
    displayBoard[currentPair.row][currentPair.col] = currentPair.mainColor;
  }
  if (sub.row >= 0 && sub.row < ROWS && sub.col >= 0 && sub.col < COLS) {
    displayBoard[sub.row][sub.col] = currentPair.subColor;
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* 上部エリア */}
      <View style={styles.topArea}>
        <View style={styles.topLeft}>
          <Text style={styles.placeholderText}>[ PAUSE ]</Text>
        </View>
        <View style={styles.topRight}>
          <Text style={styles.placeholderText}>SCORE: 0</Text>
          <Text style={styles.placeholderText}>LEVEL: 1</Text>
        </View>
      </View>

      {/* 中段エリア */}
      <View style={styles.middleArea}>
        <View style={styles.board}>
          {displayBoard.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((cell, colIndex) => (
                <PuyoCell
                  key={colIndex}
                  color={cell}
                  size={CELL_SIZE}
                />
              ))}
            </View>
          ))}
        </View>

        <View style={[styles.sidePanel, { height: BOARD_HEIGHT }]}>
          <Text style={styles.placeholderText}>NEXT</Text>
          <View style={styles.nextPuyoArea} />
        </View>
      </View>

{/* 下部エリア：操作ボタン */}
<View style={styles.bottomArea}>
  <View style={styles.buttonRow}>

    {/* 左移動ボタン */}
    <TouchableOpacity
      style={styles.moveButton}
      onPress={moveLeft}
      activeOpacity={0.7}
    >
      <Text style={styles.buttonText}>◀</Text>
    </TouchableOpacity>

    {/* 反時計回りボタン */}
    <TouchableOpacity
      style={[styles.moveButton, styles.rotateButton]}
      onPress={rotateCurrentLeft}
      activeOpacity={0.7}
    >
      <Text style={styles.buttonText}>↺</Text>
    </TouchableOpacity>

    {/* 時計回りボタン */}
    <TouchableOpacity
      style={[styles.moveButton, styles.rotateButton]}
      onPress={rotateCurrent}
      activeOpacity={0.7}
    >
      <Text style={styles.buttonText}>↻</Text>
    </TouchableOpacity>

    {/* 右移動ボタン */}
    <TouchableOpacity
      style={styles.moveButton}
      onPress={moveRight}
      activeOpacity={0.7}
    >
      <Text style={styles.buttonText}>▶</Text>
    </TouchableOpacity>

  </View>
</View>

{/* ゲームオーバーオーバーレイ */}
{gameOver && (
  <View style={styles.gameOverOverlay}>
    <Text style={styles.gameOverText}>GAME OVER</Text>

    {/* もう一度ボタン */}
    <TouchableOpacity
      style={styles.retryButton}
      onPress={() => {
        // ボードとぷよをリセットしてゲーム再開
        setBoard(createEmptyBoard());
        setCurrentPair(createNewPair());
        setGameOver(false);
      }}
      activeOpacity={0.8}
    >
      <Text style={styles.retryButtonText}>もう一度</Text>
    </TouchableOpacity>

  </View>
)}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    flexDirection: 'column',
  },
  topArea: {
    width: '100%',
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#16213e',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a',
  },
  topLeft: { flex: 1 },
  topRight: { flex: 2, alignItems: 'flex-end' },
  middleArea: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  board: {
    borderWidth: 2,
    borderColor: '#4a4a8a',
  },
  row: {
    flexDirection: 'row',
  },
  sidePanel: {
    width: SCREEN_WIDTH - BOARD_WIDTH - 4,
    paddingTop: 8,
    alignItems: 'center',
    backgroundColor: '#16213e',
    borderWidth: 1,
    borderColor: '#2a2a4a',
  },
  nextPuyoArea: {
    width: CELL_SIZE * 2,
    height: CELL_SIZE * 3,
    backgroundColor: '#0f0f23',
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#4a4a8a',
  },
  bottomArea: {
    width: '100%',
    height: 120,
    backgroundColor: '#16213e',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: '#2a2a4a',
  },
  placeholderText: {
    color: '#4a4a8a',
    fontSize: 12,
  },
  // 下部ボタンエリア
buttonRow: {
  flexDirection: 'row',       // ボタンを横並び
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  paddingHorizontal: 20,
},
moveButton: {
  width: 70,
  height: 70,
  borderRadius: 35,           // 円形ボタン
  backgroundColor: '#2a2a6a',
  alignItems: 'center',
  justifyContent: 'center',
  elevation: 4,               // Android用の影
},
buttonText: {
  color: '#fff',
  fontSize: 28,
  fontWeight: 'bold',
},
rotateButton: {
  backgroundColor: '#6a2a6a', // 回転ボタンは色を変えて区別
  marginHorizontal: 20,       // 左右ボタンとの間隔
},
// ゲームオーバーオーバーレイ
gameOverOverlay: {
  // 画面全体を覆う絶対配置
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.75)', // 半透明の黒
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10,
},
gameOverText: {
  color: '#e94560',
  fontSize: 42,
  fontWeight: 'bold',
  letterSpacing: 4,
  marginBottom: 40,
},
retryButton: {
  backgroundColor: '#e94560',
  paddingVertical: 16,
  paddingHorizontal: 50,
  borderRadius: 50,
  elevation: 8,
},
retryButtonText: {
  color: '#fff',
  fontSize: 20,
  fontWeight: 'bold',
},
});
