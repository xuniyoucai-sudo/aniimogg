# P2-B23 严格异常分类器

新增独立分类与发布门计算。应用顶层堆栈指向本站资产时，优先归入 APPLICATION_EXCEPTION。与 SODAR 相关的事件要求本页、本语种、本视口、同一离开文档和下一次提交之间的导航边界。同一请求 ID 将开始与取消绑定，时间顺序须有效，重复或多请求候选不认作匹配。每个取消只能消费一次。

THIRD_PARTY_ABORT_CONFIRMED 还要求开始及取消记录确认完整 SODAR URL、原始拒绝顶层 Google onerror 堆栈与同引擎正反隔离对照的具体脚本版本匹配。仅有时间接近、其他引擎的堆栈或没有完整 URL 证明的历史记录不得晋级。B23 新字段仅在可选追踪中写入原始 URL 的精确命中标志，不修改断言或正常请求。此次原矩阵运行的是冻结部署对应的旧版原始脚本，旧追踪只留 origin 和 pathname，判定因此保守。全部异常对象单独保留于 RAW_STRICT_RESULT 和源文件。

请求地址为 `https://ep2.adtrafficquality.google/sodar/sodar2.js`。以下是实际 Preview 逐项记录，时间为 2026-11-29 北京时间。

| 项 | 语言和视口 | 页面 | 操作 | 请求开始 | 取消 | 拒绝 | 新文档提交 | 分类 |
|---|---|---|---|---|---|---|---|---|
| 1 | en 360×800 | /team-builder/ | same-page reload | 16:39:06.767 | 16:39:07.247 | 16:39:07.248 | 16:39:07.430 | CANCELLATION_CORRELATED |
| 2 | en 360×800 | /team-builder/ | switch shared language | 16:39:10.843 | 16:39:10.869 | 16:39:10.870 | 16:39:11.081 | CANCELLATION_CORRELATED |
| 3 | en 390×844 | /team-builder/ | same-page reload | 16:39:17.233 | 16:39:17.573 | 16:39:17.578 | 16:39:17.796 | CANCELLATION_CORRELATED |
| 4 | en 430×932 | /team-builder/ | same-page reload | 16:39:27.293 | 16:39:27.570 | 16:39:27.571 | 16:39:27.773 | CANCELLATION_CORRELATED |
| 5 | en 768×1024 | /team-builder/ | same-page reload | 16:39:37.447 | 16:39:37.739 | 16:39:37.741 | 16:39:37.947 | CANCELLATION_CORRELATED |
| 6 | en 768×1024 | /team-builder/ | switch shared language | 16:39:42.266 | 16:39:42.303 | 16:39:42.304 | 16:39:42.522 | CANCELLATION_CORRELATED |
| 7 | en 1265×712 | /team-builder/ | same-page reload | 16:39:48.783 | 16:39:49.191 | 16:39:49.194 | 16:39:49.388 | CANCELLATION_CORRELATED |
| 8 | en 1265×712 | /team-builder/ | switch shared language | 16:39:53.022 | 16:39:53.035 | 16:39:53.036 | 16:39:53.239 | CANCELLATION_CORRELATED |
| 9 | en 844×390 | /team-builder/ | same-page reload | 16:39:59.479 | 16:39:59.995 | 16:39:59.996 | 16:40:00.177 | CANCELLATION_CORRELATED |
| 10 | en 844×390 | /team-builder/ | switch shared language | 16:40:03.915 | 16:40:03.922 | 16:40:03.923 | 16:40:04.127 | CANCELLATION_CORRELATED |
| 11 | zh-cn 360×800 | /zh-cn/team-builder/ | same-page reload | 16:40:10.761 | 16:40:11.660 | 16:40:11.662 | 16:40:11.868 | CANCELLATION_CORRELATED |
| 12 | zh-cn 360×800 | /zh-cn/team-builder/ | switch shared language | 16:40:16.434 | 16:40:16.475 | 16:40:16.476 | 16:40:16.679 | CANCELLATION_CORRELATED |
| 13 | zh-cn 390×844 | /zh-cn/team-builder/ | same-page reload | 16:40:23.917 | 16:40:24.629 | 16:40:24.631 | 16:40:24.828 | CANCELLATION_CORRELATED |
| 14 | zh-cn 390×844 | /zh-cn/team-builder/ | switch shared language | 16:40:28.402 | 16:40:28.419 | 16:40:28.421 | 16:40:28.624 | CANCELLATION_CORRELATED |
| 15 | zh-cn 430×932 | /zh-cn/team-builder/ | same-page reload | 16:40:35.100 | 16:40:35.507 | 16:40:35.509 | 16:40:35.714 | CANCELLATION_CORRELATED |
| 16 | zh-cn 430×932 | /zh-cn/team-builder/ | switch shared language | 16:40:39.353 | 16:40:39.371 | 16:40:39.372 | 16:40:39.578 | CANCELLATION_CORRELATED |
| 17 | zh-cn 768×1024 | /zh-cn/team-builder/ | same-page reload | 16:40:45.781 | 16:40:46.465 | 16:40:46.466 | 16:40:46.664 | CANCELLATION_CORRELATED |
| 18 | zh-cn 768×1024 | /zh-cn/team-builder/ | switch shared language | 16:40:50.266 | 16:40:50.289 | 16:40:50.290 | 16:40:50.491 | CANCELLATION_CORRELATED |
| 19 | zh-cn 1265×712 | /zh-cn/team-builder/ | same-page reload | 16:40:57.000 | 16:40:57.565 | 16:40:57.567 | 16:40:57.774 | CANCELLATION_CORRELATED |
| 20 | zh-cn 1265×712 | /zh-cn/team-builder/ | switch shared language | 16:41:01.418 | 16:41:01.509 | 16:41:01.512 | 16:41:01.734 | CANCELLATION_CORRELATED |
| 21 | zh-cn 844×390 | /zh-cn/team-builder/ | same-page reload | 16:41:08.131 | 16:41:09.128 | 16:41:09.130 | 16:41:09.354 | CANCELLATION_CORRELATED |
| 22 | zh-tw 360×800 | /zh-tw/team-builder/ | switch shared language | 16:41:31.427 | 16:41:31.545 | 16:41:31.547 | 16:41:31.943 | CANCELLATION_CORRELATED |
| 23 | zh-tw 390×844 | /zh-tw/team-builder/ | switch shared language | 16:41:55.599 | 16:41:55.603 | 16:41:55.604 | 16:41:55.795 | CANCELLATION_CORRELATED |
| 24 | zh-tw 430×932 | /zh-tw/team-builder/ | same-page reload | 16:42:01.806 | 16:42:02.140 | 16:42:02.140 | 16:42:02.324 | CANCELLATION_CORRELATED |
| 25 | zh-tw 768×1024 | /zh-tw/team-builder/ | same-page reload | 16:42:11.447 | 16:42:11.773 | 16:42:11.773 | 16:42:11.960 | CANCELLATION_CORRELATED |
| 26 | zh-tw 768×1024 | /zh-tw/team-builder/ | switch shared language | 16:42:14.799 | 16:42:14.821 | 16:42:14.822 | 16:42:15.060 | CANCELLATION_CORRELATED |
| 27 | zh-tw 1265×712 | /zh-tw/team-builder/ | same-page reload | 16:42:21.028 | 16:42:21.406 | 16:42:21.406 | 16:42:21.614 | CANCELLATION_CORRELATED |
| 28 | zh-tw 1265×712 | /zh-tw/team-builder/ | switch shared language | 16:42:24.457 | 16:42:24.470 | 16:42:24.471 | 16:42:24.666 | CANCELLATION_CORRELATED |
| 29 | zh-tw 844×390 | /zh-tw/team-builder/ | same-page reload | 16:42:30.683 | 16:42:30.959 | 16:42:30.960 | 16:42:31.183 | CANCELLATION_CORRELATED |
| 30 | ja 360×800 | /ja/team-builder/ | same-page reload | 16:42:40.116 | 16:42:40.506 | 16:42:40.507 | 16:42:40.692 | CANCELLATION_CORRELATED |
| 31 | ja 390×844 | /ja/team-builder/ | same-page reload | 16:42:49.663 | 16:42:50.022 | 16:42:50.022 | 16:42:50.201 | CANCELLATION_CORRELATED |
| 32 | ja 390×844 | /ja/team-builder/ | switch shared language | 16:42:53.269 | 16:42:53.270 | 16:42:53.271 | 16:42:53.463 | CANCELLATION_CORRELATED |
| 33 | ja 430×932 | /ja/team-builder/ | same-page reload | 16:42:59.490 | 16:42:59.826 | 16:42:59.827 | 16:43:00.040 | CANCELLATION_CORRELATED |
| 34 | ja 430×932 | /ja/team-builder/ | switch shared language | 16:43:03.005 | 16:43:03.022 | 16:43:03.022 | 16:43:03.210 | CANCELLATION_CORRELATED |
| 35 | ja 768×1024 | /ja/team-builder/ | same-page reload | 16:43:09.063 | 16:43:09.396 | 16:43:09.397 | 16:43:09.609 | CANCELLATION_CORRELATED |
| 36 | ja 1265×712 | /ja/team-builder/ | same-page reload | 16:43:18.737 | 16:43:19.058 | 16:43:19.059 | 16:43:19.257 | CANCELLATION_CORRELATED |
| 37 | ja 844×390 | /ja/team-builder/ | same-page reload | 16:43:28.416 | 16:43:28.778 | 16:43:28.780 | 16:43:28.956 | CANCELLATION_CORRELATED |

对 B22 原日志复放，得到 36 条时序相关、0 条直接确认。没有把其他轮次未复现异常自动归给第三方。
