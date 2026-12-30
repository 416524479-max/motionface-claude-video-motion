# motionface-claude-video-motion

用 Remotion 复刻的 30 秒横屏动效：手绘风视频剪辑界面，橙色小螃蟹操作时间线，
手机预览依次切换夜景 / 拉面 / 猫头 / 蹦迪，含「已修正」印章、Ctrl+Z 键帽，
结尾落版「30 秒剪完，Opus 5.5」。

- 分辨率 1280×720，30fps，900 帧
- 画面全部由 React 组件 + Remotion 时间函数驱动，无外部素材

## 运行

```bash
npm install
npm start        # 打开 Remotion Studio 预览
```

## 渲染

```bash
npm run render   # 输出 out/video.mp4
npm run still    # 输出 out/still.png（第 450 帧）
```
