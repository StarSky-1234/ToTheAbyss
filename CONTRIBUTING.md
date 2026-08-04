# To The Abyss 贡献指南

欢迎参与本项目开发，本文档规定代码架构、命名、Git工作流等强制规范，所有提交必须遵守。

## 目录

1. 项目分层与依赖规则
2. 模块命名区分规范
3. 文件 & TypeScript 编码规范
4. Git 分支管理规范
5. Commit 提交规范
6. 资源与配置文件规范
7. 禁止行为清单

---

## 1. 项目分层与依赖规则（强制）

依赖流向：**App.ts → Manager调度层 → Tool工具层**
单向自上而下，**严禁底层向上导入上层模块**

### 顶层：App.ts

1. 全局唯一事件入口，所有 `world.onPlayerJoin` / `world.onVoxelContact` / `world.onTick` 等钩子统一在此注册。
2. **仅允许导入所有 XxxManager，禁止直接导入Tool、底层数据、工具类。**
3. 只负责调度，不编写业务实现逻辑。

### 中层：XxxManager（调度层）

特征：持有运行时状态、具备生命周期（`tick()`、事件业务调度），由App.ts直接调用。

- 允许导入其他Manager、各类Tool工具、类型定义；
- 模块之间尽量维持**单向依赖**，杜绝循环导入；
- 禁止导入 App.ts；

> 示例：PlayerManager、DimensionManager

### 底层：XxxTool（工具层）

特征：**无状态纯静态方法**，仅负责数据查询、坐标计算、配置解析，不存在`tick`与生命周期逻辑。

- **绝对禁止导入任何Manager**；
- 仅可引入类型定义、常量、其他底层Tool；

> 示例：LevelTool、VoxelTool

> 调用示例流程
> App.ts → PlayerManager.tick() → PlayerManager内部调用 LevelTool、DimensionManager

---

## 2. 模块命名区分规范

1. `XxxManager`：调度层，拥有运行状态、生命周期，App直接调用
2. `XxxTool`：底层工具，无状态查询/计算函数，仅能被Manager调用

> ❌ 错误：拥有生命周期的调度模块命名为Tool；纯查询工具命名为Manager

## 3. 文件 & TypeScript 编码规范

1. 文件名称、类名统一使用 **PascalCase**，保持完全一致
   - 正确：`LevelTool.ts` / `class LevelTool`
   - 错误：`levelTool.ts`、`LvTool.ts`
2. 类型定义统一放置于 `types/` 目录；
3. 禁止无意义缩写，完整英文单词命名；
4. 公共接口、函数添加中英文JSDoc注释（`@zh` / `@en`）；
5. 工具类统一使用静态 class，暂不实例化；
6. 尽量消除循环导入，设计模块时梳理依赖方向。

## 4. Git 分支管理规范

1. **禁止直接向 main 分支提交代码**，所有开发必须新建独立分支；
2. 分支命名格式：`类型/模块名称`
   - `feat/xxx`：新增功能
   - `refactor/xxx`：代码重构、命名调整、架构优化（不改变功能）
   - `fix/xxx`：BUG修复
   - `chore/xxx`：工程配置调整
3. 分支范围划分：
   - 互相耦合、需要联动运行的功能，放置在同一个分支；
   - 完全独立、互不依赖的模块，分开新建分支；
4. 功能自测完成后，合并至main，合并完成后清理废弃功能分支。

## 5. Commit 提交规范

统一采用约定式提交格式：`类型(模块): 描述`

### 可用类型

- `feat`：新增功能
- `fix`：修复缺陷
- `refactor`：重构代码、命名、架构调整，无功能改动
- `chore`：gitignore、模板、工程配置、文件夹调整
- `docs`：文档、注释、CONTRIBUTING.md 更新
- `style`：仅格式调整，逻辑不变

### 标准示例

refactor (level): LevelManager 重命名为 LevelTool
feat (player): 实现玩家出生点加载逻辑
chore (data): 忽略动态关卡配置 leveldata.json
docs: 更新贡献指南，完善分层架构规范

## 6. 资源与配置文件规范

1. `leveldata.json`：本地动态生成的关卡存档，写入 `.gitignore`，**不上传云端**；
2. `*.template.json`：配置模板文件，提交仓库，作为标准格式参考；
3. `.gitkeep`：仅用于保留空目录，目录内已有正式代码/文件时可移除；
4. 自动生成、持续变动的运行时文件一律加入忽略清单。

## 7. 禁止行为清单

1. ❌ 禁止Tool工具层向上导入Manager，造成依赖反转；
2. ❌ 禁止在Tool内部编写tick、事件监听等生命周期逻辑；
3. ❌ 禁止在Manager以外的文件注册 `world.onXXX` 事件；
4. ❌ 禁止出现双向循环导入；
5. ❌ 禁止在App.ts直接导入底层Tool工具；
6. ❌ 禁止将持续变动的本地临时配置提交至仓库；
7. ❌ 禁止随意简写文件名、类名。
