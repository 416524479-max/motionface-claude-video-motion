# claude_剪视频过程motion — Remotion 复刻

MotionFace 动效片段的 Remotion 复刻：手绘风剪辑界面、角色表演、虚拟摄像机、逐段动画事件（抓素材/剪废片/转场/字幕撤销/调色/卡点/导出卡99.999/BONK/收尾便签），含合成音轨。

## 运行
```bash
npm install
python3 scripts/gen_audio.py  # 合成音轨到 public/audio.wav
npm start        # Remotion Studio 预览
npm run render   # 输出 out/video.mp4
```
