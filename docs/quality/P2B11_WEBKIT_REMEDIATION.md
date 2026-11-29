# P2-B11 WebKit 未归因异常

固定站点快照上，Chromium、WebKit 均完成四语言、六视口、24 个原生 Promise 场景。WebKit 仍有无堆栈 undefined 异常。没有更改测试分类器、禁用缓存、拦截资源或变更生产代码。P2-B10 的 TRACE 广告归因留作历史证据。

独立对照在同一固定构建内打开 Team Builder、About 和 Privacy。三页均确认 Promise 是原生实现，About 和 Privacy 均未加载配队脚本。三页都出现至少一次相同的无堆栈异常，页面同时加载广告响应。这使配队模块成为该异常的必要条件这一解释不成立，但也不足以把每一次异常都判给广告脚本。原生矩阵的未归因告警继续阻断通过声明。

原始日志、对照记录和各浏览器矩阵在 `artifacts/private/p2-b11`。
