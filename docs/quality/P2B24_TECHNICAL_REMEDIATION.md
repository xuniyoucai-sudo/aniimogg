# P2B24_TECHNICAL_REMEDIATION

核验完成：2026-11-29T09:19:25.963434+00:00。工作分支 `codex/p2-b`。冻结 Preview： https://cffcf4b5.aniimogg.pages.dev/ ，冻结SHA `71cb1e41638b5e1bd1d116e0a30671e46d7d4d24`。生产SHA保持 `4a9d1844b4bc811464d90b935a86781972755107`。

私有完整日志：`/Users/asuka/Documents/ChatGPT/aniimogg/artifacts/private/p2-b24/`。公开报告仅列技术字段，不提交原始浏览行为、存储导出或完整第三方请求URL。

## 实际尝试与裁决

1. 冻结原方案：保留原广告脚本和原始严格测试，实际访问冻结Preview验证。
2. 独立实验： https://56d61420.aniimogg.pages.dev/ 。保留广告loader的URL、client参数、async和crossorigin属性，仅在window.load后插入同一loader。不加Promise catch、不preventDefault、不覆盖Promise、不拦截真实用户导航；没有将实验导入正式构建。**拒绝采用**：仍有WebKit取消拒绝、广告启动时机有意改变，且真实完整矩阵有一个交互断言失败。
3. 同一SODAR请求结束后再导航：作为测试控制实际执行。四个浏览器/方案case均观察该Request的requestfinished后再导航，样本无错误；不是可发布的网站修复。宿主页面没有可保证所有广告内部请求完成的公开生命周期契约，浏览器刷新/关闭也不受站内点击处理器控制。人为拖延所有导航将改变用户交互，不能靠改测试等待来令原始严格结果PASS。

未执行“屏蔽广告”“接管第三方reject为resolve”“preventDefault吞异常”“放宽断言”等伪修复。没有修改正式广告、CSP、DNS、用户数据，也没有付费依赖。

## 独立Preview来源边界

该实验为冻结source SHA加显式生成补丁，Wrangler标记commit-dirty=true，**不是干净的71cb1e41发行候选**，也不把后续报告提交SHA冒称已部署实验SHA。没有clean Git SHA；身份由可复现脚本 `scripts/p2b24-preview-build.mjs` 与manifest摘要固定：`5e2d1321274e41b54b2832a76a2c1db6a70f189b782b33408a2c661ab7723301`。812个HTML仅替换loader；其余文件逐字节保护。manifest文件总数1072。实验不具备生产版本准入身份，因此即使某次矩阵全绿也不能直接发布。

## 一次有界生命周期验证

每种方案×两浏览器×五种条件共20个有效case，无执行工具错误。初次脚本误用Request.finished API，8个受影响case明确为无效；修正为同Request对象的requestfinished事件后只补这8项，初始12个有效项保留。不重跑已失败的业务组合筛选PASS，不再扩大实验。

| 方案 | 引擎 | 条件 | 广告loader请求/完成 | 原生pageerror数 | SODAR完成后导航已确认 |
| --- | --- | --- | --- | --- | --- |
| frozen | chromium | ads-loader-failure | 1 / 0 | 0 | — |
| frozen | chromium | cancel-during-navigation | 2 / 2 | 0 | — |
| frozen | chromium | navigate-after-sodar-finish | 2 / 2 | 0 | True |
| frozen | chromium | normal | 1 / 1 | 0 | — |
| frozen | chromium | sodar-failure | 1 / 1 | 1 | — |
| frozen | webkit | ads-loader-failure | 1 / 0 | 0 | — |
| frozen | webkit | cancel-during-navigation | 2 / 2 | 1 | — |
| frozen | webkit | navigate-after-sodar-finish | 2 / 2 | 0 | True |
| frozen | webkit | normal | 1 / 1 | 0 | — |
| frozen | webkit | sodar-failure | 1 / 1 | 1 | — |
| windowLoad | chromium | ads-loader-failure | 1 / 0 | 0 | — |
| windowLoad | chromium | cancel-during-navigation | 2 / 2 | 0 | — |
| windowLoad | chromium | navigate-after-sodar-finish | 2 / 2 | 0 | True |
| windowLoad | chromium | normal | 1 / 1 | 0 | — |
| windowLoad | chromium | sodar-failure | 1 / 1 | 1 | — |
| windowLoad | webkit | ads-loader-failure | 1 / 0 | 0 | — |
| windowLoad | webkit | cancel-during-navigation | 2 / 2 | 1 | — |
| windowLoad | webkit | navigate-after-sodar-finish | 2 / 2 | 0 | True |
| windowLoad | webkit | normal | 1 / 1 | 0 | — |
| windowLoad | webkit | sodar-failure | 1 / 1 | 1 | — |

normal和同请求完成后导航样本均无pageerror；导航中取消的两个WebKit样本均1条，Chromium均0条；SODAR失败时两引擎、两方案均各1条。loader本身失败时均0条，但广告loader未完成，不能把没有广告误算成修复成功。

所有20个有效case均保留原生Promise与then，未加浏览器端吞错处理。失败注入通过测试路由人为abort，仅用于失败条件验证，不能作为正常广告加载通过的证据。正常case观察到原广告loader请求及完成；未点击广告，也不声称真实广告展示、填充率或收益已被验证。检查current script/load事件不能证明未来SODAR子请求已结束。

## 最终技术方案

**没有在本次边界内验证出安全可发布修复；生产保持原样。** 请求取消引起的供应商错误应由供应商脚本/浏览器生命周期契约处理。可保留脱敏证据供后续独立上游反馈，但本轮未擅自发送外部消息，也不自动开启P2-B25/P2-B26。
