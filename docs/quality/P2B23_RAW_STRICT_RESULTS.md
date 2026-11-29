# P2-B23 原始严格结果

原矩阵在冻结 Preview 上直接运行原始脚本。TRACE_PROMISES=0，开启既有可选导航记录。缓存和真实网络请求保持原样。未更改异常监听、等待步骤与原 assert.equal(errors.length,0)。原始进程值、异常对象和完整标准输出保留于私有 p2-b23。

| 引擎 | 原视口及语种业务数 | 资产验证 | 异常数 | 进程退出 | 原始断言 |
|---|---:|---:|---:|---:|---|
| Chromium | 24/24 | 384 | 0 | 0 | PASS |
| WebKit | 24/24 | 384 | 37 | 1 | FAIL |

WebKit 的失败行逐项匹配原报告异常 JSON。两条轨道各自写到 raw-strict.json 和 classified-release.json。分开留存原团队日志、导航 NDJSON 与退出状态文件。业务操作的完成不能改变原生运行时失败。

Chromium 另有 2 条既有 Google frame-ancestors report-only 提示，保留于原始 warnings。WebKit warnings 为 0。提示与错误计数分别记录。
