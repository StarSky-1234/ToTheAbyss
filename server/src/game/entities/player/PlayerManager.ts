import DimensionTool from '../../level/DimensionTool';
import LevelTool from '../../level/LevelTool';
import { NextLevelVoxels, FailVoxels } from '../../../types/DimensionType';
/**
 * 玩家实体管理器
 * 监听的事件：
 * 1. 玩家进入/退出游戏事件
 * 2. 玩家与方块/流体碰撞事件
 * 3. 玩家按下按钮事件
 */
export default class PlayerManager {
  /**所有玩家实体列表 */
  static allPlayers: GamePlayerEntity[] = [];
  /**
   * 初始化玩家实体管理器
   */
  static init() {
    console.log('start 初始化玩家实体管理器');
    //后续可以在此初始化静态属性、方法等
    console.log('finish 初始化玩家实体管理器');
  }

  /**
   * 初始化玩家实体
   * @param entity 玩家实体
   */
  static initPlayer(entity: GamePlayerEntity) {
    LevelTool.setPlayer(entity, 1);
  }
  /**
   * 当玩家与方块/流体碰撞时调用
   * @param entity 玩家实体
   * @param voxel 方块/流体的名称
   */
  static collideVoxel(entity: GamePlayerEntity, voxel: voxelName) {
    if (FailVoxels.includes(voxel)) {
      entity.player.forceRespawn();
    }
    if (NextLevelVoxels.includes(voxel)) {
      LevelTool.nextLevel(entity);
    }
  }
  static pressButton(entity: GamePlayerEntity, button: GameButtonType) {
    if (button === GameButtonType.ACTION1) {
      if (entity.player.currentDimension === 'light') {
        DimensionTool.switchDimension(entity, 'dark');
      } else if (entity.player.currentDimension === 'dark') {
        DimensionTool.switchDimension(entity, 'light');
      }
    }
  }
  /**
   * 更新玩家实体列表
   */
  static updatePlayers() {
    PlayerManager.allPlayers = world.querySelectorAll('player');
  }

  /**
   * 遍历所有玩家实体
   */
  static forEachPlayer(callback: (player: GamePlayerEntity) => void) {
    PlayerManager.allPlayers.forEach(callback);
  }
  /**检测玩家坐标是否属于当前关卡范围(测试用)
   * @param entity 玩家实体
   * @returns 是否属于当前关卡范围
   */
  static checkPostion(entity: GamePlayerEntity) {
    if (
      !LevelTool.isPositionInLevel(entity.player.currentLevel, entity.position)
    ) {
      console.error(
        `玩家${entity.player.name}坐标${entity.position}超出关卡${entity.player.currentLevel}范围`
      );
      return false;
    }
    return true;
  }
}
