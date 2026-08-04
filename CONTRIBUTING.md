# To The Abyss 贡献指南
欢迎参与本项目开发，本文档规定代码架构、命名、Git工作流等规范，所有代码提交均需要遵守。

## 目录
1. 项目分层与依赖规则（强制）
2. 模块命名区分规范
3. 文件 & TypeScript 编码规范
4. Git 分支管理规范
5. Commit 提交规范
6. 资源与配置文件规则
7. 禁止行为清单

---

## 1. 项目分层与依赖规则（强制）
核心目标：维持单向依赖，杜绝循环导入。
标准流向：**App.ts → Manager调度层 → Tool工具层**
强制红线：严禁底层Tool向上导入任何Manager。

### 顶层：App.ts
1. 全局唯一事件入口，所有 `world.onPlayerJoin` / `world.onVoxelContact` / `world.onTick` 等钩子统一在此注册。
2. **仅允许导入所有 XxxManager，禁止直接导入Tool、底层工具类。**
3. 只负责调度调用，不编写业务实现逻辑。

### 中层：XxxManager（调度层）
特征：拥有生命周期（`tick()`、事件响应、业务调度），由App.ts直接调用。
- 承载所有业务条件判断、游戏规则逻辑；
- 允许导入其他Manager、各类Tool工具、类型定义；
- 模块之间尽量维持单向依赖，规避循环导入；
- 禁止导入 App.ts。

> 示例：PlayerManager、DimensionManager

### 底层：XxxTool（工具层）
特征：**无生命周期，不存在tick，不主动注册监听事件，被动由Manager调用。**
- 允许封装数据查询、坐标计算、实体状态修改、可复用执行逻辑；
- 【强制约束】禁止导入任何Manager；仅可引入类型定义、常量、其他底层Tool；
> 示例：LevelTool、VoxelTool、DimensionTool

> 逻辑分工示例
> PlayerManager（Manager）：判断玩家是否达成通关条件【业务判断】
> LevelTool（Tool）：执行切换下一关、修改玩家坐标与关卡标识【复用执行动作】

## 2. 模块命名区分规范
1. `XxxManager`：调度层，具备生命周期，App直接调用，承载业务判断与流程控制。
2. `XxxTool`：工具层，无生命周期，仅被Manager调用，封装复用逻辑。

> ❌ 禁止混用命名规则，统一格式；禁止随意缩写类名、文件名。

## 3. 文件 & TypeScript 编码规范
1. 文件名称、类名统一使用 **PascalCase**，名称完全一致
    - 正确：`LevelTool.ts` / `class LevelTool`
    - 错误：`leveltool.ts`、`LvTool.ts`
2. 通用类型放置规则：
    - 类型仅被**单个文件使用**：直接在当前文件内 export；
    - 类型被**两个及以上文件引用**：移入 `types/` 独立文件；
3. 公共接口、函数添加中英文JSDoc注释（`@zh` / `@en`）；
4. Manager、Tool统一使用静态Class；
5. 私有属性/方法做好访问控制，外部尽量避免直接修改内部状态；
6. 导入优先使用相对路径，不要省略 `./`；ts导入省略 `.ts` 后缀。

## 4. Git 分支管理规范
1. **禁止直接向 main 分支提交代码**，所有开发必须新建独立分支；
2. 分支命名格式：`类型/模块名称`
    - `feat/xxx`：新增功能
    - `refactor/xxx`：重构、命名调整、架构优化（不改变功能行为）
    - `fix/xxx`：BUG修复
    - `chore/xxx`：工程配置、文件夹、.gitignore调整
    - `docs/xxx`：文档、注释、规范文档更新
3. 分支范围划分：
    - 互相耦合、联动运行的功能，放置在同一个分支；
    - 完全独立、互不依赖的模块，分开新建分支；
4. 功能自测完成后合并至main，合并完成清理废弃分支。

## 5. Commit 提交规范
统一采用约定式提交格式：`类型(模块): 描述`
### 可用类型
- `feat`：新增功能
- `fix`：缺陷修复
- `refactor`：代码架构、命名重构，无功能变更
- `chore`：工程配置、目录调整、git相关修改
- `docs`：注释、文档、CONTRIBUTING.md 更新
- `style`：纯格式调整，代码逻辑无改动

### 标准示例
- `feat(PlayerManager): 新增玩家实体管理器`
- `fix(LevelTool): 修复关卡切换问题`
- `refactor(VoxelTool): 优化方块工具性能`
- `docs(CONTRIBUTING.md): 更新贡献指南`
- `style(PlayerManager): 修复玩家实体管理器注释`

## 6. 资源与配置文件规范
1. `leveldata.json`：本地动态生成关卡存档，写入 `.gitignore`，不上传云端；
2. `*.template.json`：配置模板文件，保留并提交仓库，作为标准格式参考；
3. `.gitkeep`：仅用于保留空目录，目录内存在正式代码文件时可移除；
4. 自动生成、持续变动的运行时文件一律加入忽略清单。

## 7. 禁止行为清单
1. ❌ 禁止Tool工具层导入Manager，造成依赖反转；
2. ❌ 禁止在Tool内部实现tick、主动注册`world.onXXX`生命周期事件；
3. ❌ 禁止在App.ts直接导入底层Tool工具；
4. ❌ 禁止设计双向循环导入；
5. ❌ 禁止将持续变动的本地临时配置提交仓库；
6. ❌ 禁止在Manager以外文件注册 `world.onXXX` 事件。