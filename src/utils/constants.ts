// src/utils/constants.ts
// ゲーム全体で使う定数をまとめたファイル

// ---- フィールドサイズ ----
export const COLS = 6;
export const ROWS = 12;

// ---- ぷよの色番号定義 ----
// 0 = 空のマス
// 1〜4 = 各色のぷよ
export const EMPTY = 0;
export const RED   = 1;
export const GREEN = 2;
export const BLUE  = 3;
export const YELLOW = 4;

// ---- 色番号 → 実際の色コード ----
// 色番号をキーにして色コードを返すオブジェクト
export const PUYO_COLORS: { [key: number]: string } = {
  [EMPTY]:  '#0f0f23', // 空マス（ほぼ黒）
  [RED]:    '#e94560', // 赤
  [GREEN]:  '#4caf50', // 緑
  [BLUE]:   '#2196f3', // 青
  [YELLOW]: '#ffeb3b', // 黄
};

// ---- ぷよの枠線色（本体より少し暗い色にすると立体感が出る） ----
export const PUYO_BORDER_COLORS: { [key: number]: string } = {
  [EMPTY]:  '#2a2a4a',
  [RED]:    '#c0002f',
  [GREEN]:  '#2d7a30',
  [BLUE]:   '#0d6ebf',
  [YELLOW]: '#c9b800',
};

// ---- ランダムにぷよの色番号を返す関数 ----
// Math.random() → 0以上1未満の小数
// * 4 → 0以上4未満
// + 1 → 1以上5未満
// Math.ceil → 小数点以下を切り上げ → 1〜4の整数
export const randomPuyoColor = (): number => {
  return Math.ceil(Math.random() * 4);
};
