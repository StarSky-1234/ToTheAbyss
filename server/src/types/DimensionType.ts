/** 维度类型 */
export type Dimension = 'light' | 'dark' | 'shadow';
/** 碰到这些方块会导致玩家失败 */
export const FailVoxels: voxelName[] = [
  'special_grass_02',
  'blueberry_juice',
  'strawberry_juice',
  'lava01',
  'lava02',
];
/** 碰到这些方块会使玩家进入下一关 */
export const NextLevelVoxels: voxelName[] = ['grape_juice'];
