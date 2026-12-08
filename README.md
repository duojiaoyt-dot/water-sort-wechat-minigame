# Water Sort 微信小游戏

原生微信小游戏实现：Canvas 2D + TypeScript + `wx` 运行时，不依赖 WXML/WXSS、WebView、Flutter Web、Cocos、Laya 或 Unity。

本项目是 GPL-3.0 授权的 Flutter/Flame 项目 [`water-sort`](../water-sort) 的派生移植，原作：**sidhant947**。保留离线、无广告、无埋点、无强制联网的产品原则。

## 已实现功能

- 首页：本地档案、当前关卡、开始/继续、游戏模式、个性化、玩法说明、设置
- 关卡模式：关卡选择（当前关 + 后续 10 格）、已完成星级、锁定状态
- 随机模式：Easy / Medium / Hard / Super Hard / Super Duper Hard
- 同题挑战：房间码 `<难度序号>-<种子>`，创建、刷新、复制、粘贴、加入
- 完整水排序规则：容量、顶部连续同色、空试管、完成判定、撤销、重开
- 星级：`<= optimalMoves` 3 星，`<= round(optimalMoves * 1.3)` 2 星，否则 1 星
- 计时：普通关第 4 关起、随机非 Easy；时长 `round((30 + 色数 * 15) * 1.5)` 秒
- 提示/检查：可取消的分片求解，4 秒、15 万节点、150 步上限
- 17 套主题、试管粗细、16 色色板编辑、JSON 色板导入/校验
- 色觉辅助符号、完成试管冰霜效果、超难模式白色遮罩
- 玻璃试管、液面波纹、气泡、选中浮起/发光、倾斜倒水/液流、完成粒子
- 可复用 `InnerAudioContext` 音效池；即时模式彻底跳过动画与音效
- 字体：保留 `assets/fonts/BebasNeue-Regular.ttf`；微信 `wx.loadFont` 仅接受 WXTF2，未提供转换文件时静默回退系统中文字体
- 多档案隔离：每个档案独立的进度、星级、设置、存档和自定义色板
- 版本化本地存储、损坏存档安全降级、活跃棋局恢复、撤销历史持久化
- 中文默认，English / Deutsch 可选
- 本地进度重置二次确认、JSON 剪贴板备份/恢复
- 自定义背景图片：仅在 `wx.chooseImage`/文件系统/`wx.createImage` 均可用时显示入口

## 目录

```text
game.js                 构建产物（微信小游戏入口，勿手改）
game.json               小游戏配置：竖屏、隐藏状态栏
project.config.json     开发者工具项目配置（AppID 为占位符）
src/bootstrap/          启动与错误兜底
src/platform/           wx API 封装（Canvas、触摸、存储、音频、键盘、剪贴板、图片）
src/core/               随机数、颜色、主题
src/domain/             试管、关卡、生成器、求解器、房间码、计时
src/game/               棋局状态机、自适应布局、提示求解任务
src/render/             Canvas 文本/图形/图标/液体试管/色觉符号
src/screens/            首页、关卡、挑战、设置、个性化、玩法、游戏
src/storage/            版本化 JSON 存档
src/i18n/               zh / en / de 字典
src/ui/                 App 栈、弹窗/Toast、主题、通用组件
tests/                  Vitest 单元/集成测试
```

## 开发与构建

要求 Node.js 18+。

```bash
npm install
npm run typecheck
npm run test
npm run build
```

- `npm run typecheck`：TypeScript 严格模式检查
- `npm run test`：Vitest 单元与集成测试
- `npm run build`：使用 esbuild 将 `src/bootstrap/main.ts` 打包为根目录 `game.js`
- `npm run check`：依次执行以上三项

本次交付执行结果：

- `npm install`：成功
- `npm run typecheck`：通过
- `npm run test`：10 个测试文件、57 个测试全部通过
- `npm run build`：成功，`game.js` 约 262 KB

测试覆盖：倒水合法性/连续同色/容量、完成判定、星级阈值、选中状态转换、两种撤销模式、普通关与随机 seed 确定性、批量 seed 可解性、房间码编解码、存档往返/档案隔离/损坏降级、计时规则与超时、求解取消隔离、16 色自适应布局、Canvas 输入路径下的开始→选管→倒水→撤销集成流程。

## 微信开发者工具导入

1. 打开微信开发者工具，选择 **小游戏**。
2. 选择 **导入项目**，目录指向本仓库根目录：
   `/Users/JXLiang/Downloads/mini-game/water-sort-wechat-minigame`
3. `project.config.json` 中的 AppID 是占位符 `touristappid`。请在导入时填写自己的小游戏 AppID，或使用开发者工具提供的 **测试号**。游客 AppID 可能无法通过小游戏的导入校验。
4. 基础库建议使用 `3.18.2` 或更新版本（本次在 `3.18.2` 下完成编译与渲染验证）。
5. 编译后直接运行；项目没有 `pages/`，入口是根目录 `game.js`。

发布前必须替换为已注册、已配置类目与资质的小游戏 AppID；仓库不包含任何真实生产 AppID。

## 操作

- 点击非空试管选中，再次点击取消。
- 点击合法目标倒水；点击不合法的非空试管会改选它；点击不合法的空试管会取消选择。
- 每次只倒出源试管顶部连续同色的一段，数量为 `min(连续数量, 目标剩余容量)`。
- 底栏：撤销、步数、提示/检查（由设置决定）。
- 顶栏：返回、关卡/随机标题、倒计时（适用时）、重开。
- 设置中可切换计时、提示、检查、超难模式、撤销减步、音效、即时倒水、冰霜、语言。
- 个性化中可切换 17 套主题、试管粗细、编辑 16 个液体色与图标色、导入 JSON 色板、设置背景图片。

## 存储与隐私

- 使用 `wx.getStorageSync` / `wx.setStorageSync`，单一版本化 JSON 根对象，key 为 `watersort_minigame_v1`。
- 不调用 `wx.login`，不上传数据，不包含服务器、广告或埋点。
- 备份/恢复通过 JSON 剪贴板完成；不涉及文件选择器或云同步。

## 已验证与未完成的人工验证

已在微信开发者工具（2.02.2609250 Stable，基础库 3.18.2）完成：

- 项目导入、编译、启动
- 中文首页渲染（档案、关卡、按钮、离线声明）
- 开始/继续进入第 1 关
- 试管、彩色液层、色觉符号、顶栏/底栏渲染
- 热重载后首页显示“继续游戏”，活跃棋盘恢复
- 修复了液体 y 坐标裁剪问题与 `wx.loadFont` 加载 TTF 的启动错误；当前控制台仅剩基础库/HarmonyOS 与游客模式提示

未完成的人工验证项（不得视为已通过）：

- 在开发者工具/真机上完整手点 4 色、9 色、16 色盘面的倒水、提示、检查、撤销、重开、通关、超时流程
- 声音开关、即时模式、隐藏/恢复小游戏、自定义背景图片
- 中文/英文/德文切换的逐页检查
- 同一房间码在两次启动下的盘面一致性
- 不同屏幕尺寸/刘海屏真机触控命中
- 真机性能与音频表现

说明：本次通过桌面自动化操作开发者工具时，模拟器点击坐标注入不稳定，因此未把上述交互项宣称为人工通过；这些规则已由单元/集成测试覆盖。发布前应按上方列表在开发者工具和真机上补测。

## License

GPL-3.0。原始 Flutter 项目版权归其作者所有；本移植保留 GPL v3 许可证与署名。分发时必须继续提供对应源码并遵守 GPL-3.0。
