# 迁移说明

## 1. 源项目与目标

- 源：`/Users/JXLiang/Downloads/mini-game/water-sort`（Flutter + Flame，GPL-3.0）
- 目标：`/Users/JXLiang/Downloads/mini-game/water-sort-wechat-minigame`（原生微信小游戏，Canvas 2D + TypeScript）
- 源项目未被修改、移动、删除或格式化。

源项目中的 `lib/ui/features/game/views/game_view.dart` 存在明显的重复代码/语法损坏迹象。本次迁移以领域规则、设置语义、视觉与交互动作为规格，没有尝试让原 Flutter 工程先编译通过，也没有照抄损坏片段。

## 2. 架构映射

| 源 Flutter | 微信小游戏 |
| --- | --- |
| Flame `WaterSortGame` / `TubeComponent` | `src/screens/game.ts` + `src/render/tube_renderer.ts` 直接 Canvas 2D 绘制 |
| Riverpod 状态 | `GameModel` 纯状态机 + 屏幕内动画/计时状态 |
| Hive boxes | 单一版本化 JSON 根对象（`watersort_minigame_v1`） |
| `LevelGenerator` / `LevelSolver` | `src/domain/level_generator.ts` / `level_solver.ts` |
| Dart `Random` | Mulberry32 32 位 PRNG |
| `FlameAudio` | 可复用 `wx.createInnerAudioContext` 音效池 |
| Material 图标 | Canvas 矢量图标 + 16 个液体符号 |
| `BebasNeue` 字体 | 保留 `assets/fonts/BebasNeue-Regular.ttf`；`wx.loadFont` 仅接受 WXTF2，存在 `BebasNeue-Regular.wxft2` 时才加载，否则静默回退系统中文字体 |
| 文件选择器备份 | JSON 剪贴板备份/恢复 |
| iOS/Android 外链 | 已移除，未伪造微信跳转 |

## 3. 规则与业务语义

已按源行为实现：

- `Tube.colors` 按“底部 → 顶部”存储，容量默认 4；随机难度容量 4/5/6。
- 空试管可接收任意颜色；非空试管只能接收同色顶部。
- 每次倒入顶部连续同色段，数量 `min(顶部连续数, 目标剩余容量)`。
- 满容量且同色为 solved；所有试管为空或 solved 时通关。
- 第一次点击非空选中；同管取消；合法目标倒水；非法非空改选；非法空管取消。
- 动画/超时/通关时禁止新倒水。
- 每次有效倒水保存完整快照；撤销默认不减步数，设置开启时减一。
- 重开恢复同一普通关或同一随机 seed 的初始盘面。
- 星级阈值：`<= optimalMoves` 3 星，`<= round(optimalMoves * 1.3)` 2 星，否则 1 星。
- 普通关：颜色数 `3 + floor((level-1)/3)`（最大 16）；空管 1/2/3；容量 4/5/6（10 的倍数 6，5 的倍数 5）。
- 低关卡分块：1–3 关（容量 4）使用成对色块；4–6 关随机成对或四连单块。
- 生成后必须经求解器验证；40 次尝试上限；兜底为“单管单色 + 一个空管移出一格”的可解盘面（不会直接通关）。
- 随机难度：Easy 3/4、Medium 6/4、Hard 9/5、Super Hard 12/5、Super Duper Hard 16/6（色数/容量）。
- 房间码 `难度序号-种子`；同一个码生成同一盘面。
- 计时：设置关闭不计时；普通关 <4 不计时；随机 Easy 不计时；时长 `round((30 + 色数 * 15) * 1.5)` 秒。
- 超时、通关、重开、返回、隐藏时持久化；恢复剩余时间与棋盘。
- 提示/检查只使用当前局面；提示高亮下一步源/目标；检查只报告可解性。
- 撤销或重开会取消求解；generation token 确保旧结果不能写入新局。
- 随机关只累计总步数，不写入普通关星级，不出现“第 -1 关”。
- 设置/主题/语言/色板/进度/星级/存档按档案隔离。
- 自定义背景只在 `chooseImage/chooseMedia`、文件系统、`createImage` 均可用时显示；否则隐藏入口。

## 4. 有意差异

