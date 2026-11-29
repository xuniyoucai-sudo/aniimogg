# P2-B23 独立发布门

**HOLD。** Chromium 原始严格通过，WebKit 业务完成且原始严格失败。实际 Preview 仍有 37 条只具时序证据。没有独立放行。故不能用隔离因果证据取得 CONDITIONAL，也未满足 PASS。

发布门代码识别 PASS、CONDITIONAL、HOLD。CONDITIONAL 只允许完整矩阵中可核实为原异常断言的失败，且每个异常都为直接确认第三方取消，并有单独核实、限定候选 SHA 和范围的明确授权。缺日志、矩阵不全、应用故障、时序相关和未归因均不能走此路径。命令行报告器不会从日志、环境或命令参数推断授权。状态只供审查，未连接生产部署。

机器输出阻断项为 CANCELLATION_CORRELATED, NO_INDEPENDENT_RISK_APPROVAL。原始失败日志保留。未合入 main。
