// src/components/PuyoCell.tsx
// 1マス分のぷよを描画するコンポーネント

import { View, StyleSheet } from 'react-native';
import { PUYO_COLORS, PUYO_BORDER_COLORS, EMPTY } from '../utils/constants';

// コンポーネントが受け取るpropsの型定義
type PuyoCellProps = {
  color: number;    // ぷよの色番号（0〜4）
  size: number;     // マスのサイズ（px）
};

export default function PuyoCell({ color, size }: PuyoCellProps) {
  // 空マスはシンプルなViewだけ返す
  if (color === EMPTY) {
    return (
      <View
        style={[
          styles.cell,
          {
            width: size,
            height: size,
            backgroundColor: PUYO_COLORS[EMPTY],
            borderColor: PUYO_BORDER_COLORS[EMPTY],
          }
        ]}
      />
    );
  }

  // ぷよがある場合は丸く描画する
  return (
    // 外枠のマス
    <View
      style={[
        styles.cell,
        {
          width: size,
          height: size,
          backgroundColor: PUYO_COLORS[EMPTY], // マス背景は黒
          borderColor: PUYO_BORDER_COLORS[EMPTY],
        }
      ]}
    >
      {/* ぷよ本体（丸い） */}
      <View
        style={[
          styles.puyo,
          {
            width: size * 0.85,       // マスの85%サイズで少し余白を作る
            height: size * 0.85,
            borderRadius: size * 0.5, // 円にする（半径を大きくするとより丸くなる）
            backgroundColor: PUYO_COLORS[color],
            borderColor: PUYO_BORDER_COLORS[color],
          }
        ]}
      >
        {/* ハイライト（光沢感を出す白い丸） */}
        <View
          style={[
            styles.highlight,
            {
              width: size * 0.25,
              height: size * 0.25,
              borderRadius: size * 0.15,
            }
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    borderWidth: 0.5,
    // ぷよ本体を中央に配置
    alignItems: 'center',
    justifyContent: 'center',
  },
  puyo: {
    borderWidth: 1.5,
    // ハイライトを左上に寄せる
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding: 4,
  },
  highlight: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)', // 半透明の白
  },
});
