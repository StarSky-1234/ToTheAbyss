import type { Dimension } from '../../types/DimensionType';

export default class DimensionTool {
  /**
   * 切换玩家维度
   * @param entity 玩家实体
   * @param dimension 目标维度
   */
  static switchDimension(entity: GamePlayerEntity, targetDimension: Dimension): void {
    
    const offset = DimensionTool.getYOffset(entity.player.currentDimension, targetDimension);
    entity.position.y += offset;

    if (targetDimension === 'shadow') {
      entity.position.y = 50;
    }
    entity.player.currentDimension = targetDimension;
  }
  /**
   * 获取切换维度时的Y轴偏移量
   * @param lastDimension 上一个维度
   * @param targetDimension 目标维度
   * @returns Y轴偏移量
   */
  static getYOffset(lastDimension: Dimension, targetDimension: Dimension): number {
    let offset = 0;
    if (lastDimension === targetDimension) {
      offset = 0;
    }
    switch (targetDimension) {
      case 'light':
        if (lastDimension === 'dark') {//从暗维度切换到光维度
          offset = -21;
        }else if (lastDimension === 'shadow') {//从影维度切换到光维度
          offset = -42;
        }
        break;
      case 'dark':
        if (lastDimension === 'light') {//从光维度切换到暗维度
          offset = 21;
        }else if (lastDimension === 'shadow') {//从影维度切换到暗维度
          offset = -21;
        }
        break;
    }
    return offset;
  }
}
