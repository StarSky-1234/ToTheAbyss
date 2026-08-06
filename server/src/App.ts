import PlayerManager from './game/entities/player/PlayerManager';

PlayerManager.init();

world.onPlayerJoin(({ entity }) => {
  //需要用到玩家进入游戏事件的函数应填在此处
  PlayerManager.updatePlayers();
  PlayerManager.initPlayer(entity);
});

world.onPlayerLeave(({ entity }) => {
  //需要用到玩家退出游戏事件的函数应填在此处
  PlayerManager.updatePlayers();
  void entity;
});

world.onVoxelContact(({ entity, voxel }) => {
  //需要用到玩家与方块碰撞事件的函数应填在此处
  if (!entity.player) {
    return;
  }
  PlayerManager.collideVoxel(entity as GamePlayerEntity, voxels.name(voxel));
});

world.onFluidEnter(({ entity, voxel }) => {
  //需要用到玩家与液体碰撞事件的函数应填在此处
  if (!entity.player) {
    return;
  }
  PlayerManager.collideVoxel(entity as GamePlayerEntity, voxels.name(voxel));
});

world.onTick(() => {
  //需要用到每帧执行的函数应填在此处
});

world.onPress(({ entity, button }) => {
  //需要用到玩家按下按钮事件的函数应填在此处
  PlayerManager.pressButton(entity, button);
});
/* 
  其余代码编写示例：
  export class xxxManager {
    static init(){}   // 初始化函数
    static tick(){}    // 需要每帧执行的函数
    static collide(){} 
    static xxx(){}
    
  }
*/
