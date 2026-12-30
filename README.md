# 小克剪辑 · MotionFace

30 秒的 Remotion 复刻工程，1280 × 720，30 fps，900 帧。原片作为动作与构图参考。画面由 2D Canvas 绘制，Remotion 提供逐帧时钟、预览、音轨和视频输出。没有视频底图、原片截图、远程图片或在线字体。唯一取自参考文件的媒体是音轨。

## 运行

推荐使用 Node.js 22 或 24 和 npm，在解压后包含 package.json 的目录打开终端。

```bash
npm install
npm test
npm run render
```

成片会写到 `out/motionface.mp4`。首次安装和首次启动渲染可能需要联网下载包和 Chrome Headless Shell。已包含锁文件，也可在干净目录使用 `npm ci`。不需要全局安装 Remotion。

```bash
# 交互预览
npm start

# 输出第 525 帧到 out/still.png
npm run still -- --frame=525

# 只看剪废片这段
npx remotion render src/index.jsx MotionFace out/cut.mp4 --frames=150-239

# 导出无声版
npx remotion render src/index.jsx MotionFace out/silent.mp4 --muted

# 内存紧张时，使用较低并发
npx remotion render src/index.jsx MotionFace out/low-memory.mp4 --concurrency=1
```

若浏览器无法自动下载，可在渲染命令末尾指定本机 Chrome 可执行文件，例如 Linux 下使用 `npm run render -- --browser-executable=/usr/bin/google-chrome`，路径以实际安装为准。

## 镜头定位

| 帧号（从 0 开始） | 时间 | 内容 | 建议检查帧 |
| --- | --- | --- | --- |
| 0–59 | 0–2 s | 敲代码、铅笔描边、面板出现、小克落地 | 16、32、59 |
| 60–149 | 2–5 s | 抓四种素材、拖放时间线、音频波形 | 70、102、141 |
| 150–239 | 5–8 s | 拖播放头、失焦、两刀、删废片、闭合 | 198、211、221、230 |
| 240–359 | 8–12 s | 三次投掷、旋转、翻页、故障切换 | 281、296、330、353 |
| 360–479 | 12–16 s | 字幕、错字、压下 Ctrl+Z、补字盖章 | 416、426、447 |
| 480–599 | 16–20 s | 闪光、拉满饱和度、墨镜、回调、缩放冲击 | 495、525、540、576 |
| 600–719 | 20–24 s | 落地、按卡点、节拍标记、连跳 | 615、645、688 |
| 720–809 | 24–27 s | 导出停滞、蓄力、撞击、闪白、彩纸 | 724、765、774、783 |
| 810–899 | 27–30 s | 便签、四段回放、社交界面、挥手 | 817、840、896 |

## 修改入口

- `src/index.jsx` 注册 MotionFace，加载三个本地字体和音频，按 useCurrentFrame() 触发绘制。
- `src/rig.js` 定义时间函数、相机、角色姿势、手部目标、投掷、刀尖、滑块和按钮。时间以秒为单位，所有关键物件共用编辑器坐标，先求接触点，再整体套相机变换。
- `src/ink.js` 提供弯曲边框、排字、阴影、星光、烟尘和固定种子的纸纹。
- `src/art.js` 绘制四幅动画、标题及缓存缩略图。修改插画时，时间线、素材库、手机都能使用同一绘制函数。
- `src/phone.js` 屏幕内部裁切、翻页、旋转、错位、回放和社交按钮。手机外壳在裁切区域外。
- `src/editor.js` 顶栏、素材、轨道、调节器、波形、各段素材和播放头。
- `src/actor.js` 身体、四肢、墨镜、刀和表情。
- `src/film.js` 逐层合成、代码窗、垃圾桶、Ctrl+Z、印章、撞击和片尾。
- `test/rig.test.js` 使用 Node 内置测试检查 900 帧的坐标、两次切割、转场落点、按键、滑块和撞击容差。测试不衡量审美相似度。

## 素材和限制

- `public/track.m4a` 从用户提供的原片中分离。另行发布前请确认音轨等素材的使用权限。换音轨时替换该文件，或在入口处移除 Audio。波形与节拍标记是绘制的动画，替换音乐后不会自动重新分析节拍。
- 本地字体为 LXGW WenKai、ZCOOL KuaiLe 的本片用字子集及 Kalam 的拉丁字形。授权文本见 public 下的 OFL 文件。增改中文台词超出子集时，请替换相应 woff2 以保证跨平台一致性。
- 时间线是动画道具。切换、物理回弹和表情由可重复的时间函数控制。没有嵌入剪辑器或真实导出逻辑。
- 本次验证环境为 Linux + Node 24。普通电脑直接运行上面的命令。在限制网卡枚举且报 `uv_interface_addresses` 的 Linux 容器中，本次渲染额外用了下面的本地启动方式。仅当 Node 无法枚举网卡且本地回环可正常使用时才需要它。

```bash
NODE_OPTIONS="--require=$PWD/scripts/loopback.cjs" npm run render
```


## Note
Fonts (public/*.woff2) and synthesized audio (public/track.m4a) are binary assets kept locally; add them to public/ before rendering. Audio is synthesized, not the original track.
