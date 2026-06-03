// src/types/index.ts
// ゲーム全体で使う型定義をまとめたファイル

// ぷよペアの型
// ぷよぷよは2つ1組で落ちてくる
export type PuyoPair = {
  // メインぷよ（軸）の位置
  row: number;
  col: number;
  // サブぷよ（軸の上にくっついてる）の色
  // メインぷよを中心に回転する
  mainColor: number;
  subColor: number;
  // サブぷよの相対位置
  // 初期状態：メインの1つ上 → { row: -1, col: 0 }
  // 右回転後：メインの右   → { row:  0, col: 1 }
  // 下回転後：メインの下   → { row:  1, col: 0 }
  // 左回転後：メインの左   → { row:  0, col: -1}
  subOffset: { row: number; col: number };
};
