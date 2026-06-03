// src/utils/puyoUtils.ts
// ぷよ操作に関するユーティリティ関数

import { COLS, ROWS, EMPTY, randomPuyoColor } from './constants';
import { PuyoPair } from '../types';

// ---- 新しいぷよペアを生成する ----
// 初期位置：上部中央、サブぷよはメインの1つ上
export const createNewPair = (): PuyoPair => ({
  row: 1,               // メインぷよの初期行（1行目：サブが0行目に来るため）
  col: Math.floor(COLS / 2) - 1, // 中央列（6列なら2列目）
  mainColor: randomPuyoColor(),
  subColor: randomPuyoColor(),
  subOffset: { row: -1, col: 0 }, // サブはメインの1つ上
});

// ---- サブぷよの絶対位置を計算する ----
export const getSubPosition = (pair: PuyoPair) => ({
  row: pair.row + pair.subOffset.row,
  col: pair.col + pair.subOffset.col,
});

// ---- 指定位置がボード内かつ空きマスか判定 ----
export const isValidPosition = (
  board: number[][],
  row: number,
  col: number
): boolean => {
  // ボードの範囲外ならfalse
  if (row < 0 || row >= ROWS) return false;
  if (col < 0 || col >= COLS) return false;
  // すでにぷよがあればfalse
  if (board[row][col] !== EMPTY) return false;
  return true;
};

// ---- ぷよペアが移動できるか判定 ----
export const canMove = (
  board: number[][],
  pair: PuyoPair,
  deltaRow: number, // 行方向の移動量（下なら+1）
  deltaCol: number  // 列方向の移動量（右なら+1）
): boolean => {
  const newMainRow = pair.row + deltaRow;
  const newMainCol = pair.col + deltaCol;
  const sub = getSubPosition(pair);
  const newSubRow = sub.row + deltaRow;
  const newSubCol = sub.col + deltaCol;

  // メインとサブ両方が移動先に置けるか確認
  return (
    isValidPosition(board, newMainRow, newMainCol) &&
    isValidPosition(board, newSubRow, newSubCol)
  );
};

// ---- 右回転（時計回り） ----
// サブぷよのオフセットを90度回転させる
// 上(-1,0) → 右(0,1) → 下(1,0) → 左(0,-1) → 上(-1,0)
export const rotatePair = (pair: PuyoPair): PuyoPair => {
  const { row: dr, col: dc } = pair.subOffset;
  return {
    ...pair,
    // 回転行列：(row,col) → (col, -row)
    subOffset: { row: dc, col: -dr },
  };
};

// ---- 左回転（反時計回り） ----
// 上(-1,0) → 左(0,-1) → 下(1,0) → 右(0,1) → 上(-1,0)
export const rotatePairLeft = (pair: PuyoPair): PuyoPair => {
  const { row: dr, col: dc } = pair.subOffset;
  return {
    ...pair,
    // 回転行列：(row,col) → (-col, row)  ※時計回りの逆
    subOffset: { row: -dc, col: dr },
  };
};

// ---- ゲームオーバー判定 ----
// 新しいぷよペアの初期位置がふさがっていたらゲームオーバー
export const isGameOver = (board: number[][]): boolean => {
  const newPair = createNewPair();
  const sub = getSubPosition(newPair);

  // メインまたはサブの初期位置にぷよがあればゲームオーバー
  return (
    board[newPair.row][newPair.col] !== EMPTY ||
    board[sub.row][sub.col] !== EMPTY
  );
};
