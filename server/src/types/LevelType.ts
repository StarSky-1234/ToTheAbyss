export type LevelSize = 'normal' | 'long' | 'large';
/** 单关卡结构 */
export interface LevelItem {
  position: number[];
  size: LevelSize;
  spawnPosition: number[];
}

/** 关卡字典，键为关卡数字ID */
export interface LevelDict {
  [key: string]: LevelItem;
}

export const LEVEL_SIZE_VECTOR_MAP = new Map<LevelSize, number[]>([
  ['normal', [20, 20, 20]],
  ['long', [40, 20, 20]],
  ['large', [40, 40, 40]],
]);