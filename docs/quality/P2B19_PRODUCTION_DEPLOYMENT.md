# P2-B19 Preview 与生产发布记录

最终候选 43883b39ba6f5e4c6757e64f57175c1c8b6b5856 已完成校验并部署到工作分支 Preview。[Cloudflare Preview](https://bf84c3e4.aniimogg.pages.dev/) · [GitHub Actions](https://github.com/xuniyoucai-sudo/aniimogg/actions/runs/46238422207)

正式域名生产仍为 4a9d1844b4bc811464d90b935a86781972755107，本轮未合入 main、部署生产或发起 IndexNow。核对 origin/main 和线上生产 Sitemap，生产 Sitemap 字节与该基线一致。最终候选 Sitemap 字节与 B18 一致，两线上环境的 180 个 URL 集合一致；历史改动造成的 lastmod 差异继续保留。未修改广告、CSP、DNS、robots、索引、安全和收藏及配队格式。

Preview 逐页对照覆盖 680 个语言页面，比较正文、canonical、hreflang、robots 和 JSON-LD。该结果属于 Preview，生产只做保护项复核。生产发布门仍受 WebKit 原生断言未通过和部分标杆分数不足限制。
