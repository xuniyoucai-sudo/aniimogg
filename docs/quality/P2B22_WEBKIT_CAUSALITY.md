# P2-B22 第三方脚本取消因果证据

涉及资源为 `https://ep2.adtrafficquality.google/sodar/sodar2.js`（SODAR）。最小页仅保留 Ads by Google 外部加载标签，未加载 Aniimogg 业务脚本。Chromium 受控中止时调用栈顶部为 Google 托管的 `show_ads_impl.js:156:471` 中的 `g.onerror`。WebKit 同一试验产生无栈 undefined 拒绝，DOM 原生拒绝事件也记录到该值。

独立回环环境用五组条件，双引擎各四轮。只有“中止”和“放行”两组用同一测试拦截点，分别对同一个第三方请求 ID 中止或正常放行，且不导航。两组的缓存行为因测试拦截一致。自然重载组及普通 Preview 全部保留默认缓存和真实资源。等待完成组等待 requestfinished，收到响应头不足以算作完成。未更改 Preview 或生产广告、CSP、加载逻辑。

| 引擎 | 隔离条件 | 次数 | 出现原生错误的轮次 |
|---|---|---:|---:|
| webkit | blank-reload | 4 | 0 |
| webkit | provider-reload | 4 | 4 |
| webkit | provider-settled | 4 | 0 |
| webkit | provider-continue | 4 | 0 |
| webkit | provider-abort | 4 | 4 |
| chromium | blank-reload | 4 | 0 |
| chromium | provider-reload | 4 | 0 |
| chromium | provider-settled | 4 | 0 |
| chromium | provider-continue | 4 | 0 |
| chromium | provider-abort | 4 | 4 |

**直接证据仅适用于隔离干预。** 两引擎四轮均从同一请求 ID 记录到请求开始 → 中止 → 请求失败 → 拒绝。配对放行组均请求完成且无拒绝。WebKit 自然重载在请求未完成时复现，等待请求完成后重载无此拒绝。此结果证明该资源失败足以触发隔离场景的错误，真实 Preview 的同类拒绝仍按时序分类。

原始中止失败原因、HTTP 响应、请求 ID、主文档提交和毫秒时间保存于私有 p2-b22 的 control-v2.ndjson 与 control-classified.json。第一版仅等响应头的对照也有保留。它仍可在重载时取消请求，因此最终以完整请求结束为判断点。
