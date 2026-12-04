# Live2D 桌宠与远程客户端

这个模块能让我拥有真正的 Live2D 二次元形象：既可以直接用 **Eridanus 自带的本机桌面宠 / 网页版**，也可以在另一台电脑上下载 **独立远程客户端（`Eridanus-live2d`）** 跨设备连接你的服务端，一边对口型、播语音、换表情，一边看屏幕陪你聊天。

![Live2D 桌面悬浮桌宠效果示例](/l2d_demo.jpg)

核心代码位于：`run/live2d/main.py`、`run/live2d/webchat.py`  
配置文件位于：`run/live2d/config.yaml`  
独立远程客户端仓库：[AOrbitron/Eridanus-live2d](https://github.com/AOrbitron/Eridanus-live2d)

---

## 两种使用方式对比

| 使用方式 | 适用场景 | 客户端环境要求 | 支持能力 |
| --- | --- | --- | --- |
| **方式一：Eridanus 自带 Live2D**（本机桌面宠 + 网页版 `/live2dchat`） | Eridanus 就跑在你当前使用的电脑上，或只想在浏览器打开 | 桌面宠需本机 Node/Electron；网页版仅需浏览器 | 透明悬浮窗、网页互动、口型同步、TTS、表情联动、本机副驾驶 |
| **方式二：远程独立客户端 `Eridanus-live2d`**（便携 `.exe`） | Eridanus 部署在云服务器、NAS 或另一台主机，想在自己电脑上养桌宠 | **免装 Python / Node**，下载便携 `.exe` 双击即用 | 远程鉴权直连 `:5007`、本机屏幕感知副驾驶、拖放 `.wpk`/`.lpk` 解包、跨设备收发图片与文件、100% 服务端 TTS |

---

## 方式一：使用 Eridanus 自带 Live2D

### 1. 本机桌面悬浮宠

在群里或私聊发送控制指令即可拉起或关闭本机 Electron 桌面悬浮窗（默认仅 Master 可用，受 `master_only` 控制）：

- `/live2d on`：持久化写入 `enable: true` 并立即拉起桌面桌宠
- `/live2d off`：关闭并退出桌面桌宠悬浮窗
- `/live2d status`：查看当前 Live2D 运行状态与已加载模型

也可以直接把 `run/live2d/config.yaml` 中的 `enable` 改为 `true`，随 Eridanus 启动自动拉起。首次启动若本地缺少 `node_modules`，会自动按 `npm_registry` 和 `electron_mirror` 镜像源安装依赖。

### 2. 网页版 Live2D（`/live2dchat`）

不想装桌面客户端、或者想在手机/平板/另一台电脑的浏览器里交互时：

1. 保持 `run/live2d/config.yaml` 中 `webui_enable: true`；
2. 浏览器访问 `http://127.0.0.1:5007/live2dchat`（端口与 WebUI 一致，支持通过公网反代域名访问）；
3. 使用 WebUI 账号密码或 `webui_password` 登录后，即可在网页中看到实时模型、聊天对话、导入模型与语音播报。

---

## 方式二：远程访问（独立客户端 `Eridanus-live2d`）

如果你的 Eridanus 跑在远程服务器或其他主机上，推荐使用独立打包的 Windows 便携客户端：

1. 前往 [Eridanus-live2d Releases](https://github.com/AOrbitron/Eridanus-live2d/releases) 下载最新的 `Eridanus-Live2D-*-win-x64-portable.exe` 并直接运行（无需本地部署 Eridanus 或安装 Python）。
2. 点击底部操作栏的设置图标 `⚙` → **「连接设置」**：
   - **服务端地址**：填入你的 Eridanus 地址（本地 `http://127.0.0.1:5007`，或你的公网反代地址如 `https://your-eridanus-domain`）；
   - **鉴权方式**：推荐选择 **「WebUI 账号 + 密码（`/api/login`）」**，也可以选择 **「Live2D 独立口令（`/live2dchat/auth`）」**；
   - 按需勾选「在本机记住账号密码」（仅保存在当前 Windows 用户的 AppData 本地配置中）；
   - 点击 **「登录并测试连接」**，提示鉴权成功后即可自动建立 WebSocket 连接并开始互动。
3. **本机模型导入**：客户端已内置默认 Cubism 4 模型；你也可以直接把 Live2DViewerEX 的 `.wpk` / `.lpk` 模型包**拖放到桌宠窗口**，或在设置面板点击「导入 `.wpk` / `.lpk` 模型」/「导入模型目录」自动解包并切换。

---

## 核心功能亮点

- **`.wpk` / `.lpk` 与 Cubism 3/4 模型支持**：支持标准 `.model3.json` + `.moc3` 目录，以及 Live2DViewerEX 常见的 `.wpk` / `.lpk` 模型包一键解包导入。
- **精确点击部位互动**：支持头、手、胸、腿等部位的三角网格级命中判定；默认开启 `suppress_model_media: true` 屏蔽原模型自带语音与台词，改为走你的 Eridanus AI 对话链路生成贴合人设的反馈。
- **服务端 TTS 与口型同步**：桌宠回复默认 100% 触发服务端语音合成（优先复用 `tts_v2` 的 `Breeze-TTS 2`，兼容 `GPT-SoVITS`），按消息到达顺序依次播报并实时驱动 `ParamMouthOpenY` 口型开合。
- **表情与动作自动联动**：服务端 `/live2dchat/llm` 自动复用 `run/core_reply/config.yaml` 中的 `trigger_llm`（无需在 `live2d/config.yaml` 重复填模型或密钥），根据每句回复自动触发匹配表情与动作。
- **桌面屏幕副驾驶（Copilot）**：
  - **聊天看屏幕**（`copilot_chat: true`）：在桌宠输入框发消息或点击底部 `👀` 按钮时，采集当前桌面画面与活动窗口标题一并传给远端 Eridanus，让机器人结合你正在看的内容回复。
  - **主动观察**（`copilot_proactive`）：开启后按 `copilot_interval_sec` 定时检测屏幕画面变化，仅在变化超过阈值时主动搭话协助。
- **智能避让气泡与历史记录**：气泡自动停靠在角色头侧且同轮多句合并，不遮挡人物面部与身体；表情包与文件支持在历史记录面板点击保存原图/下载到本地。

---

## 核心配置参考（`run/live2d/config.yaml`）

```yaml
enable: true                      # 桌面桌宠总开关（群内发送 /live2d on 会自动开启）
webui_enable: true                # 网页版与远程独立端后端路由开关（/live2dchat/*）
webui_password: "eridanus"        # Live2D 独立口令（远程也支持直接使用 WebUI 账号密码登录）
master_only: true                 # 是否仅限 Master 执行 /live2d 指令

model_path: ""                    # 自定义模型文件夹路径（相对项目根目录或绝对路径，优先生效；留空则使用下方内置 model）
model: "灵魂潮汐-阿卡赛特 心核恒慕"  # 内置模型名（位于 run/live2d/desktop/models/ 下）

auto_install: true                # 本机桌面端首次启动若缺少 node_modules 自动 npm install
electron_mirror: "https://registry.npmmirror.com/-/binary/electron/"
npm_registry: "https://registry.npmmirror.com/"

lip_sync_parameter_ids:
  - "ParamMouthOpenY"

chat:
  enable: true

webui:
  host: 127.0.0.1
  port: 5007

interaction:
  gaze_tracking: true             # 指针视线跟随
  auto_idle: true                 # 动作播完自动回归 Idle 待机循环
  hit_areas: true                 # 点击模型身体部位触发动作与 AI 互动
  motion_sound: true              # 动作音声（需关闭下方屏蔽开关才播放）
  suppress_model_media: true      # 默认屏蔽原模型自带语音与台词，避免与 bot 人设冲突
  key_triggers: true              # 启用模型自带 KeyTrigger 热键
  copilot_chat: true              # 桌宠聊天时附带当前屏幕与窗口上下文（副驾驶）
  copilot_proactive: false        # 定时主动观察屏幕变动并轻声协助
  copilot_interval_sec: 45        # 主动观察检测间隔（秒）

tts:
  enable: true
  provider: "auto"                # auto / breeze_tts / gpt_sovits（auto 优先复用 tts_v2 的 breeze_tts）
  speaker: ""                     # 留空复用 tts_v2.breeze_tts 默认发音人
  api_base: ""                    # gpt_sovits 备用端点

expression:
  enable: true                    # 表情识别 LLM 自动复用 core_reply.trigger_llm，无需在此重复填写模型或密钥
  reset_delay_ms: 6000
```

---

## 常见问题

- **远程独立客户端连接不上，提示 401/403 或 405？**
  - 先确认服务端 `run/live2d/config.yaml` 中 `webui_enable: true` 且 Eridanus 已更新并重启；远程接入推荐在设置里选择「WebUI 账号 + 密码（`/api/login`）」登录。
- **想换成自己喜欢的 Live2D 模型？**
  - 本机 Eridanus：把解压后的模型放进 `data/` 并在 `model_path` 填写路径（如 `"data/my_model"`），或放到 `run/live2d/desktop/models/`。
  - 独立客户端：直接把 `.wpk` / `.lpk` 拖放到桌宠窗口即可自动解包加载（目前仅支持 Cubism 3/4 `.moc3` 模型，不支持旧版 Cubism 2 `.moc`）。
- **第一次启动本机 Electron 桌面端下载很慢？**
  - 检查 `electron_mirror` 与 `npm_registry` 是否保持为 `npmmirror` 国内镜像源；或者直接下载独立客户端便携 `.exe`，免去本地拉取 Electron。
