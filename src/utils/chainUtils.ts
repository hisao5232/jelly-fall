// src/utils/chainUtils.ts
// 連結判定・消滅・重力・連鎖処理をまとめたファイル

import { COLS, ROWS, EMPTY } from './constants';

// ---- BFS（幅優先探索）で同じ色のつながりを探す ----
// 指定したマスから上下左右に広がる同色ぷよをすべて返す
export const findConnected = (
  board: number[][],
  startRow: number,
  startCol: number,
  visited: boolean[][]
): [number, number][] => {

  const color = board[startRow][startCol];

  // 空マスは探索しない
  if (color === EMPTY) return [];

  const connected: [number, number][] = [];
  // キュー：次に調べるマスの座標を入れておく
  const queue: [number, number][] = [[startRow, startCol]];
  // 上下左右の移動方向
  const directions: [number, number][] = [[-1,0],[1,0],[0,-1],[0,1]];

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;

    // 範囲外・訪問済みはスキップ
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
    if (visited[r][c]) continue;

    // 色が違うならスキップ
    if (board[r][c] !== color) continue;

    // 訪問済みにして結果に追加
    visited[r][c] = true;
    connected.push([r, c]);

    // 上下左右をキューに追加
    for (const [dr, dc] of directions) {
      queue.push([r + dr, c + dc]);
    }
  }

  return connected;
};

// ---- 消滅するぷよをすべて見つける ----
// ボード全体を走査して4つ以上つながっているぷよの座標リストを返す
export const findPuyosToErase = (
  board: number[][]
): [number, number][] => {

  // 訪問済みフラグ（全マスfalseで初期化）
  const visited: boolean[][] = Array.from(
    { length: ROWS },
    () => Array(COLS).fill(false)
  );

  const toErase: [number, number][] = [];

  // 全マスをループして未訪問のぷよからBFS開始
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] === EMPTY || visited[r][c]) continue;

      const connected = findConnected(board, r, c, visited);

      // 4つ以上つながっていれば消滅リストに追加
      if (connected.length >= 4) {
        toErase.push(...connected);
      }
    }
  }

  return toErase;
};

// ---- 消滅処理：指定座標のぷよをEMPTYにする ----
export const erasePuyos = (
  board: number[][],
  toErase: [number, number][]
): number[][] => {
  const newBoard = board.map(row => [...row]);

  for (const [r, c] of toErase) {
    newBoard[r][c] = EMPTY;
  }

  return newBoard;
};

// ---- 重力処理：空マスの上にあるぷよを落とす ----
// 各列ごとに下から詰めていく
export const applyGravity = (board: number[][]): number[][] => {
  const newBoard = board.map(row => [...row]);

  // 列ごとに処理
  for (let c = 0; c < COLS; c++) {
    // ぷよだけを取り出す（下から順に）
    const puyos: number[] = [];
    for (let r = ROWS - 1; r >= 0; r--) {
      if (newBoard[r][c] !== EMPTY) {
        puyos.push(newBoard[r][c]);
      }
    }

    // 列を一度空にしてから下から詰める
    for (let r = 0; r < ROWS; r++) {
      newBoard[r][c] = EMPTY;
    }
    for (let i = 0; i < puyos.length; i++) {
      // puyos[0]が一番下、puyos[1]がその上...
      newBoard[ROWS - 1 - i][c] = puyos[i];
    }
  }

  return newBoard;
};

// ---- 連鎖処理：消滅→重力を繰り返す ----
// 連鎖数と最終的なボードを返す
export const processChain = (
  board: number[][]
): { newBoard: number[][], chainCount: number } => {

  let currentBoard = board;
  let chainCount = 0;

  while (true) {
    // 消滅するぷよを探す
    const toErase = findPuyosToErase(currentBoard);

    // 消えるぷよがなければ連鎖終了
    if (toErase.length === 0) break;

    // 消滅処理
    currentBoard = erasePuyos(currentBoard, toErase);

    // 重力処理
    currentBoard = applyGravity(currentBoard);

    // 連鎖カウントアップ
    chainCount++;
  }

  return { newBoard: currentBoard, chainCount };
};
