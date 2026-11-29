# ANIIMOGG_PRODUCTION_BASELINE

日期：2026-11-29（Asia/Shanghai）。第一阶段已收尾；内容候选冻结；生产发布暂缓。

生产SHA：`4a9d1844b4bc811464d90b935a86781972755107`。
冻结Preview SHA：`71cb1e41638b5e1bd1d116e0a30671e46d7d4d24`。
冻结Preview：https://cffcf4b5.aniimogg.pages.dev/ 。
成果与报告分支：`codex/p2-b`；P2-B24归档提交：`f436d3e63259fee80c70b67583918a7fafad8619`。

本次交接不改变生产或冻结Preview，不合并/推送main，不执行生产部署。

## 两条基线不可混用

| 对象 | 基线与状态 |
| --- | --- |
| 正式站点 | https://aniimogg.com/ ，生产4a9d1844，继续运行 |
| 正式Sitemap | 180个既有URL：历史168加已批准12个；不按过时任务回退到168，不增加候选详情页入索引 |
| 内容候选 | 冻结Preview71cb1e41；130详情、850技能槽位/530已解释、34攻略、四语言与工具成果保留，暂缓发布 |
| 验收/调查文档 | codex/p2-b，含P2-B24及本次收尾；文档提交不改变冻结Preview身份 |
| 实验Preview | https://56d61420.aniimogg.pages.dev/ ，dirty实验补丁，不是生产或新发行候选 |

## 生产保护

不合并main、不push main、不生产部署、不自动回滚或切换版本。冻结期间不改生产广告、CSP、DNS、缓存、业务代码与用户数据。不因SEO流量波动或普通内容维护而绕过冻结。

保持当前canonical、hreflang、x-default、robots、工具noindex、重定向和180URL Sitemap集合；候选与生产的路由能力不得混报。保留当前GA4未确认资源/未接入状态，不使用其他网站Property，不新增跟踪、隐私或广告变更。

P2-B24结束时main引用与生产about/privacy/team-builder及sitemap均匹配4a9d1844，属于明确采样证据，不是声称所有生产页面已全量重新审计。收尾时再次核查Git分支基线，未执行部署命令。

## 原始与分类验收

原始必要测试失败不得被分类摘要覆盖。历史37条CAUSE_CONFIRMED=0、CANCELLATION_CORRELATED=37、UNATTRIBUTED=0、APPLICATION_EXCEPTION=0；分类未归属为0不意味着直接因果证明完整。P2-B24冻结矩阵Chromium24/24业务完成、严格PASS；WebKit24/24业务完成但34条原始错误、严格FAIL。

生产冻结解除必须另行明确决定；本交接不授予CONDITIONAL风险放行或部署许可。
