# P2B24_PREVIEW_VALIDATION

核验完成：2026-11-29T09:19:25.963434+00:00。工作分支 `codex/p2-b`。冻结 Preview： https://cffcf4b5.aniimogg.pages.dev/ ，冻结SHA `71cb1e41638b5e1bd1d116e0a30671e46d7d4d24`。生产SHA保持 `4a9d1844b4bc811464d90b935a86781972755107`。

私有完整日志：`/Users/asuka/Documents/ChatGPT/aniimogg/artifacts/private/p2-b24/`。公开报告仅列技术字段，不提交原始浏览行为、存储导出或完整第三方请求URL。

## 原始断言保留

实际执行的 `scripts/.p2b24-frozen-team.mjs` 与冻结SHA内原始 `scripts/check-team-browser.mjs` 逐字节相同（raw-strict.json校验true）。临时副本最后归档至私有证据目录；没有修改任何原始断言或分类过滤。没有将测试等待策略代入原始测试。

| Preview | 引擎 | 组合数 | 完成全部业务断言 | 原始错误 | RAW_STRICT |
| --- | --- | --- | --- | --- | --- |
| 冻结 | Chromium 158.0.8127.38 | 24 | 24 | 0 | PASS |
| 冻结 | WebKit 27.2 | 24 | 24 | 34 | FAIL |
| 延后加载实验 | Chromium | 24 | 24 | 0 | PASS |
| 延后加载实验 | WebKit | 24 | 23 | 1个交互断言失败 | FAIL |

四语言 × 六视口：360×800、390×844、430×932、768×1024、1265×712、844×390。每个引擎每个Preview均核验384个资源响应。原断言覆盖创建/保存、搜索分页、导入导出、分享预览、跨语言恢复、重载、收藏数据与跨标签冲突、布局与哈希。

实验的en/390×844 WebKit在reload控件命中断言失败：rect.y=-357.65625，ok=false。该组合保留失败、不重跑。初始整体运行因此停止，仅对原先未尝试的44个组合调用同一原始脚本继续；这44项均原始退出0。合计48项全部尝试，其中1项未完成后续业务断言，不能写成48项全通过。副作用与根因未确定，不把此交互失败未经证明归给广告或机器负载。

业务完成的组合中，用户交互、重载、分享、语言切换及数据恢复均按原断言检查；失败组合后续步骤标记NOT_EXECUTED而不是推测通过。

## 广告与加载

原广告URL/属性保留；独立实验改变启动时间，不能声称广告行为完全不变。20个生命周期case的正常、取消、已完成、失败条件及Promise结果见技术处置报告。所有原始失败保留，未将故障注入中广告缺失当作修复。

## HTTP / SEO / 生产保护

24项四语言HTTP/哈希检查通过（两Preview各team-builder/about/privacy×四语言）。所有实验HTML还原唯一loader替换后与冻结源完全相同；标题、canonical、hreflang、JSON-LD、robots/noindex、sitemap、头配置与其他资源不变。生产about/privacy/team-builder与sitemap响应逐字节匹配4a9d1844。此为明确采样证据，不冒称检查所有生产URL。main引用再次读取仍为4a9d1844。

PASS：工作分支npm run audit:local、git diff --check及新增工具语法检查。原始浏览器RAW_STRICT失败独立保留，不能被本地审计通过抵消。截图与导出在私有目录，不公开用户行为样本。
