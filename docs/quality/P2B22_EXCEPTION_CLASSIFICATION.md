# P2-B22 独立异常分类

诊断程序读取原始矩阵 JSON 与导航 NDJSON，分别按引擎、语种、视口和页面匹配。必须关联同一个请求 ID，取消记录不能复用；分类不会修改原始日志、Promise 或断言。应用分类要求最上层堆栈指向站点资产。因果确认要求同轮正常放行对照、相同请求身份和干预证据，适用范围仅为隔离试验。

| 分类 | B21 原日志重分类 | B22 Preview WebKit | 隔离控制，双引擎 |
|---|---:|---:|---:|
| APPLICATION_EXCEPTION | 0 | 0 | 0 |
| CAUSE_CONFIRMED | 0 | 0 | 8 |
| CANCELLATION_CORRELATED | 26 | 36 | 4 |
| UNATTRIBUTED | 0 | 0 | 0 |

以下为正常 Preview 的 WebKit 原始矩阵全部异常。时间为 2026-11-29 北京时间。请求是 `https://ep2.adtrafficquality.google/sodar/sodar2.js`，提交是拒绝之后同一次导航的主文档提交。完整原事件保留在私有 p2-b22/webkit。受控因果记录另存，不与此表合并。

| 项 | 语言与视口 | 页面 | 操作 | 操作时间 | 请求开始 | 请求取消 | 拒绝 | 文档提交 | 类别 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | en 360×800 | /team-builder/ | same-page reload | 16:29:40.965 | 16:29:40.338 | 16:29:40.988 | 16:29:40.990 | 16:29:41.200 | CANCELLATION_CORRELATED |
| 2 | en 360×800 | /team-builder/ | switch shared language | 16:29:45.016 | 16:29:45.073 | 16:29:45.081 | 16:29:45.082 | 16:29:45.276 | CANCELLATION_CORRELATED |
| 3 | en 390×844 | /team-builder/ | same-page reload | 16:29:52.452 | 16:29:52.356 | 16:29:52.472 | 16:29:52.474 | 16:29:52.691 | CANCELLATION_CORRELATED |
| 4 | en 430×932 | /team-builder/ | same-page reload | 16:30:03.782 | 16:30:03.375 | 16:30:03.789 | 16:30:03.789 | 16:30:03.998 | CANCELLATION_CORRELATED |
| 5 | en 430×932 | /team-builder/ | switch shared language | 16:30:07.347 | 16:30:07.409 | 16:30:07.417 | 16:30:07.419 | 16:30:07.617 | CANCELLATION_CORRELATED |
| 6 | en 768×1024 | /team-builder/ | same-page reload | 16:30:14.800 | 16:30:14.141 | 16:30:14.809 | 16:30:14.810 | 16:30:15.017 | CANCELLATION_CORRELATED |
| 7 | en 1265×712 | /team-builder/ | same-page reload | 16:30:30.048 | 16:30:29.537 | 16:30:30.058 | 16:30:30.060 | 16:30:30.277 | CANCELLATION_CORRELATED |
| 8 | en 844×390 | /team-builder/ | same-page reload | 16:30:41.420 | 16:30:41.031 | 16:30:41.424 | 16:30:41.425 | 16:30:41.629 | CANCELLATION_CORRELATED |
| 9 | en 844×390 | /team-builder/ | switch shared language | 16:30:44.763 | 16:30:44.815 | 16:30:44.835 | 16:30:44.836 | 16:30:45.057 | CANCELLATION_CORRELATED |
| 10 | zh-cn 360×800 | /zh-cn/team-builder/ | same-page reload | 16:30:51.798 | 16:30:51.432 | 16:30:51.801 | 16:30:51.803 | 16:30:51.974 | CANCELLATION_CORRELATED |
| 11 | zh-cn 360×800 | /zh-cn/team-builder/ | switch shared language | 16:30:55.070 | 16:30:55.133 | 16:30:55.134 | 16:30:55.135 | 16:30:55.328 | CANCELLATION_CORRELATED |
| 12 | zh-cn 390×844 | /zh-cn/team-builder/ | same-page reload | 16:31:02.135 | 16:31:01.820 | 16:31:02.139 | 16:31:02.140 | 16:31:02.332 | CANCELLATION_CORRELATED |
| 13 | zh-cn 430×932 | /zh-cn/team-builder/ | same-page reload | 16:31:12.365 | 16:31:12.165 | 16:31:12.367 | 16:31:12.368 | 16:31:12.573 | CANCELLATION_CORRELATED |
| 14 | zh-cn 430×932 | /zh-cn/team-builder/ | switch shared language | 16:31:15.741 | 16:31:15.726 | 16:31:15.834 | 16:31:15.836 | 16:31:16.035 | CANCELLATION_CORRELATED |
| 15 | zh-cn 768×1024 | /zh-cn/team-builder/ | same-page reload | 16:31:23.250 | 16:31:22.941 | 16:31:23.255 | 16:31:23.257 | 16:31:23.463 | CANCELLATION_CORRELATED |
| 16 | zh-cn 1265×712 | /zh-cn/team-builder/ | same-page reload | 16:31:34.335 | 16:31:33.941 | 16:31:34.338 | 16:31:34.338 | 16:31:34.512 | CANCELLATION_CORRELATED |
| 17 | zh-cn 844×390 | /zh-cn/team-builder/ | same-page reload | 16:31:44.267 | 16:31:43.871 | 16:31:44.271 | 16:31:44.272 | 16:31:44.527 | CANCELLATION_CORRELATED |
| 18 | zh-tw 360×800 | /zh-tw/team-builder/ | same-page reload | 16:31:54.249 | 16:31:53.914 | 16:31:54.251 | 16:31:54.252 | 16:31:54.434 | CANCELLATION_CORRELATED |
| 19 | zh-tw 360×800 | /zh-tw/team-builder/ | switch shared language | 16:31:57.453 | 16:31:57.516 | 16:31:57.538 | 16:31:57.539 | 16:31:57.788 | CANCELLATION_CORRELATED |
| 20 | zh-tw 390×844 | /zh-tw/team-builder/ | same-page reload | 16:32:04.417 | 16:32:03.960 | 16:32:04.420 | 16:32:04.421 | 16:32:04.601 | CANCELLATION_CORRELATED |
| 21 | zh-tw 390×844 | /zh-tw/team-builder/ | switch shared language | 16:32:07.733 | 16:32:07.786 | 16:32:07.800 | 16:32:07.800 | 16:32:07.988 | CANCELLATION_CORRELATED |
| 22 | zh-tw 430×932 | /zh-tw/team-builder/ | same-page reload | 16:32:14.384 | 16:32:13.972 | 16:32:14.389 | 16:32:14.391 | 16:32:14.594 | CANCELLATION_CORRELATED |
| 23 | zh-tw 430×932 | /zh-tw/team-builder/ | switch shared language | 16:32:19.089 | 16:32:19.112 | 16:32:19.172 | 16:32:19.173 | 16:32:19.406 | CANCELLATION_CORRELATED |
| 24 | zh-tw 768×1024 | /zh-tw/team-builder/ | same-page reload | 16:32:30.434 | 16:32:29.813 | 16:32:30.438 | 16:32:30.439 | 16:32:30.650 | CANCELLATION_CORRELATED |
| 25 | zh-tw 1265×712 | /zh-tw/team-builder/ | same-page reload | 16:32:40.519 | 16:32:40.002 | 16:32:40.522 | 16:32:40.522 | 16:32:40.703 | CANCELLATION_CORRELATED |
| 26 | zh-tw 1265×712 | /zh-tw/team-builder/ | switch shared language | 16:32:43.464 | 16:32:43.517 | 16:32:43.537 | 16:32:43.537 | 16:32:43.763 | CANCELLATION_CORRELATED |
| 27 | zh-tw 844×390 | /zh-tw/team-builder/ | same-page reload | 16:32:50.200 | 16:32:49.905 | 16:32:50.202 | 16:32:50.203 | 16:32:50.455 | CANCELLATION_CORRELATED |
| 28 | ja 360×800 | /ja/team-builder/ | same-page reload | 16:32:59.787 | 16:32:59.501 | 16:32:59.790 | 16:32:59.791 | 16:32:59.980 | CANCELLATION_CORRELATED |
| 29 | ja 360×800 | /ja/team-builder/ | switch shared language | 16:33:03.083 | 16:33:03.142 | 16:33:03.167 | 16:33:03.168 | 16:33:03.366 | CANCELLATION_CORRELATED |
| 30 | ja 390×844 | /ja/team-builder/ | same-page reload | 16:33:09.768 | 16:33:09.434 | 16:33:09.771 | 16:33:09.772 | 16:33:09.959 | CANCELLATION_CORRELATED |
| 31 | ja 430×932 | /ja/team-builder/ | same-page reload | 16:33:19.852 | 16:33:19.358 | 16:33:19.857 | 16:33:19.858 | 16:33:20.035 | CANCELLATION_CORRELATED |
| 32 | ja 768×1024 | /ja/team-builder/ | same-page reload | 16:33:29.642 | 16:33:29.331 | 16:33:29.646 | 16:33:29.646 | 16:33:29.825 | CANCELLATION_CORRELATED |
| 33 | ja 1265×712 | /ja/team-builder/ | same-page reload | 16:33:39.450 | 16:33:38.838 | 16:33:39.457 | 16:33:39.458 | 16:33:39.636 | CANCELLATION_CORRELATED |
| 34 | ja 1265×712 | /ja/team-builder/ | switch shared language | 16:33:43.014 | 16:33:43.083 | 16:33:43.085 | 16:33:43.086 | 16:33:43.287 | CANCELLATION_CORRELATED |
| 35 | ja 844×390 | /ja/team-builder/ | same-page reload | 16:33:49.552 | 16:33:49.166 | 16:33:49.556 | 16:33:49.557 | 16:33:49.789 | CANCELLATION_CORRELATED |
| 36 | ja 844×390 | /ja/team-builder/ | switch shared language | 16:33:52.622 | 16:33:52.663 | 16:33:52.701 | 16:33:52.702 | 16:33:52.904 | CANCELLATION_CORRELATED |