1. **PRNG 不同**：使用显式 Mulberry32，而不是 Dart `Random(seed)`。同一构建、同一 seed 在所有设备上一致，但不保证与原 Flutter 版本的盘面逐字节相同。
2. **颜色存储**：试管存储 0–15 的颜色槽位，而非具体 `Color`。这样修改自定义色板会立即影响已有棋盘；排序规则不变。
3. **求解器执行方式**：Flame 版本使用 isolate/同步 DFS；本实现使用可暂停的生成器分片搜索，每帧约 6ms，节点上限 150000、深度 150、总超时 4 秒。生成器验证使用**确定性节点预算**（60000），不使用墙钟，以保证跨设备盘面一致。
4. **提示/检查的边界**：达到节点/时间上限时按“未找到解”处理并提示无解；这是有界求解器的已知限制。
5. **存储**：单一 JSON 根对象替代 Hive boxes；导入备份会替换全部档案；损坏 JSON 会回退到默认档案而不是崩溃。
6. **备份方式**：平台无法安全提供文件读写时，改为 JSON 剪贴板导入/导出；没有提供不能工作的文件按钮。
7. **外链**：源项目的 Ko-fi、Twitter、Mastodon、GitHub 入口全部移除。未提供合规微信环境跳转方案前不恢复。
8. **语言**：默认中文，提供中文/English/Deutsch；源项目的“跟随系统”选项未加入本次设置，默认明确为中文。
9. **随机模式星级**：通关对话框显示本次星级，但不写入普通关星级记录；只累计 `totalMoves`。
10. **多人**：同题挑战不是实时联机，只共享难度与随机种子；没有伪造服务器。
11. **背景图片**：使用 `wx.chooseImage`/`chooseMedia` + 用户数据目录持久化 + `wx.createImage` 读取；如果基础库缺少任一能力，入口隐藏。文件可能被微信清理，读取失败时回退主题背景。
12. **UI**：所有页面、弹窗、输入框、滑块、开关和 Toast 均由 Canvas 绘制；没有 WXML/WXSS。
13. **主题解锁**：源项目存在主题解锁码逻辑；本移植直接提供 17 套主题，不保留解锁门槛。
14. **布局**：不使用 Flame 的双指缩放/拖动；采用自适应多行布局，保证 3–16 色、容量 4/5/6 的点击命中不重叠。这样也避免了缩放后的坐标不一致问题。

## 5. 兼容性修复记录

实际在微信开发者工具模拟器中验证时发现并修复：

- 液体/图标/气泡的 y 坐标误用局部坐标，导致液体被裁剪到试管外；已改为画布绝对坐标。
- 移除了 `CanvasRenderingContext2D.ellipse` 调用，改用 `arc`/变换，降低基础库实现差异风险。
- 微信小游戏 `wx.loadFont` 不接受 TTF（会报 `No WXTF2File`）。现仅在 `assets/fonts/BebasNeue-Regular.wxft2` 存在时调用，否则静默使用系统字体，避免启动错误。原 TTF 仍保留在素材目录中。

## 6. 验证状态

已执行：

```text
npm run typecheck  -> 通过
npm run test       -> 10 个文件 / 57 个用例通过
npm run build      -> 生成 game.js（约 262 KB）
```

微信开发者工具（2.02.2609250 Stable，基础库 3.18.2）：

- 已导入并编译运行（本地测试号；仓库内 AppID 已恢复为占位符 `touristappid`）
- 已验证中文首页、开始/继续、第 1 关试管与液层/符号渲染、热重载后继续游戏恢复

未完成的人工验证项：

- 4/9/16 色盘面的完整手点流程
- 提示、检查、重开确认、通关、超时对话框
- 音效、即时模式、隐藏/恢复、自定义背景
- 三种语言逐页切换
- 同一房间码两次启动一致性
- 不同屏幕尺寸/真机触控与性能

桌面自动化注入模拟器点击坐标不稳定，因此没有把上述项目声称为人工通过；相关纯逻辑由自动化测试覆盖。

## 7. 发布前需要提供/确认

- 已注册的小游戏 AppID、类目与资质；当前 `project.config.json` 使用占位符 `touristappid`。
- 若要恢复任何外链/支持入口，需要提供符合微信规范的跳转方案与目标地址。
- 真机与目标基础库范围内的补充验证。
- 继续遵守 GPL-3.0：保留 LICENSE、署名，并在分发时提供对应源码。
