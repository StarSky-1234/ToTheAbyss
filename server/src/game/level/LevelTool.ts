import levels from '../../data/level-data.json';
import * as LevelType from '../../types/LevelType';

/** 关卡字典，键为关卡数字ID */
const levelDict = levels as LevelType.LevelDict;

/** 数组转GameVector3 */
function tupleToGameVector3(tuple: number[]) {
  return new GameVector3(tuple[0], tuple[1], tuple[2]);
}

export default class LevelTool {
  /**
   * 根据关卡ID获取关卡配置
   * @param level 关卡数字ID
   * @returns 关卡配置 | null（不存在则返回null）
   */
  static getLevelData(level: number): LevelType.LevelItem | null {
    const levelKey = level.toString();
    if (!levelDict.hasOwnProperty(levelKey)) {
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
    const levelData = LevelTool.getLevelData(level);
    if (!levelData) {
      return null;
    }

    const startPos = tupleToGameVector3(levelData.position);
    const sizeVec = LevelType.LEVEL_SIZE_VECTOR_MAP.get(
      levelData.size as LevelType.LevelSize
    )!;
    const endPos = new GameVector3(
      startPos.x + sizeVec[0],
      62,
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
    const levelArea = LevelTool.getLevelArea(level);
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
   * 校验关卡是否存在
   * @param level 关卡数字ID
   * @returns 是否存在
   */
  static hasLevel(level: number): boolean {
    return LevelTool.getLevelData(level) !== null;
  }
  /**
   * 设置玩家实体的当前关卡和当前维度
   * @param entity 玩家实体
   * @param level 关卡数字ID
   * @returns 是否成功设置玩家实体的当前关卡和当前维度
   */
  static setPlayer(entity: GamePlayerEntity, level: number) {
    if (!LevelTool.hasLevel(level)) {
      return false;
    }
    entity.player.currentLevel = level;
    entity.player.currentDimension = 'light';
    entity.player.spawnPoint = tupleToGameVector3(
      LevelTool.getLevelData(level)!.spawnPosition
    );
    entity.player.forceRespawn();
    return true;
  }
  /**
   * 使玩家进入下一关
   * @param entity 玩家实体
   * @returns 是否成功进入下一关
   */
  static nextLevel(entity: GamePlayerEntity): boolean {
    if (!LevelTool.hasLevel(entity.player.currentLevel + 1)) {
      return false;
    }
    entity.player.currentLevel++;
    LevelTool.setPlayer(entity, entity.player.currentLevel);
    return true;
  }
}
