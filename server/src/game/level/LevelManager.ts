import levels from '../../data/level-data.json';
import * as LevelType from '../../types/LevelType';

/** 关卡字典，键为关卡数字ID */
const levelDict = levels as LevelType.LevelDict;

/** 数组转GameVector3 */
function tupleToGameVector3(tuple: number[]) {
  return new GameVector3(tuple[0], tuple[1], tuple[2]);
}

export default class LevelManager {
  /**
   * 根据关卡ID获取关卡配置
   * @param level 关卡数字ID
   * @returns 关卡配置 | null（不存在则返回null）
   */
  static getLevelData(level: number): LevelType.LevelItem | null {
    const levelKey = level.toString();
    if (!levelDict.hasOwnProperty(levelKey)) {
      console.error(`关卡ID ${level} 不存在`);
      return null;
    }
    return levelDict[levelKey];
  }

  /**
   * 根据关卡ID获取关卡区域
   * @param level 关卡数字ID
   * @returns 关卡区域 | null（不存在则返回null）
   */
  static getLevelArea(level: number): [GameVector3, GameVector3] | null {
    const levelData = LevelManager.getLevelData(level);
    if (!levelData) {
      return null;
    }

    const startPos = tupleToGameVector3(levelData.position);
    const sizeVec = LevelType.LEVEL_SIZE_VECTOR_MAP.get(
      levelData.size as LevelType.LevelSize
    )!;
    const endPos = new GameVector3(
      startPos.x + sizeVec[0],
      startPos.y + sizeVec[1],
      startPos.z + sizeVec[2]
    );

    return [startPos, endPos];
  }

  /**
   * 校验位置是否在关卡区域内
   * @param level 关卡数字ID
   * @param pos 位置
   * @returns 是否在关卡区域内
   */
  static isPositionInLevel(level: number, pos: GameVector3): boolean {
    const levelArea = LevelManager.getLevelArea(level);
    if (!levelArea) {
      return false;
    }

    const [startPos, endPos] = levelArea;
    return (
      pos.x >= startPos.x &&
      pos.x <= endPos.x &&
      pos.y >= startPos.y &&
      pos.y <= endPos.y &&
      pos.z >= startPos.z &&
      pos.z <= endPos.z
    );
  }

  /**
   * 使玩家进入下一关
   * @param entity 玩家实体
   * @returns 是否成功进入下一关
   */
  static nextLevel(entity: GamePlayerEntity): boolean {
    entity.player.currentLevel++;
    const nextLevelData = LevelManager.getLevelData(entity.player.currentLevel);
    if (!nextLevelData) {
      return false;
    }

    entity.player.spawnPoint = tupleToGameVector3(nextLevelData.spawnPosition);
    entity.player.forceRespawn();
    return true;
  }
}
