# P2-B10 发布

| 环境 | 源码提交 | 验证 |
|---|---|---|
| Preview | `f877577c64cbbca8276bab1891c2ea6e57e60f13` | Cloudflare Pages 和 GitHub Actions 成功，Cloudflare ID `0ad253d5-9ade-4d78-8c2d-b92f86457cec` |
| Production | `4a9d1844b4bc811464d90b935a86781972755107` | origin/main 与正式 sitemap 对应。正式 Emberpup 页面 HTTP 200，canonical 和 noindex,follow 符合基线。 |

[预览](https://0ad253d5.aniimogg.pages.dev/) · [GitHub Actions](https://github.com/xuniyoucai-sudo/aniimogg/actions/runs/46222413866)

80 个预览页面均 HTTP 200。正文、canonical、hreflang、robots、JSON-LD、sitemap 和五项资源 SHA-256 比对通过。180 个 sitemap URL 原样保留；本轮六篇攻略的 24 个 URL 更新 lastmod，Egg Heist 原日期已同日。生产保护项对比未发现差异。

人工质量分未达到发布门槛。因此生产部署和 IndexNow 延续现状。
