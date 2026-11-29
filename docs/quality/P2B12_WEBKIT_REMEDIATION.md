# P2-B12 WebKit 原生 Promise

原生 Promise 保持正式验收设置。固定候选快照跑 Chromium、WebKit 的四语六视口完整矩阵，使用正常点击、缓存及网络请求。没有调整异常断言、广告、CSP 或捕获生产 Promise。

独立对照使用上一批固定本地构建和线上 Preview，对 Team Builder、About、Privacy、Editorial Policy 各测试一次新载入和一次热载入。八个页面环境组、16 次载入均保持原生 Promise。该短对照未复现无堆栈异常，说明它不能被简化为单次打开页面必现。长矩阵和短对照分开记录响应及异常；没有用短对照排除真实错误，也没有给未归因异常贴广告标签。原始日志保留本地 artifacts/private/p2-b12。

| 候选快照 | 业务操作组合 | 已核资源响应 | 诊断 |
|---|---:|---:|---|
| Chromium | 24 | 376 | 原生模式通过，0 条异常 |
| WebKit | 24 | 376 | 41 条未归因的无堆栈拒绝，保留 WARNING 和失败判定 |
