# P2-B10 配队测试修复

保留 P2-B 原始失败日志。使用 `git archive 7741eb67` 固定站点文件，浏览器服务与读取的 manifest 来自同一快照，再运行 Chromium、WebKit 各四语言六视口完整矩阵。保留原始断言、资源哈希、缓存和实际点击。

- 指纹问题。原旧 CSS 文件是在测试进行中切换构建造成的引用差异。固定构建后两引擎不再报资源哈希错误。Chromium 24 组通过，384 次资源响应。
- 导航缺 frame。原堆栈来自 Playwright 的 `Request.frame()` 诊断回调。Playwright 明确记录导航先于 frame 时该 API 会抛出。处理器先确定同源或已识别的遥测请求，再处理所属页面。已知的预 frame 情况单独记录，仍执行同源失败判定。
- Promise。常规运行使用原生 Promise 和被动拒绝记录。WebKit 完成 24 组业务操作，但捕获 40 条理由为 undefined 的拒绝，原断言仍失败。另用 TRACE_PROMISES 捕获创建栈，只有满足既有来源分类规则的拒绝可归入广告运行时警告；所有未经归因的异常保留。WebKit 创建栈模式 24 组通过，42 条警告均由实际广告域栈归因，384 次资源响应。非跟踪运行中的无堆栈异常被记录为未确认。

原始记录在本地 `artifacts/private/p2-b10`。浏览器连接、网络和生产广告配置均沿用现状。

[Playwright Request.frame 说明](https://playwright.dev/docs/api/class-request#request-frame)
