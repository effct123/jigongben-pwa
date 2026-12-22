# 记工本 PWA（编译成品）

**在线地址：https://effct123.github.io/jigongben-pwa/**

本仓库存放记工本网页版（PWA）的**编译产物**，仅供 GitHub Pages 托管，不包含任何开发源码。

- 版本：7.333.1（原生 iOS 同源，未改版本号）
- 数据：SQLite WASM + IndexedDB，全部保存在本机浏览器，不上传、不登录
- 离线：Service Worker 预缓存 124 个资源（约 40 MB），首次加载完成后可断网使用
- 安装：iPhone 用 Safari 打开 → 共享 → 添加到主屏幕

更新方式：本地重新 build web → 覆盖本仓库文件 → 重新生成 sw.js → 提交推送。请勿直接手改产物。
