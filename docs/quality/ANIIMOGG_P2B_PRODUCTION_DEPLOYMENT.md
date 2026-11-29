# P2-B 发布状态

| 环境 | 源码 SHA | 验证 |
|---|---|---|
| Cloudflare Preview | `e159110b37dda16063fdf70941278ed7e2249cec` | Cloudflare Pages 与 GitHub Actions 均成功，部署 ID `90fad6ee-dbfe-4b60-aca6-95a946b506b8` |
| Production | `4a9d1844b4bc811464d90b935a86781972755107` | origin/main 和正式站 sitemap 对应当前生产基线 |

[部署预览](https://90fad6ee.aniimogg.pages.dev) · [GitHub Actions](https://github.com/xuniyoucai-sudo/aniimogg/actions/runs/46221165626)

72 个预览页面均 HTTP 200，逐页核对 main 正文、canonical、hreflang、robots 和 JSON-LD，且对照 sitemap 与五个资源 SHA-256。保留现有 180 个 sitemap URL。相对上一轮 Preview，两个攻略的八个语言 URL 更新 lastmod。

本轮质量分尚未达到生产门槛，配队全矩阵仍有待诊断，内容提交保留在 `codex/p2-b`。生产版本继续运行基线，未触发 IndexNow。
